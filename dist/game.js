(()=>{var Li=0,Ui=1,Di=2,Ni=3,Fi=4,Oi=5,Bi=6,zi=7;var os=300;var ki=1e3,hn=1001,Vi=1002;var Os=1006;var Bs=1008;var zs=1009;var ks=1023;var gn=2300,Kn=2301,Hn=2302,Hi=2400,Gi=2401,Wi=2402;var ls="",ve="srgb",ui="srgb-linear",Vs="display-p3",cs="display-p3-linear",$n="linear",Xi="srgb",qi="rec709",Yi="p3";var un=2e3,Zi=2001,xn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let a=0,o=s.length;a<o;a++)s[a].call(this,t);t.target=null}}},Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var cl=Math.PI/180,hl=180/Math.PI;function fi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]+"-"+Ot[t&255]+Ot[t>>8&255]+"-"+Ot[t>>16&15|64]+Ot[t>>24&255]+"-"+Ot[e&63|128]+Ot[e>>8&255]+"-"+Ot[e>>16&255]+Ot[e>>24&255]+Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]).toLowerCase()}function Wt(i,t,e){return Math.max(t,Math.min(e,i))}function Hs(i,t){return(i%t+t)%t}function Gn(i,t,e){return(1-e)*i+e*t}var re=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,o=this.y-t.y;return this.x=a*n-o*s+t.x,this.y=a*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ht=class i{constructor(t,e,n,s,a,o,r,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,o,r,l,c)}set(t,e,n,s,a,o,r,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=r,u[3]=e,u[4]=a,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,a=this.elements,o=n[0],r=n[3],l=n[6],c=n[1],u=n[4],h=n[7],p=n[2],m=n[5],f=n[8],d=s[0],x=s[3],g=s[6],_=s[1],E=s[4],b=s[7],y=s[2],M=s[5],L=s[8];return a[0]=o*d+r*_+l*y,a[3]=o*x+r*E+l*M,a[6]=o*g+r*b+l*L,a[1]=c*d+u*_+h*y,a[4]=c*x+u*E+h*M,a[7]=c*g+u*b+h*L,a[2]=p*d+m*_+f*y,a[5]=p*x+m*E+f*M,a[8]=p*g+m*b+f*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*r*c-n*a*u+n*r*l+s*a*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],u=t[8],h=u*o-r*c,p=r*l-u*a,m=c*a-o*l,f=e*h+n*p+s*m;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let d=1/f;return t[0]=h*d,t[1]=(s*c-u*n)*d,t[2]=(r*n-s*o)*d,t[3]=p*d,t[4]=(u*e-s*l)*d,t[5]=(s*a-r*e)*d,t[6]=m*d,t[7]=(n*l-c*e)*d,t[8]=(o*e-n*a)*d,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,o,r){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*o+c*r)+o+t,-s*c,s*l,-s*(-c*o+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(Wn.makeScale(t,e)),this}rotate(t){return this.premultiply(Wn.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wn.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wn=new ht;function Ji(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}var Ki=new ht().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),$i=new ht().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ze={[ui]:{transfer:$n,primaries:qi,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[ve]:{transfer:Xi,primaries:qi,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[cs]:{transfer:$n,primaries:Yi,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3($i),fromReference:i=>i.applyMatrix3(Ki)},[Vs]:{transfer:Xi,primaries:Yi,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3($i),fromReference:i=>i.applyMatrix3(Ki).convertLinearToSRGB()}},Gs=new Set([ui,cs]),te={enabled:!0,_workingColorSpace:ui,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Gs.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Ze[t].toReference,s=Ze[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Ze[i].primaries},getTransfer:function(i){return i===ls?$n:Ze[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(Ze[t].luminanceCoefficients)}};function Oe(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xn(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Le,Qn=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Le===void 0&&(Le=Ji("canvas")),Le.width=t.width,Le.height=t.height;let n=Le.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Le}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ji("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let o=0;o<a.length;o++)a[o]=Oe(a[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Oe(e[n]/255)*255):e[n]=Oe(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ws=0,jn=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ws++}),this.uuid=fi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let o=0,r=s.length;o<r;o++)s[o].isDataTexture?a.push(qn(s[o].image)):a.push(qn(s[o]))}else a=qn(s);n.url=a}return e||(t.images[this.uuid]=n),n}};function qn(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qn.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xs=0,Ke=class i extends xn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hn,s=hn,a=Os,o=Bs,r=ks,l=zs,c=i.DEFAULT_ANISOTROPY,u=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xs++}),this.uuid=fi(),this.name="",this.source=new jn(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==os)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ki:t.x=t.x-Math.floor(t.x);break;case hn:t.x=t.x<0?0:1;break;case Vi:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ki:t.y=t.y-Math.floor(t.y);break;case hn:t.y=t.y<0?0:1;break;case Vi:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=os;Ke.DEFAULT_ANISOTROPY=1;var zt=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,o,r){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],p=a[o+0],m=a[o+1],f=a[o+2],d=a[o+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(r===1){t[e+0]=p,t[e+1]=m,t[e+2]=f,t[e+3]=d;return}if(h!==d||l!==p||c!==m||u!==f){let x=1-r,g=l*p+c*m+u*f+h*d,_=g>=0?1:-1,E=1-g*g;if(E>Number.EPSILON){let y=Math.sqrt(E),M=Math.atan2(y,g*_);x=Math.sin(x*M)/y,r=Math.sin(r*M)/y}let b=r*_;if(l=l*x+p*b,c=c*x+m*b,u=u*x+f*b,h=h*x+d*b,x===1-r){let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,a,o){let r=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=a[o],p=a[o+1],m=a[o+2],f=a[o+3];return t[e]=r*f+u*h+l*m-c*p,t[e+1]=l*f+u*p+c*h-r*m,t[e+2]=c*f+u*m+r*p-l*h,t[e+3]=u*f-r*h-l*p-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,a=t._z,o=t._order,r=Math.cos,l=Math.sin,c=r(n/2),u=r(s/2),h=r(a/2),p=l(n/2),m=l(s/2),f=l(a/2);switch(o){case"XYZ":this._x=p*u*h+c*m*f,this._y=c*m*h-p*u*f,this._z=c*u*f+p*m*h,this._w=c*u*h-p*m*f;break;case"YXZ":this._x=p*u*h+c*m*f,this._y=c*m*h-p*u*f,this._z=c*u*f-p*m*h,this._w=c*u*h+p*m*f;break;case"ZXY":this._x=p*u*h-c*m*f,this._y=c*m*h+p*u*f,this._z=c*u*f+p*m*h,this._w=c*u*h-p*m*f;break;case"ZYX":this._x=p*u*h-c*m*f,this._y=c*m*h+p*u*f,this._z=c*u*f-p*m*h,this._w=c*u*h+p*m*f;break;case"YZX":this._x=p*u*h+c*m*f,this._y=c*m*h+p*u*f,this._z=c*u*f-p*m*h,this._w=c*u*h-p*m*f;break;case"XZY":this._x=p*u*h-c*m*f,this._y=c*m*h-p*u*f,this._z=c*u*f+p*m*h,this._w=c*u*h+p*m*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],a=e[8],o=e[1],r=e[5],l=e[9],c=e[2],u=e[6],h=e[10],p=n+r+h;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-l)*m,this._y=(a-c)*m,this._z=(o-s)*m}else if(n>r&&n>h){let m=2*Math.sqrt(1+n-r-h);this._w=(u-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(a+c)/m}else if(r>h){let m=2*Math.sqrt(1+r-n-h);this._w=(a-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+h-n-r);this._w=(o-s)/m,this._x=(a+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,a=t._z,o=t._w,r=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*r+s*c-a*l,this._y=s*u+o*l+a*r-n*c,this._z=a*u+o*c+n*l-s*r,this._w=o*u-n*r-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,a=this._z,o=this._w,r=o*t._w+n*t._x+s*t._y+a*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=o,this._x=n,this._y=s,this._z=a,this;let l=1-r*r;if(l<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*a+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,r),h=Math.sin((1-e)*u)/c,p=Math.sin(e*u)/c;return this._w=o*h+this._w*p,this._x=n*h+this._x*p,this._y=s*h+this._y*p,this._z=a*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},xt=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qi.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qi.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,a=t.elements,o=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*o,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*o,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,a=t.x,o=t.y,r=t.z,l=t.w,c=2*(o*s-r*n),u=2*(r*e-a*s),h=2*(a*n-o*e);return this.x=e+l*c+o*h-r*u,this.y=n+l*u+r*c-a*h,this.z=s+l*h+a*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,a=t.z,o=e.x,r=e.y,l=e.z;return this.x=s*l-a*r,this.y=a*o-n*l,this.z=n*r-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yn.copy(this).projectOnVector(t),this.sub(Yn)}reflect(t){return this.sub(Yn.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yn=new xt,Qi=new zt;var Vt=class i{constructor(t,e,n,s,a,o,r,l,c,u,h,p,m,f,d,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,o,r,l,c,u,h,p,m,f,d,x)}set(t,e,n,s,a,o,r,l,c,u,h,p,m,f,d,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=a,g[5]=o,g[9]=r,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=p,g[3]=m,g[7]=f,g[11]=d,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ue.setFromMatrixColumn(t,0).length(),a=1/Ue.setFromMatrixColumn(t,1).length(),o=1/Ue.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,a=t.z,o=Math.cos(n),r=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(a),h=Math.sin(a);if(t.order==="XYZ"){let p=o*u,m=o*h,f=r*u,d=r*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=m+f*c,e[5]=p-d*c,e[9]=-r*l,e[2]=d-p*c,e[6]=f+m*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*u,m=l*h,f=c*u,d=c*h;e[0]=p+d*r,e[4]=f*r-m,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-r,e[2]=m*r-f,e[6]=d+p*r,e[10]=o*l}else if(t.order==="ZXY"){let p=l*u,m=l*h,f=c*u,d=c*h;e[0]=p-d*r,e[4]=-o*h,e[8]=f+m*r,e[1]=m+f*r,e[5]=o*u,e[9]=d-p*r,e[2]=-o*c,e[6]=r,e[10]=o*l}else if(t.order==="ZYX"){let p=o*u,m=o*h,f=r*u,d=r*h;e[0]=l*u,e[4]=f*c-m,e[8]=p*c+d,e[1]=l*h,e[5]=d*c+p,e[9]=m*c-f,e[2]=-c,e[6]=r*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,m=o*c,f=r*l,d=r*c;e[0]=l*u,e[4]=d-p*h,e[8]=f*h+m,e[1]=h,e[5]=o*u,e[9]=-r*u,e[2]=-c*u,e[6]=m*h+f,e[10]=p-d*h}else if(t.order==="XZY"){let p=o*l,m=o*c,f=r*l,d=r*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=p*h+d,e[5]=o*u,e[9]=m*h-f,e[2]=f*h-m,e[6]=r*u,e[10]=d*h+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qs,t,Ys)}lookAt(t,e,n){let s=this.elements;return Yt.subVectors(t,e),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),xe.crossVectors(n,Yt),xe.lengthSq()===0&&(Math.abs(n.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),xe.crossVectors(n,Yt)),xe.normalize(),fn.crossVectors(Yt,xe),s[0]=xe.x,s[4]=fn.x,s[8]=Yt.x,s[1]=xe.y,s[5]=fn.y,s[9]=Yt.y,s[2]=xe.z,s[6]=fn.z,s[10]=Yt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,a=this.elements,o=n[0],r=n[4],l=n[8],c=n[12],u=n[1],h=n[5],p=n[9],m=n[13],f=n[2],d=n[6],x=n[10],g=n[14],_=n[3],E=n[7],b=n[11],y=n[15],M=s[0],L=s[4],P=s[8],w=s[12],N=s[1],j=s[5],B=s[9],H=s[13],S=s[2],T=s[6],z=s[10],$=s[14],at=s[3],R=s[7],G=s[11],q=s[15];return a[0]=o*M+r*N+l*S+c*at,a[4]=o*L+r*j+l*T+c*R,a[8]=o*P+r*B+l*z+c*G,a[12]=o*w+r*H+l*$+c*q,a[1]=u*M+h*N+p*S+m*at,a[5]=u*L+h*j+p*T+m*R,a[9]=u*P+h*B+p*z+m*G,a[13]=u*w+h*H+p*$+m*q,a[2]=f*M+d*N+x*S+g*at,a[6]=f*L+d*j+x*T+g*R,a[10]=f*P+d*B+x*z+g*G,a[14]=f*w+d*H+x*$+g*q,a[3]=_*M+E*N+b*S+y*at,a[7]=_*L+E*j+b*T+y*R,a[11]=_*P+E*B+b*z+y*G,a[15]=_*w+E*H+b*$+y*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],o=t[1],r=t[5],l=t[9],c=t[13],u=t[2],h=t[6],p=t[10],m=t[14],f=t[3],d=t[7],x=t[11],g=t[15];return f*(+a*l*h-s*c*h-a*r*p+n*c*p+s*r*m-n*l*m)+d*(+e*l*m-e*c*p+a*o*p-s*o*m+s*c*u-a*l*u)+x*(+e*c*h-e*r*m-a*o*h+n*o*m+a*r*u-n*c*u)+g*(-s*r*u-e*l*h+e*r*p+s*o*h-n*o*p+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],u=t[8],h=t[9],p=t[10],m=t[11],f=t[12],d=t[13],x=t[14],g=t[15],_=h*x*c-d*p*c+d*l*m-r*x*m-h*l*g+r*p*g,E=f*p*c-u*x*c-f*l*m+o*x*m+u*l*g-o*p*g,b=u*d*c-f*h*c+f*r*m-o*d*m-u*r*g+o*h*g,y=f*h*l-u*d*l-f*r*p+o*d*p+u*r*x-o*h*x,M=e*_+n*E+s*b+a*y;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/M;return t[0]=_*L,t[1]=(d*p*a-h*x*a-d*s*m+n*x*m+h*s*g-n*p*g)*L,t[2]=(r*x*a-d*l*a+d*s*c-n*x*c-r*s*g+n*l*g)*L,t[3]=(h*l*a-r*p*a-h*s*c+n*p*c+r*s*m-n*l*m)*L,t[4]=E*L,t[5]=(u*x*a-f*p*a+f*s*m-e*x*m-u*s*g+e*p*g)*L,t[6]=(f*l*a-o*x*a-f*s*c+e*x*c+o*s*g-e*l*g)*L,t[7]=(o*p*a-u*l*a+u*s*c-e*p*c-o*s*m+e*l*m)*L,t[8]=b*L,t[9]=(f*h*a-u*d*a-f*n*m+e*d*m+u*n*g-e*h*g)*L,t[10]=(o*d*a-f*r*a+f*n*c-e*d*c-o*n*g+e*r*g)*L,t[11]=(u*r*a-o*h*a-u*n*c+e*h*c+o*n*m-e*r*m)*L,t[12]=y*L,t[13]=(u*d*s-f*h*s+f*n*p-e*d*p-u*n*x+e*h*x)*L,t[14]=(f*r*s-o*d*s-f*n*l+e*d*l+o*n*x-e*r*x)*L,t[15]=(o*h*s-u*r*s+u*n*l-e*h*l-o*n*p+e*r*p)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),a=1-n,o=t.x,r=t.y,l=t.z,c=a*o,u=a*r;return this.set(c*o+n,c*r-s*l,c*l+s*r,0,c*r+s*l,u*r+n,u*l-s*o,0,c*l-s*r,u*l+s*o,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,o){return this.set(1,n,a,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,a=e._x,o=e._y,r=e._z,l=e._w,c=a+a,u=o+o,h=r+r,p=a*c,m=a*u,f=a*h,d=o*u,x=o*h,g=r*h,_=l*c,E=l*u,b=l*h,y=n.x,M=n.y,L=n.z;return s[0]=(1-(d+g))*y,s[1]=(m+b)*y,s[2]=(f-E)*y,s[3]=0,s[4]=(m-b)*M,s[5]=(1-(p+g))*M,s[6]=(x+_)*M,s[7]=0,s[8]=(f+E)*L,s[9]=(x-_)*L,s[10]=(1-(p+d))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,a=Ue.set(s[0],s[1],s[2]).length(),o=Ue.set(s[4],s[5],s[6]).length(),r=Ue.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],ee.copy(this);let c=1/a,u=1/o,h=1/r;return ee.elements[0]*=c,ee.elements[1]*=c,ee.elements[2]*=c,ee.elements[4]*=u,ee.elements[5]*=u,ee.elements[6]*=u,ee.elements[8]*=h,ee.elements[9]*=h,ee.elements[10]*=h,e.setFromRotationMatrix(ee),n.x=a,n.y=o,n.z=r,this}makePerspective(t,e,n,s,a,o,r=un){let l=this.elements,c=2*a/(e-t),u=2*a/(n-s),h=(e+t)/(e-t),p=(n+s)/(n-s),m,f;if(r===un)m=-(o+a)/(o-a),f=-2*o*a/(o-a);else if(r===Zi)m=-o/(o-a),f=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,a,o,r=un){let l=this.elements,c=1/(e-t),u=1/(n-s),h=1/(o-a),p=(e+t)*c,m=(n+s)*u,f,d;if(r===un)f=(o+a)*h,d=-2*h;else if(r===Zi)f=a*h,d=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=d,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ue=new xt,ee=new Vt,qs=new xt(0,0,0),Ys=new xt(1,1,1),xe=new xt,fn=new xt,Yt=new xt,ji=new Vt,ts=new zt,Be=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,a=s[0],o=s[4],r=s[8],l=s[1],c=s[5],u=s[9],h=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Wt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(r,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(r,m));break;case"XZY":this._z=Math.asin(-Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(r,a)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ji.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ji,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ts.setFromEuler(this),this.setFromQuaternion(ts,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Be.DEFAULT_ORDER="XYZ";var ti=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zs=0,es=new xt,De=new zt,le=new Vt,dn=new xt,Je=new xt,Js=new xt,Ks=new zt,ns=new xt(1,0,0),is=new xt(0,1,0),ss=new xt(0,0,1),rs={type:"added"},$s={type:"removed"},Ne={type:"childadded",child:null},Zn={type:"childremoved",child:null},$e=class i extends xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zs++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new xt,e=new Be,n=new zt,s=new xt(1,1,1);function a(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Vt},normalMatrix:{value:new ht}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ti,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return De.setFromAxisAngle(t,e),this.quaternion.multiply(De),this}rotateOnWorldAxis(t,e){return De.setFromAxisAngle(t,e),this.quaternion.premultiply(De),this}rotateX(t){return this.rotateOnAxis(ns,t)}rotateY(t){return this.rotateOnAxis(is,t)}rotateZ(t){return this.rotateOnAxis(ss,t)}translateOnAxis(t,e){return es.copy(t).applyQuaternion(this.quaternion),this.position.add(es.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ns,t)}translateY(t){return this.translateOnAxis(is,t)}translateZ(t){return this.translateOnAxis(ss,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(le.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?dn.copy(t):dn.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Je.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?le.lookAt(Je,dn,this.up):le.lookAt(dn,Je,this.up),this.quaternion.setFromRotationMatrix(le),s&&(le.extractRotation(s.matrixWorld),De.setFromRotationMatrix(le),this.quaternion.premultiply(De.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rs),Ne.child=t,this.dispatchEvent(Ne),Ne.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($s),Zn.child=t,this.dispatchEvent(Zn),Zn.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),le.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),le.multiply(t.parent.matrixWorld)),t.applyMatrix4(le),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rs),Ne.child=t,this.dispatchEvent(Ne),Ne.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Je,t,Js),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Je,Ks,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let l=r.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];a(t.shapes,h)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(a(t.materials,this.material[l]));s.material=r}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){let l=this.animations[r];s.animations.push(a(t.animations,l))}}if(e){let r=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),p=o(t.skeletons),m=o(t.animations),f=o(t.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),f.length>0&&(n.nodes=f)}return n.object=s,n;function o(r){let l=[];for(let c in r){let u=r[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};$e.DEFAULT_UP=new xt(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hs={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_e={h:0,s:0,l:0},pn={h:0,s:0,l:0};function Jn(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=Hs(t,1),e=Wt(e,0,1),n=Wt(n,0,1),e===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+e):n+e-n*e,o=2*n-a;this.r=Jn(o,a,t+1/3),this.g=Jn(o,a,t),this.b=Jn(o,a,t-1/3)}return te.toWorkingColorSpace(this,s),this}setStyle(t,e=ve){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,o=s[1],r=s[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ve){let n=hs[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oe(t.r),this.g=Oe(t.g),this.b=Oe(t.b),this}copyLinearToSRGB(t){return this.r=Xn(t.r),this.g=Xn(t.g),this.b=Xn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ve){return te.fromWorkingColorSpace(Bt.copy(this),t),Math.round(Wt(Bt.r*255,0,255))*65536+Math.round(Wt(Bt.g*255,0,255))*256+Math.round(Wt(Bt.b*255,0,255))}getHexString(t=ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(Bt.copy(this),e);let n=Bt.r,s=Bt.g,a=Bt.b,o=Math.max(n,s,a),r=Math.min(n,s,a),l,c,u=(r+o)/2;if(r===o)l=0,c=0;else{let h=o-r;switch(c=u<=.5?h/(o+r):h/(2-o-r),o){case n:l=(s-a)/h+(s<a?6:0);break;case s:l=(a-n)/h+2;break;case a:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(Bt.copy(this),e),t.r=Bt.r,t.g=Bt.g,t.b=Bt.b,t}getStyle(t=ve){te.fromWorkingColorSpace(Bt.copy(this),t);let e=Bt.r,n=Bt.g,s=Bt.b;return t!==ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(_e),this.setHSL(_e.h+t,_e.s+e,_e.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_e),t.getHSL(pn);let n=Gn(_e.h,pn.h,e),s=Gn(_e.s,pn.s,e),a=Gn(_e.l,pn.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bt=new Dt;Dt.NAMES=hs;function Qs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Gt(i){let t={};for(let e=0;e<i.length;e++){let n=Qs(i[e]);for(let s in n)t[s]=n[s]}return t}var js=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tr=`#ifdef USE_ALPHAHASH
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
#endif`,er=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nr=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ir=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sr=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rr=`#ifdef USE_AOMAP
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
#endif`,ar=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,or=`#ifdef USE_BATCHING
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
#endif`,lr=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cr=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hr=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ur=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fr=`#ifdef USE_IRIDESCENCE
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
#endif`,dr=`#ifdef USE_BUMPMAP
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
#endif`,pr=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xr=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_r=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vr=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yr=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mr=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sr=`#define PI 3.141592653589793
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
} // validated`,br=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Er=`vec3 transformedNormal = objectNormal;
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
#endif`,wr=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ar=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tr=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rr=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cr="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pr=`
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
}`,Ir=`#ifdef USE_ENVMAP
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
#endif`,Lr=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ur=`#ifdef USE_ENVMAP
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
#endif`,Dr=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nr=`#ifdef USE_ENVMAP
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
#endif`,Fr=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Or=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Br=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zr=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kr=`#ifdef USE_GRADIENTMAP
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
}`,Vr=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hr=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wr=`uniform bool receiveShadow;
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
#endif`,Xr=`#ifdef USE_ENVMAP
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
#endif`,qr=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zr=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kr=`PhysicalMaterial material;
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
#endif`,$r=`struct PhysicalMaterial {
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
}`,Qr=`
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
#endif`,jr=`#if defined( RE_IndirectDiffuse )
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
#endif`,ta=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ea=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,na=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ia=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sa=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ra=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,aa=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,oa=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,la=`#if defined( USE_POINTS_UV )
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
#endif`,ca=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ha=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ua=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fa=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,da=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pa=`#ifdef USE_MORPHTARGETS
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
#endif`,ma=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ga=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xa=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_a=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,va=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ya=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ma=`#ifdef USE_NORMALMAP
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
#endif`,Sa=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ba=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ea=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wa=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Aa=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ta=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ra=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ca=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pa=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ia=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,La=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ua=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Da=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Na=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fa=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Oa=`float getShadowMask() {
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
}`,Ba=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,za=`#ifdef USE_SKINNING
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
#endif`,ka=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Va=`#ifdef USE_SKINNING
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
#endif`,Ha=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ga=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wa=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xa=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qa=`#ifdef USE_TRANSMISSION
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
#endif`,Ya=`#ifdef USE_TRANSMISSION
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
#endif`,Za=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ja=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ka=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$a=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qa=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ja=`uniform sampler2D t2D;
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
}`,to=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eo=`#ifdef ENVMAP_TYPE_CUBE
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
}`,no=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,io=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,so=`#include <common>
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
}`,ro=`#if DEPTH_PACKING == 3200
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
}`,ao=`#define DISTANCE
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
}`,oo=`#define DISTANCE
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
}`,lo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,co=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ho=`uniform float scale;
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
}`,uo=`uniform vec3 diffuse;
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
}`,fo=`#include <common>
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
}`,po=`uniform vec3 diffuse;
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
}`,mo=`#define LAMBERT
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
}`,go=`#define LAMBERT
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
}`,xo=`#define MATCAP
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
}`,_o=`#define MATCAP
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
}`,vo=`#define NORMAL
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
}`,yo=`#define NORMAL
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
}`,Mo=`#define PHONG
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
}`,So=`#define PHONG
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
}`,bo=`#define STANDARD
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
}`,Eo=`#define STANDARD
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
}`,wo=`#define TOON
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
}`,Ao=`#define TOON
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
}`,To=`uniform float size;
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
}`,Ro=`uniform vec3 diffuse;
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
}`,Co=`#include <common>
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
}`,Po=`uniform vec3 color;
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
}`,Io=`uniform float rotation;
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
}`,Lo=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:js,alphahash_pars_fragment:tr,alphamap_fragment:er,alphamap_pars_fragment:nr,alphatest_fragment:ir,alphatest_pars_fragment:sr,aomap_fragment:rr,aomap_pars_fragment:ar,batching_pars_vertex:or,batching_vertex:lr,begin_vertex:cr,beginnormal_vertex:hr,bsdfs:ur,iridescence_fragment:fr,bumpmap_pars_fragment:dr,clipping_planes_fragment:pr,clipping_planes_pars_fragment:mr,clipping_planes_pars_vertex:gr,clipping_planes_vertex:xr,color_fragment:_r,color_pars_fragment:vr,color_pars_vertex:yr,color_vertex:Mr,common:Sr,cube_uv_reflection_fragment:br,defaultnormal_vertex:Er,displacementmap_pars_vertex:wr,displacementmap_vertex:Ar,emissivemap_fragment:Tr,emissivemap_pars_fragment:Rr,colorspace_fragment:Cr,colorspace_pars_fragment:Pr,envmap_fragment:Ir,envmap_common_pars_fragment:Lr,envmap_pars_fragment:Ur,envmap_pars_vertex:Dr,envmap_physical_pars_fragment:Xr,envmap_vertex:Nr,fog_vertex:Fr,fog_pars_vertex:Or,fog_fragment:Br,fog_pars_fragment:zr,gradientmap_pars_fragment:kr,lightmap_pars_fragment:Vr,lights_lambert_fragment:Hr,lights_lambert_pars_fragment:Gr,lights_pars_begin:Wr,lights_toon_fragment:qr,lights_toon_pars_fragment:Yr,lights_phong_fragment:Zr,lights_phong_pars_fragment:Jr,lights_physical_fragment:Kr,lights_physical_pars_fragment:$r,lights_fragment_begin:Qr,lights_fragment_maps:jr,lights_fragment_end:ta,logdepthbuf_fragment:ea,logdepthbuf_pars_fragment:na,logdepthbuf_pars_vertex:ia,logdepthbuf_vertex:sa,map_fragment:ra,map_pars_fragment:aa,map_particle_fragment:oa,map_particle_pars_fragment:la,metalnessmap_fragment:ca,metalnessmap_pars_fragment:ha,morphinstance_vertex:ua,morphcolor_vertex:fa,morphnormal_vertex:da,morphtarget_pars_vertex:pa,morphtarget_vertex:ma,normal_fragment_begin:ga,normal_fragment_maps:xa,normal_pars_fragment:_a,normal_pars_vertex:va,normal_vertex:ya,normalmap_pars_fragment:Ma,clearcoat_normal_fragment_begin:Sa,clearcoat_normal_fragment_maps:ba,clearcoat_pars_fragment:Ea,iridescence_pars_fragment:wa,opaque_fragment:Aa,packing:Ta,premultiplied_alpha_fragment:Ra,project_vertex:Ca,dithering_fragment:Pa,dithering_pars_fragment:Ia,roughnessmap_fragment:La,roughnessmap_pars_fragment:Ua,shadowmap_pars_fragment:Da,shadowmap_pars_vertex:Na,shadowmap_vertex:Fa,shadowmask_pars_fragment:Oa,skinbase_vertex:Ba,skinning_pars_vertex:za,skinning_vertex:ka,skinnormal_vertex:Va,specularmap_fragment:Ha,specularmap_pars_fragment:Ga,tonemapping_fragment:Wa,tonemapping_pars_fragment:Xa,transmission_fragment:qa,transmission_pars_fragment:Ya,uv_pars_fragment:Za,uv_pars_vertex:Ja,uv_vertex:Ka,worldpos_vertex:$a,background_vert:Qa,background_frag:ja,backgroundCube_vert:to,backgroundCube_frag:eo,cube_vert:no,cube_frag:io,depth_vert:so,depth_frag:ro,distanceRGBA_vert:ao,distanceRGBA_frag:oo,equirect_vert:lo,equirect_frag:co,linedashed_vert:ho,linedashed_frag:uo,meshbasic_vert:fo,meshbasic_frag:po,meshlambert_vert:mo,meshlambert_frag:go,meshmatcap_vert:xo,meshmatcap_frag:_o,meshnormal_vert:vo,meshnormal_frag:yo,meshphong_vert:Mo,meshphong_frag:So,meshphysical_vert:bo,meshphysical_frag:Eo,meshtoon_vert:wo,meshtoon_frag:Ao,points_vert:To,points_frag:Ro,shadow_vert:Co,shadow_frag:Po,sprite_vert:Io,sprite_frag:Lo},O={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},as={basic:{uniforms:Gt([O.common,O.specularmap,O.envmap,O.aomap,O.lightmap,O.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:Gt([O.common,O.specularmap,O.envmap,O.aomap,O.lightmap,O.emissivemap,O.bumpmap,O.normalmap,O.displacementmap,O.fog,O.lights,{emissive:{value:new Dt(0)}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:Gt([O.common,O.specularmap,O.envmap,O.aomap,O.lightmap,O.emissivemap,O.bumpmap,O.normalmap,O.displacementmap,O.fog,O.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:Gt([O.common,O.envmap,O.aomap,O.lightmap,O.emissivemap,O.bumpmap,O.normalmap,O.displacementmap,O.roughnessmap,O.metalnessmap,O.fog,O.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:Gt([O.common,O.aomap,O.lightmap,O.emissivemap,O.bumpmap,O.normalmap,O.displacementmap,O.gradientmap,O.fog,O.lights,{emissive:{value:new Dt(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:Gt([O.common,O.bumpmap,O.normalmap,O.displacementmap,O.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:Gt([O.points,O.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:Gt([O.common,O.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:Gt([O.common,O.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:Gt([O.common,O.bumpmap,O.normalmap,O.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:Gt([O.sprite,O.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distanceRGBA:{uniforms:Gt([O.common,O.displacementmap,{referencePosition:{value:new xt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distanceRGBA_vert,fragmentShader:ut.distanceRGBA_frag},shadow:{uniforms:Gt([O.lights,O.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};as.physical={uniforms:Gt([as.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var Ee=(1+Math.sqrt(5))/2,Fe=1/Ee,ul=[new xt(-Ee,Fe,0),new xt(Ee,Fe,0),new xt(-Fe,0,Ee),new xt(Fe,0,Ee),new xt(0,Ee,-Fe),new xt(0,Ee,Fe),new xt(-1,1,-1),new xt(1,1,-1),new xt(-1,1,1),new xt(1,1,1)];var fl=new Float32Array(16),dl=new Float32Array(9),pl=new Float32Array(4);var ml={[Li]:Ui,[Di]:Bi,[Fi]:zi,[Ni]:Oi,[Ui]:Li,[Bi]:Di,[zi]:Fi,[Oi]:Ni};function mn(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Uo(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ze=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],a=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let r=n+2;;){if(s===void 0){if(t<a)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===r)break;if(a=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=a)){let r=e[1];t<r&&(n=2,a=r);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=a,a=e[--n-1],t>=a)break t}o=n,n=0;break e}break n}for(;n<o;){let r=n+o>>>1;t<e[r]?o=r:n=r+1}if(s=e[n],a=e[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=t*s;for(let o=0;o!==s;++o)e[o]=n[a+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ei=class extends ze{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hi,endingEnd:Hi}}intervalChanged_(t,e,n){let s=this.parameterPositions,a=t-2,o=t+1,r=s[a],l=s[o];if(r===void 0)switch(this.getSettings_().endingStart){case Gi:a=t,r=2*e-n;break;case Wi:a=s.length-2,r=e+s[a]-s[a+1];break;default:a=t,r=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gi:o=t,l=2*n-e;break;case Wi:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-r),this._weightNext=c/(l-n),this._offsetPrev=a*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let a=this.resultBuffer,o=this.sampleValues,r=this.valueSize,l=t*r,c=l-r,u=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,m=this._weightNext,f=(n-e)/(s-e),d=f*f,x=d*f,g=-p*x+2*p*d-p*f,_=(1+p)*x+(-1.5-2*p)*d+(-.5+p)*f+1,E=(-1-m)*x+(1.5+m)*d+.5*f,b=m*x-m*d;for(let y=0;y!==r;++y)a[y]=g*o[u+y]+_*o[c+y]+E*o[l+y]+b*o[h+y];return a}},ni=class extends ze{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let a=this.resultBuffer,o=this.sampleValues,r=this.valueSize,l=t*r,c=l-r,u=(n-e)/(s-e),h=1-u;for(let p=0;p!==r;++p)a[p]=o[c+p]*h+o[l+p]*u;return a}},ii=class extends ze{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ne=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mn(e,this.TimeBufferType),this.values=mn(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:mn(t.times,Array),values:mn(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ii(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ni(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ei(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case gn:e=this.InterpolantFactoryMethodDiscrete;break;case Kn:e=this.InterpolantFactoryMethodLinear;break;case Hn:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gn;case this.InterpolantFactoryMethodLinear:return Kn;case this.InterpolantFactoryMethodSmooth:return Hn}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,a=0,o=s-1;for(;a!==s&&n[a]<t;)++a;for(;o!==-1&&n[o]>e;)--o;if(++o,a!==0||o!==s){a>=o&&(o=Math.max(o,1),a=o-1);let r=this.getValueSize();this.times=n.slice(a,o),this.values=this.values.slice(a*r,o*r)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let r=0;r!==a;r++){let l=n[r];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,r,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,r,l,o),t=!1;break}o=l}if(s!==void 0&&Uo(s))for(let r=0,l=s.length;r!==l;++r){let c=s[r];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,r,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Hn,a=t.length-1,o=1;for(let r=1;r<a;++r){let l=!1,c=t[r],u=t[r+1];if(c!==u&&(r!==1||c!==t[0]))if(s)l=!0;else{let h=r*n,p=h-n,m=h+n;for(let f=0;f!==n;++f){let d=e[h+f];if(d!==e[p+f]||d!==e[m+f]){l=!0;break}}}if(l){if(r!==o){t[o]=t[r];let h=r*n,p=o*n;for(let m=0;m!==n;++m)e[p+m]=e[h+m]}++o}}if(a>0){t[o]=t[a];for(let r=a*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[r+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ne.prototype.TimeBufferType=Float32Array;ne.prototype.ValueBufferType=Float32Array;ne.prototype.DefaultInterpolation=Kn;var we=class extends ne{constructor(t,e,n){super(t,e,n)}};we.prototype.ValueTypeName="bool";we.prototype.ValueBufferType=Array;we.prototype.DefaultInterpolation=gn;we.prototype.InterpolantFactoryMethodLinear=void 0;we.prototype.InterpolantFactoryMethodSmooth=void 0;var si=class extends ne{};si.prototype.ValueTypeName="color";var ri=class extends ne{};ri.prototype.ValueTypeName="number";var ai=class extends ze{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let a=this.resultBuffer,o=this.sampleValues,r=this.valueSize,l=(n-e)/(s-e),c=t*r;for(let u=c+r;c!==u;c+=4)zt.slerpFlat(a,0,o,c-r,o,c,l);return a}},_n=class extends ne{InterpolantFactoryMethodLinear(t){return new ai(this.times,this.values,this.getValueSize(),t)}};_n.prototype.ValueTypeName="quaternion";_n.prototype.InterpolantFactoryMethodSmooth=void 0;var Ae=class extends ne{constructor(t,e,n){super(t,e,n)}};Ae.prototype.ValueTypeName="string";Ae.prototype.ValueBufferType=Array;Ae.prototype.DefaultInterpolation=gn;Ae.prototype.InterpolantFactoryMethodLinear=void 0;Ae.prototype.InterpolantFactoryMethodSmooth=void 0;var oi=class extends ne{};oi.prototype.ValueTypeName="vector";var li=class{constructor(t,e,n){let s=this,a=!1,o=0,r=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){r++,a===!1&&s.onStart!==void 0&&s.onStart(u,o,r),a=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,r),o===r&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=c.length;h<p;h+=2){let m=c[h],f=c[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return f}return null}}},Do=new li,ci=class{constructor(t){this.manager=t!==void 0?t:Do,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,a){n.load(t,s,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ci.DEFAULT_MATERIAL_NAME="__DEFAULT";var di="\\[\\]\\.:\\/",No=new RegExp("["+di+"]","g"),pi="[^"+di+"]",Fo="[^"+di.replace("\\.","")+"]",Oo=/((?:WC+[\/:])*)/.source.replace("WC",pi),Bo=/(WCOD+)?/.source.replace("WCOD",Fo),zo=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pi),ko=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pi),Vo=new RegExp("^"+Oo+Bo+zo+ko+"$"),Ho=["material","materials","bones","map"],hi=class{constructor(t,e,n){let s=n||bt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},bt=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(No,"")}static parseTrackName(t){let e=Vo.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=n.nodeName.substring(s+1);Ho.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(a){for(let o=0;o<a.length;o++){let r=a[o];if(r.name===e||r.uuid===e)return r;let l=n(r.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,a=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let r=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?r=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=hi;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gl=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var wt=Math.PI,ue=wt/180,Q=(i,t=-1,e=1)=>Math.max(t,Math.min(e,i)),lt=i=>Q(i,0,1),ye=(i,t,e)=>i+(t-i)*e,ce=(i,t,e,n)=>ye(i,t,1-Math.exp(-n*e)),K=(i,t,e)=>new xt(i,t,e),Nt=(i,t,e)=>new zt().setFromEuler(new Be(i,t,e,"YXZ")),kt=i=>K(0,0,-1).applyQuaternion(i);function ds(i){return(t,e)=>{let n=t/62.5+256,s=e/62.5+256,a=Math.floor(n),o=Math.floor(s);if(a<0||o<0||a>510||o>510)return 0;let r=a+512*o;return Math.max(0,ye(ye(i[r],i[r+1],n-a),ye(i[r+512],i[r+513],n-a),s-o)/8)}}function fe(i=12){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function Go(){let i=fe(127),t=[];for(let e=0;e<118;e++){let n=i()*34e3-17e3,s=i()*34e3-17e3,a=i()*1250+1550,o=500+i()*2250;Math.abs(n)<2e3&&Math.abs(s)<6200||t.push({pos:K(n,a,s),w:o})}for(let[e,n,s,a]of[[2550,1960,2150,1690],[3750,2850,2510,980],[4200,1770,2210,780],[5150,-990,2640,1640],[6580,2480,2280,1320],[7510,1390,2480,980],[6460,320,2330,870],[7950,-700,2400,1730],[3880,-570,2190,1100],[2830,1030,2450,720],[6300,3280,2610,730],[3080,2850,2150,1530]])t.push({pos:K(e,s,n),w:a});return t}var de=Go();function vn(i,t,e,n,s,a=0){let o=Nt(0,s,a);return{type:i,p:K(t,e,n),q:o,v:kt(o).multiplyScalar(227),speed:227,power:.79,rpm:.79,g:1,pr:0,rr:0,yr:0,th:0,rounds:650,msl:2,flares:6,gun:0,ready:0,cool:0,flareCool:0,damage:0,wing:0,engine:0,tail:0,dead:!1,lock:!1,los:!0,flash:0,sweep:.25,fuel:100}}function ke(i,t){return t.clone().sub(i.p).applyQuaternion(i.q.clone().invert())}function us(i,t,e){let n=t.clone().sub(i),s=n.length();if(s>16e3)return!1;for(let a=70/s;a<1;a+=70/s)if(e(i.x+n.x*a,i.z+n.z*a)>i.y+n.y*a)return!1;if(Math.max(i.y,t.y)>1250&&Math.min(i.y,t.y)<3600)for(let a of de){let o=a.pos.clone().sub(i),r=lt(o.dot(n)/(s*s||1));if(o.addScaledVector(n,-r),o.y*=2,o.length()<a.w*.225)return!1}return!0}function Wo(i,t,e,n){let s=kt(i.q),a=K(0,1,0).applyQuaternion(i.q),o=i.v.length(),r=i.type===1;i.power=Q(i.power+(t.throttle||0)*e*.55,0,1.15),i.rpm=ce(i.rpm,i.power,2.4,e),i.fuel=Math.max(0,i.fuel-e*(.03+i.rpm*.07+Math.max(0,i.rpm-1)*1.3)),i.sweep=ce(i.sweep,lt((o-152)/183),.95,e);let l=lt((o-47)/(r?96:110)),c=(r?.55:.49)*l*Q(222/o,.58,1.15)*(1-.55*i.tail),u=Q(t.pitch||0),h=K(1,0,0).applyQuaternion(i.q).y,p=-(t.roll||0)*(r?2.45:2.16)*(.26+.74*l)+i.wing*.32,m=u*c*(u<0?.65:1)-.38*(1-l)-.035*i.tail;n&&(m+=.042*(a.y-1),Math.abs(t.roll||0)<.01&&Math.abs(h)<.19&&a.y>.65&&(p-=h*1.65)),i.pr=ce(i.pr,m,5,e),i.rr=ce(i.rr,p,6,e),i.yr=ce(i.yr,-(t.yaw||0)*.25*l+h*(n?.105:.042)+i.engine*.033,4,e),i.q.multiply(Nt(i.pr*e,i.yr*e,i.rr*e)).normalize();let f=i.v.angleTo(s),d=kt(i.q);i.g=Q(a.y+i.pr*o/9.81,-5,10);let x=(i.fuel>0?i.rpm*24+Math.max(0,i.rpm-1)*91:0)*(1-Math.abs(i.engine)*.45),g=3.1+o*o*(r?304e-6:32e-5-38e-6*i.sweep)+Math.abs(u)**2*(r?18:14)+f*37+i.damage*.04;o=Q(o+(x-g-9.81*s.y)*e,48,426),i.v.normalize().lerp(d,1-Math.exp(-e*(3.25+3.1*l))),i.v.y-=(1-l)*e*.22,i.v.setLength(o),i.speed=o,i.p.addScaledVector(i.v,e)}var Ve=20;function mi(i,t){let e=i.type?0:i.sweep*.69,n=(i.type?6.6:9.55)-2.1,s=i.type?3.87:4.06,a=Math.cos(e),o=Math.sin(e),r=2.1+n*a-s*o,l=s*a+n*o,c=u=>K(r*u,.27,l).applyQuaternion(i.q).add(i.p);return{t,left:c(-1),right:c(1),strength:lt((Math.abs(i.g)-3.4)/3.3)*lt((i.speed-85)/88)}}var he=2,Te=3;function ps(i={}){let t=i.mode??Te;return t===0&&!i.missionVersion&&(t=Te),{...i,mode:t,missionVersion:2}}function fs(i,t,e){let n=K(1,0,0).applyQuaternion(i.q).y,s=K(0,1,0).applyQuaternion(i.q).y,a=e;for(let l=1;l<=6;l++)a=Math.max(a,t(i.p.x+i.v.x*l,i.p.z+i.v.z*l)+200);let o=Math.atan2(n,s),r=Q((a-i.p.y)*.0012,-.12,.52);return{roll:Q(o*1.65),pitch:s>.25?Q((r-kt(i.q).y)*3.9):0}}var yn=class{constructor(t={},e=()=>0){this.cfg=t,this.ground=e,this.time=0,this.effects=[],this.shots=[],this.events=[],this.seed=fe(82+(t.round||0)*17),this.n=0,this.lost=0,this.near=!1,this.until=0,this.message="",this.outcome=null,this.hits=0,this.decoys=0,this.gunHits=0,this.fin=0,this.cause="",this.lastSeen=null,this.dry=0,this.continuous=t.mode===Te||t.mode===he,this.wins=0,this.losses=0,this.waveStart=0,this.life=0,this.waves=1,this.kill=!1,this.initialAssist=t.mode===he&&!t.expert&&(t.entry===1||t.entry===2);let n=t.entry===1,s=t.entry===2,a=t.entry===3,o=t.mode===2,r=n?145:s?4160:a?1320:1680,l=n?-240:s?4890:560,c=n?1450:s?3490:3020;if(this.a=vn(t.air||0,l,r,c,n?-.16:s?-.13:0,n?-1.05:s?-.43:0),this.b=vn(t.air?0:1,l+(o?35:a?7:n?90:180),r+(o?6:a?2:68),c-(o?95:a?345:n?2200:4950),o||a?0:wt),n&&!o&&this.b.p.set(285,225,-1640),s&&(this.a.q=Nt(-.46,-.13,-.43),this.a.v=kt(this.a.q).multiplyScalar(this.a.speed),this.b.p.set(4900,4090,3398),this.b.q=Nt(-.4,.28,.8),this.b.v=kt(this.b.q).multiplyScalar(260)),t.rules)for(let u of[this.a,this.b])u.flares=u.msl=0;this.armed=!!(s||a||o||t.open),this.dist=this.a.p.distanceTo(this.b.p),this.b.lock=!o,this.a.lock=!!t.auto,this.tip(o?"FORMATION   /   FREE FLIGHT":a?"PURSUIT   /   WEAPONS LIVE":s?"DIVE   /   WEAPONS LIVE":n?"LOW PASS   /   WATCH ALTITUDE":"MERGE   /   LOCK TARGET",2.4)}tip(t,e=1.5){this.message=t,this.until=this.time+e}emit(t,e=0){this.events.push([t,e])}toggle(){this.a.lock?(this.a.lock=!1,this.tip("TARGET RELEASED",.7)):this.a.los&&!this.b.dead?(this.a.lock=!0,this.emit("lock"),this.tip("VISUAL LOCK",.7)):this.tip("NO VISUAL")}flare(t){if(!(t.dead||t.flareCool>0)){if(t.flares===0){t===this.a&&this.tip("NO FLARES");return}t.flares--,t.flareCool=.65,this.emit("flare",t===this.b);for(let e=-3;e<=3;e+=2){let n=K(e*13,-12-this.seed()*20,38+25*this.seed()).applyQuaternion(t.q).addScaledVector(t.v,.55);this.fx("flare",t.p.clone().addScaledVector(kt(t.q),-6),n,2.4,1.2)}for(let e of this.shots)e.rocket&&e.a!==t&&!e.decoy&&e.p.distanceTo(t.p)<3e3&&this.seed()<.78&&(e.decoy=this.effects[this.effects.length-1],this.decoys++,t===this.a&&this.tip("MISSILE DIVERTED"))}}fx(t,e,n,s,a){let o={kind:t,p:e.clone(),v:n,life:s,max:s,size:a};return this.effects.push(o),o}launch(t){if(t.dead)return;if(t.ready<1||t.msl<1||t.cool>0||!this.armed||!t.lock){t===this.a&&this.tip(t.msl?this.armed?t.lock?t.cool>0?"CYCLING":"ACQUIRE IN FORWARD SIGHT":"LOCK A TARGET":"HOLD UNTIL MERGE":"MISSILES EMPTY");return}t.msl--,t.ready=0,t.cool=2;let e=K(t.msl?-3:3,-1,-2).applyQuaternion(t.q).add(t.p);this.shots.push({a:t,p:e,v:kt(t.q).multiplyScalar(t.speed+160),life:9,rocket:!0}),this.emit("launch",t===this.b),t===this.a&&this.tip("MISSILE AWAY")}fire(t,e){if(t.dead||t.gun>0||t.rounds<=0)return;t.rounds--,t.gun=.025,t.flash=.052;let n=kt(t.q),s=t.p.clone().addScaledVector(n,10);n.x+=(this.seed()-.5)*.009,n.y+=(this.seed()-.5)*.009,n.z+=(this.seed()-.5)*.009,this.shots.push({p:s,v:n.multiplyScalar(990).add(t.v),a:t,life:2.1,rocket:!1,tracer:t.rounds%3===0}),t.rounds%3===0&&this.emit("gun",t===this.b)}hurt(t,e,n){if(t.dead)return;let s=t===this.a;!s&&(n==="Cannon"||n==="Missile")&&(t.hitByPlayer=!0,this.hits++,n==="Cannon"&&this.gunHits++,this.tip("HIT   /   "+n.toUpperCase(),.45)),t.damage+=e;let a=this.seed();if(a<.32?t.tail=1:a<.64?t.wing=this.seed()<.5?-1:1:t.engine=this.seed()<.5?-1:1,s&&(this.emit("hit"),this.tip(t.engine?"ENGINE FIRE":t.wing?"WING DAMAGE":"STABILIZER HIT")),t.damage>=100){t.dead=!0,this.emit("boom",!s),this.cause=n,s||(this.kill=!!t.hitByPlayer&&["Cannon","Missile","Engine fire"].includes(n)),this.fx("boom",t.p,t.v.clone().multiplyScalar(.38),1.6,45);for(let o=0;o<18;o++)this.fx("spark",t.p,K(this.seed()-.5,this.seed()-.5,this.seed()-.5).multiplyScalar(120).addScaledVector(t.v,.4),1.1+this.seed(),3)}}ai(t){let{a:e,b:n,time:s,dist:a,cfg:o}=this,r=o.level??1;if(o.mode===he)return fs(n,this.ground,Math.max(800,e.p.y+75));s-=this.waveStart;let l=e.p.clone().addScaledVector(e.v.clone().sub(n.v),Math.min(1,a/1060));n.los?this.lastSeen=l.clone():l=this.lastSeen?.clone()||n.p.clone().add(n.v);let c=0;for(let _=1;_<=5;_++)c=Math.max(c,this.ground(n.p.x+n.v.x*_,n.p.z+n.v.z*_)+260-n.p.y-n.v.y*_*(n.v.y<0?1.04:.65));let u=this.shots.find(_=>_.rocket&&_.a===e&&!_.decoy);u&&u.life<8.5&&u.p.distanceTo(n.p)<1100&&this.n%23===0&&n.flareCool<=0&&this.seed()<[.07,.23,.47][r]&&this.flare(n);let h=ke(n,l),p=Math.atan2(h.x,-h.z),m=Math.atan2(h.y,Math.hypot(h.x,h.z)),f=K(1,0,0).applyQuaternion(n.q).y,d=K(0,1,0).applyQuaternion(n.q).y,x=Q(p*2.15+f*1.2),g=Q(m*3.1+Math.abs(p)*.52);if(Math.abs(p)>1.3&&(x=Q(Math.atan2(h.x,h.y)*1.65),g=.94),a<330&&-h.z>0&&Math.abs(p)<.35&&(x=.67,g=.47),(!this.armed&&a>700||o.entry===3&&s<2.8)&&(g=0,x=0),u&&u.p.distanceTo(n.p)<1600&&(x=Math.cos(s)*.55,g=.83),c>0){let _=Math.atan2(f,d),E=Math.hypot(f,d)<.22;return{roll:E?0:Q(_*1.8),pitch:E||Math.abs(_)<1.17?Q(.22+c/340):0,yaw:0,throttle:Q((.9-n.power)*8)}}return n.p.y>7200&&(g=d>0?-.3:.4),n.los&&s>3&&a<1320&&h.z<0&&Math.hypot(h.x,h.y)<Math.max(14,a*.057)&&Math.sin(s*5)>.22-r*.28&&this.fire(n,t),n.ready>=1&&s>[16,12,8][r]&&a>500&&this.n%41===0&&this.seed()<.23+r*.24&&this.launch(n),{roll:x*(.68+r*.14),pitch:g*(.73+r*.13),yaw:Q(p*1.7),throttle:Q(((a>1600?1.08:.865)-n.power)*8)}}reinforce(){let t=this.cfg.mode===he,e=this.a.dead,n=this.b.dead;this.shots=[],this.effects=[],this.lastSeen=null,this.lost=0,this.near=!1,this.fin=0,this.dry=0,this.waveStart=this.time,this.waves++,e&&(this.life++,this.losses++,this.a=vn(this.a.type,560,1680,3020,0)),!t&&n&&this.kill&&this.wins++,this.kill=!1;let s=this.a,a=kt(s.q),o=Math.atan2(-a.x,-a.z),r=K(t?110:260,0,t?-260:-2850).applyQuaternion(Nt(0,o,0)),l=s.p.x+r.x,c=s.p.z+r.z,u=Math.max(s.p.y+(t?35:100),this.ground(l,c)+420);if(this.b=vn(this.b.type,l,u,c,t?o:o+wt),this.continuous&&!e&&!this.cfg.rules&&(s.msl=2,s.flares=6,s.cool=0,s.flareCool=0),this.b.lock=!t,this.dist=s.p.distanceTo(this.b.p),s.los=this.b.los=us(s.p,this.b.p,this.ground),s.lock=!!(this.cfg.auto&&s.los),s.ready=0,this.cfg.rules)for(let h of[s,this.b])h.flares=h.msl=0;this.armed=t||!!this.cfg.open,this.tip(t?e?"BACK IN FLIGHT":"FORMATION REJOINED":(e?"BACK IN FLIGHT":"NEW OPPONENT")+"   /   "+this.wins+" \u2013 "+this.losses,2.1),this.cause=""}step(t,e={}){if(this.outcome)return;this.time+=t,this.n++;let{a:n,b:s}=this;this.dist=n.p.distanceTo(s.p),this.n%6===1&&(n.los=s.los=!n.dead&&!s.dead&&us(n.p,s.p,this.ground)),n.los?this.lost=0:(this.lost+=t,this.lost>1&&n.lock&&(n.lock=!1,this.tip("VISUAL LOST"))),(s.dead||n.dead)&&(n.lock=!1),this.armed||(this.dist<500&&(this.near=!0),(this.time-this.waveStart>15||this.near&&ke(n,s.p).z>0)&&(this.armed=!0,this.cfg.rules||this.tip("MISSILES LIVE")));for(let r of[n,s]){r.cool-=t,r.gun-=t,r.flash-=t,r.flareCool-=t;let l=r===n?s:n,c=kt(r.q).angleTo(l.p.clone().sub(r.p)),u=r.lock&&r.msl&&r.los&&this.armed&&r.cool<=0&&c<.34&&this.dist<5300&&this.dist>75&&!l.dead,h=r.ready;r.ready=u?lt(r.ready+t*1.55):0,r===n&&r.ready===1&&h<1&&this.emit("ready")}this.initialAssist&&(e.roll||e.pitch||e.yaw||this.time>5||this.cfg.expert||this.life?this.initialAssist=!1:e={...e,...fs(n,this.ground,this.cfg.entry===2?3650:350)}),this.continuous&&n.rounds===0&&!n.dead&&(n.reload=(n.reload??2.5)-t,n.reload<=0&&(n.rounds=650,n.reload=void 0,this.tip("CANNON READY",.75))),e.fire&&this.fire(n,t);let a=this.ai(t);for(let r of[n,s]){if(r.dead){r.v.y-=t*23,r.p.addScaledVector(r.v,t),r.q.multiply(Nt(0,0,t));continue}if(Wo(r,r===n?e:a,t,r!==n||!this.cfg.expert),this.n%4===0&&(Math.abs(r.g)>3.4||r.wake)){let l=mi(r,this.time);r.wake=[l,...(r.wake||[]).slice(0,Ve-1)],r.wake.some(c=>c.strength>0)||(r.wake=null)}r.p.y<this.ground(r.p.x,r.p.z)+2?this.hurt(r,110,"Terrain"):r.p.y<102&&Math.abs(r.p.x+35)<19&&Math.abs(r.p.z-1245)<39&&this.hurt(r,110,"Hotel impact"),r.engine&&this.n%5===0&&this.fx("smoke",r.p,K(0,4,0),3,8),r.engine&&(r.damage+=t*.32),r.damage>=100&&this.hurt(r,1,"Engine fire")}this.dist<10&&!n.dead&&!s.dead&&(this.hurt(n,120,"Collision"),this.hurt(s,120,"Collision"));for(let r of this.shots){let l=r.a===n?s:n;if(r.life-=t,r.rocket){let m=r.decoy?.p||l.p,f=m.clone().sub(r.p),d=r.v.length();if(r.life>0&&(r.decoy||r.a.los)&&r.v.angleTo(f)<1.9){r.decoy||f.addScaledVector(l.v,Math.min(1.15,f.length()/Math.max(d,300))*.86);let x=new zt().setFromUnitVectors(r.v.clone().normalize(),f.normalize()),g=new zt().rotateTowards(x,t*1.72);r.v.applyQuaternion(g)}r.v.setLength(Math.min(810,d+275*t)),this.n%3===0&&this.fx("trail",r.p,K(0,1,0),1.55,3.8),r.decoy&&(r.decoy.life<0||f.length()<30)&&(r.life=0,this.fx("boom",r.p,K(),.42,12))}else r.v.y-=9.81*t;let c=r.v.clone().multiplyScalar(t),u=l.p.clone().sub(r.p),h=u.clone().addScaledVector(c,-lt(u.dot(c)/(c.lengthSq()||1))).length();r.p.add(c);let p=r.rocket?h<17||h<27&&u.dot(c)<=c.lengthSq():h<10;!l.dead&&!r.decoy&&p&&(r.life=0,this.hurt(l,r.rocket?h<17?108:72:18,r.rocket?"Missile":"Cannon"),this.fx("boom",r.p,l.v.clone(),.25,4)),r.p.y<this.ground(r.p.x,r.p.z)&&(r.life=0)}this.shots=this.shots.filter(r=>r.life>0);for(let r of this.effects)r.life-=t,r.p.addScaledVector(r.v,t),r.kind==="flare"&&(r.v.multiplyScalar(1-.8*t),r.v.y-=t*10);this.effects=this.effects.filter(r=>r.life>0);let o=s.dead&&!this.kill&&!n.dead;if(this.continuous||o){(n.dead||s.dead)&&(!this.fin&&o&&this.cfg.mode!==he&&this.tip("OPPONENT CRASHED   /   NO KILL",1.8),!this.fin&&n.dead&&this.tip(this.cause.toUpperCase()+"   /   RESPAWNING",1.8),this.fin+=t,this.fin>=2&&this.reinforce());return}n.dead||s.dead?(this.fin+=t,this.fin>=2&&(this.outcome=n.dead&&s.dead?"Draw":n.dead?"Aircraft lost":this.kill?"Victory":"Draw")):this.cfg.mode!==2&&(n.rounds+s.rounds+n.msl+s.msl===0&&!this.shots.length&&(this.dry+=t),(this.time>=360||this.dry>=10)&&(this.outcome="Draw"))}};var Ft=72,Lt=36,Zt=72,ie=3,gi=.754/.592,xi=-.283/.592,_i=i=>i*i*(3-2*i);function Mn(){let i=fe(719),t=Float32Array.from({length:32768},()=>i()-.5);function e(l,c,u){let h=Math.floor(l),p=Math.floor(c),m=Math.floor(u),f=_i(l-h),d=_i(c-p),x=_i(u-m),g=h&31,_=h+1&31,E=(p&31)*32,b=(p+1&31)*32,y=(m&31)*1024,M=(m+1&31)*1024;return((t[g+E+y]*(1-f)+t[_+E+y]*f)*(1-d)+(t[g+b+y]*(1-f)+t[_+b+y]*f)*d)*(1-x)+((t[g+E+M]*(1-f)+t[_+E+M]*f)*(1-d)+(t[g+b+M]*(1-f)+t[_+b+M]*f)*d)*x}let n=new Uint8Array(Ft*Lt*Zt*ie*2),s=[],a=Ft*Lt;for(let l=0;l<ie;l++){let c=l*a*Zt,u=[],h=[{spread:1,depth:.86,top:.5,base:.17},{spread:.92,depth:1,top:.63,base:.15},{spread:1.15,depth:1.06,top:.43,base:.22}][l];u.push([.47,h.top,.52,.136],[.53,.35,.45,.154]);for(let f=0;f<11;f++){let d=f*2.39996+l*.85,x=.19+.13*i();u.push([.5+Math.cos(d)*x*h.spread,.3+i()*.21,.5+Math.sin(d)*x*h.depth,.045+.036*i()])}for(let f=0;f<29;f++){let d=i()*6.283,x=.09+.31*i(),g=.5+x*Math.cos(d)*h.spread,_=.5+x*Math.sin(d)*h.depth,E=.25+i()*(h.top+.08-.81*x);u.push([g,E,_,.045+i()*(.156-.25*x)])}let p=new Float32Array(a*Zt),m=new Float32Array(12544);for(let f=1;f<Zt-1;f++)for(let d=2;d<Lt-1;d++)for(let x=1;x<Ft-1;x++){let g=x/Ft,_=d/Lt,E=f/Zt,b=-1;for(let z=0;z<u.length;z++){let $=u[z],at=g-$[0],R=(_-$[1])*.58,G=E-$[2];b=Math.max(b,$[3]-Math.sqrt(at*at+R*R+G*G))}if(b<-.1)continue;let y=x+Ft*d+a*f,M=g*5+l*7,L=_*2.7,P=E*5,w=.42*e(M*.86+7,L*.91,P*.86-4),N=.155*e(M+w,L,P-w)+.105*e(2.23*M,2.38*L,2.23*P)+.073*e(M*5,L*5,P*5),j=.078*(Math.abs(e(M*8.2,L*8.2,P*8.2))+.48*Math.abs(e(M*14,L*14,P*14))),B=Math.min(b+N-j,(_-h.base)*.48+N*.36,(.88-_)*.51+N*.52),H=lt((B+.022)*13)*lt(Math.min(g,1-g,E,1-E,_,1-_)*7.5)**1.5;p[y]=H,n[(c+y)*2]=Math.round(255*H);let S=Math.round(x+20-(d-18)*gi),T=Math.round(f+20-(d-18)*xi);S>=0&&S<112&&T>=0&&T<112&&(m[S+T*112]+=H*.16)}for(let f=0;f<Zt;f++)for(let d=0;d<Lt;d++)for(let x=0;x<Ft;x++){let g=0;for(let _=1;d+_<Lt;_+=1+(_>>3)){let E=Math.round(x+_*gi),b=Math.round(f+_*xi);if(E>=Ft||b<0)break;g+=p[E+Ft*(d+_)+a*b]*(1+(_>>3))}n[2*(c+x+d*Ft+f*a)+1]=Math.round(255*Math.exp(-.331*g))}s.push(m)}let o=768,r=new Uint8Array(o*o);for(let l=0;l<de.length;l++){let{pos:c,w:u}=de[l],h=s[l%ie],p=o*(.5+(c.x-c.y*gi)/4e4),m=o*(.5+(c.z-c.y*xi)/4e4),f=o*u/(4e4*Ft);for(let d=Math.max(0,Math.floor(m-55*f));d<Math.min(o,m+55*f);d++)for(let x=Math.max(0,Math.floor(p-55*f));x<Math.min(o,p+55*f);x++){let g=Q(Math.round((x-p)/f)+56,1,110)+112*Q(Math.round((d-m)/f)+56,1,110),_=1-Math.exp(-.2*(h[g]+h[g+1]+h[g-1]+h[g-112]+h[g+112])),E=x+o*d;r[E]+=Math.round((255-r[E])*_)}}return{pixels:n,shade:r,size:o}}var Xo=`#version 300 es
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
}`,qo=`#version 300 es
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
}`;function ms(i,t,e){let n=t(Xo,qo),s={};for(let r of["lens","rect","toWorld","cloud","style","volume"])s[r]=i.getUniformLocation(n,r);let a=i.TEXTURE_3D;i.activeTexture(i.TEXTURE6),i.bindTexture(a,i.createTexture());for(let r of[i.TEXTURE_WRAP_S,i.TEXTURE_WRAP_T,i.TEXTURE_WRAP_R])i.texParameteri(a,r,i.CLAMP_TO_EDGE);for(let r of[i.TEXTURE_MIN_FILTER,i.TEXTURE_MAG_FILTER])i.texParameteri(a,r,i.LINEAR);i.texImage3D(a,0,i.RG8,Ft,Lt,Zt*ie,0,i.RG,i.UNSIGNED_BYTE,e.pixels),i.activeTexture(i.TEXTURE0);let o=new Float32Array(9);return(r,l,c,u)=>{let h=r.elements,p=[];o.set([h[0],h[1],h[2],h[4],h[5],h[6],h[8],h[9],h[10]]),i.useProgram(n),i.uniformMatrix3fv(s.toWorld,!1,o),i.uniform2f(s.lens,l,c),i.uniform1i(s.volume,6);for(let m=0;m<de.length;m++){let{pos:f,w:d}=de[m],x=f.x-h[12],g=f.y-h[13],_=f.z-h[14],E=Math.hypot(x,g,_);if(E>18500||-(x*h[8]+g*h[9]+_*h[10])<-.76*d)continue;let y=1,M=-1,L=1,P=-1;for(let w=0;w<8;w++){let N=x+((w&1)-.5)*d,j=g+((w&2)-1)*d*.25,B=_+((w&4)-2)*d*.25,H=Math.max(.1,-(N*h[8]+j*h[9]+B*h[10])),S=l*(N*h[0]+j*h[1]+B*h[2])/H,T=c*(N*h[4]+j*h[5]+B*h[6])/H;y=Math.min(y,S),M=Math.max(M,S),L=Math.min(L,T),P=Math.max(P,T)}y<M&&L<P&&p.push({i:m,d:E,x,y:g,z:_,w:d,l:y,r:M,b:L,t:P})}p.sort((m,f)=>f.d-m.d);for(let{i:m,d:f,x:d,y:x,z:g,w:_,l:E,r:b,b:y,t:M}of p)i.uniform4f(s.rect,Math.max(-1,E),Math.max(-1,y),Math.min(1,b),Math.min(1,M)),i.uniform4f(s.cloud,d/_,x/_,g/_,_),i.uniform3f(s.style,m%ie,lt((18500-f)/4600),u*(f>6*_?22:36)),i.drawArrays(i.TRIANGLE_STRIP,0,4)}}var Yo=`#version 300 es
precision highp float;
out vec2 uv;
void main(){
 vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
 uv=p*.5+.5;
 gl_Position=vec4(p,0.,1.);
}`,Zo=`#version 300 es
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
}`;function gs(i,t){let e=t(Yo,Zo),n=i.getUniformLocation(e,"rain");return(s,a,o,r,l)=>{i.useProgram(e),i.uniform4f(n,s,a/Math.max(1,o),lt((r-25)/260),lt(l)),i.drawArrays(i.TRIANGLES,0,3)}}function xs(i,t,e,n,s,a=1){let o=lt((s-25)/260),r=p=>{let m=Math.sin(p*127.1+311.7)*43758.5453;return m-Math.floor(m)};if(a<=0||!i||t<2||e<2)return;let l=(p,m,f,d)=>{if(p<0||p>=t||m<0||m>=e)return;let x=4*(p+m*t);for(let g=0;g<3;g++)i[x+g]=Math.round(i[x+g]*(1-f)+d[g]*f)},c=Math.round(Math.min(180,88*t/e)),u=[38,56,73],h=[219,239,249];for(let p=0;p<c;p++){let m=(n*(.13+.48*o)*(.75+.5*r(p+700))+r(p+300))%1,f=Math.round((1-m)*e),d=Math.round((r(p+9)+(.19+.08*r(p+200))*m)%1*t),x=Math.max(3,Math.round(e*(.017+.042*o)*(.45+r(p+1)))),g=Math.min(1,m*8,(1-m)*8)*a*(1-.31*o)*(.13+.17*r(p+51));for(let _=0;_<x;_++){let E=_/x,b=f+_,y=d-Math.round(_*(.14+.12*o)),M=g*(1-E);l(y-1,b,M*.52,u),l(y,b,M,h),_<2&&l(y+1,b,M*.48,h)}}}var Jo=`#version 300 es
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
}`,Ko=`#version 300 es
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
 vec3 sky=mix(vec3(.648,.798,.96),vec3(.03,.24,.58),sat(refl.y*1.65));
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
  if(v.a<.47)discard;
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
}`;function _s(i,t,e,n,s){function a(R,G){let q=i.createProgram();for(let[st,ft]of[[i.VERTEX_SHADER,R],[i.FRAGMENT_SHADER,G]]){let gt=i.createShader(st);if(i.shaderSource(gt,ft),i.compileShader(gt),!i.getShaderParameter(gt,i.COMPILE_STATUS))throw Error(i.getShaderInfoLog(gt));i.attachShader(q,gt)}if(i.linkProgram(q),!i.getProgramParameter(q,i.LINK_STATUS))throw Error(i.getProgramInfoLog(q));return q}let o=a(Jo,Ko),r=Mn(),l=ms(i,a,r),c=gs(i,a),u=new Float32Array(9);i.useProgram(o);let h={};for(let R of"skin grass rock noiseMap mirrorView matrix lens mode lighting clock height sunlight skyShade skyTex toWorld eye cityDepth jetDepth lightProj".split(" "))h[R]=i.getUniformLocation(o,R);let p=i.TEXTURE_2D,m=R=>i.bindTexture(p,R);function f(R,G,q,st=!1,ft=!0){let gt=i.createTexture();m(gt),i.texImage2D(p,0,i.RGBA,R,G,0,i.RGBA,i.UNSIGNED_BYTE,q);for(let Et of[i.TEXTURE_WRAP_S,i.TEXTURE_WRAP_T])i.texParameteri(p,Et,st?i.REPEAT:i.CLAMP_TO_EDGE);return i.texParameteri(p,i.TEXTURE_MIN_FILTER,ft?i.LINEAR_MIPMAP_LINEAR:i.LINEAR),i.texParameteri(p,i.TEXTURE_MAG_FILTER,i.LINEAR),ft&&i.generateMipmap(p),gt}let d=e.map(({w:R,h:G,p:q},st)=>f(R,G,new Uint8Array(t,q,R*G*4),[4,5,6,13,14].includes(st)));i.activeTexture(i.TEXTURE5),m(i.createTexture()),i.texImage2D(p,0,i.R8,r.size,r.size,0,i.RED,i.UNSIGNED_BYTE,r.shade),i.generateMipmap(p),i.texParameteri(p,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR);for(let R of[i.TEXTURE_WRAP_S,i.TEXTURE_WRAP_T])i.texParameteri(p,R,i.CLAMP_TO_EDGE);i.uniform1i(h.skyShade,5),i.activeTexture(i.TEXTURE7),m(d[0]),i.uniform1i(h.skyTex,7),i.activeTexture(i.TEXTURE0);let x=f(192,64,null,!1,!1),g=i.createFramebuffer();i.bindFramebuffer(i.FRAMEBUFFER,g),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,p,x,0);let _=i.createRenderbuffer();if(i.bindRenderbuffer(i.RENDERBUFFER,_),i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_COMPONENT24,192,64),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,_),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw Error("mirror buffer");i.bindFramebuffer(i.FRAMEBUFFER,null),["skin","grass","rock","noiseMap","mirrorView"].forEach((R,G)=>{i.uniform1i(h[R],G),i.activeTexture(i.TEXTURE0+G),m([d[0],d[4],d[5],d[6],x][G])}),i.activeTexture(i.TEXTURE0),i.blendFunc(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA);let E=new Map,b=i.createVertexArray();function y(R,G){i.bindBuffer(R,i.createBuffer()),i.bufferData(R,G,i.STATIC_DRAW)}function M(R,G,q,st,ft){let gt=i.createVertexArray(),Et=ft===3||ft===1||ft===2;i.bindVertexArray(gt);let St=new Uint32Array(t,q,st*4),vt=new Float32Array(t,R,5*G);if(Et){let qt=new Uint32Array(st*3);for(let v=0;v<st*3;v++)qt[v]=St[v+Math.floor(v/3)];y(i.ARRAY_BUFFER,vt),y(i.ELEMENT_ARRAY_BUFFER,qt)}else{let qt=new ArrayBuffer(st*72),v=new Float32Array(qt),W=new Uint32Array(qt);for(let A=0,V=0;A<St.length;A+=4)for(let rt=A;rt<A+3;rt++){let it=5*St[rt];for(let X=0;X<5;X++)v[V++]=vt[it+X];W[V++]=St[A+3]}if(ft===13){let A=new Float32Array(3*G);for(let rt=0;rt<St.length;rt+=4){let it=St[rt]*5,X=St[rt+1]*5,tt=St[rt+2]*5,dt=vt[X]-vt[it],yt=vt[X+1]-vt[it+1],I=vt[X+2]-vt[it+2],D=vt[tt]-vt[it],F=vt[tt+1]-vt[it+1],Y=vt[tt+2]-vt[it+2],nt=yt*Y-I*F,ot=I*D-dt*Y,pt=dt*F-yt*D,mt=1/(Math.hypot(nt,ot,pt)||1);for(let Ut=rt;Ut<rt+3;Ut++){let me=St[Ut]*3;A[me]+=nt*mt,A[me+1]+=ot*mt,A[me+2]+=pt*mt}}let V=new Float32Array(st*9);for(let rt=0,it=0;rt<St.length;rt+=4)for(let X=rt;X<rt+3;X++){let tt=St[X]*3,dt=1/(Math.hypot(A[tt],A[tt+1],A[tt+2])||1);V[it++]=A[tt]*dt,V[it++]=A[tt+1]*dt,V[it++]=A[tt+2]*dt}y(i.ARRAY_BUFFER,V),i.enableVertexAttribArray(3),i.vertexAttribPointer(3,3,i.FLOAT,!1,12,0)}y(i.ARRAY_BUFFER,new Uint8Array(qt)),i.enableVertexAttribArray(2),i.vertexAttribPointer(2,4,i.UNSIGNED_BYTE,!0,24,20)}i.enableVertexAttribArray(0),i.vertexAttribPointer(0,3,i.FLOAT,!1,Et?20:24,0),i.enableVertexAttribArray(1),i.vertexAttribPointer(1,2,i.FLOAT,!1,Et?20:24,12);let Ht={vao:gt,idx:Et};return E.set(q,Ht),Ht}let L=a(`#version 300 es
 precision highp float;
 layout(location=0) in vec3 position;
 void main(){
  vec2 p=position.xz-(position.y-9.)*vec2(1.27365,-.47804);
  gl_Position=vec4((p-vec2(-340.,1040.))/vec2(512.,1536.),1.-position.y/64.,1.);
 }`,`#version 300 es
 precision highp float;
 void main(){}`);i.useProgram(L);let P=i.createFramebuffer();i.bindFramebuffer(i.FRAMEBUFFER,P),i.activeTexture(i.TEXTURE8);let w=i.createTexture();m(w),i.texImage2D(p,0,i.DEPTH_COMPONENT16,1024,3072,0,i.DEPTH_COMPONENT,i.UNSIGNED_SHORT,null);for(let R of[i.TEXTURE_WRAP_S,i.TEXTURE_WRAP_T])i.texParameteri(p,R,i.CLAMP_TO_EDGE);for(let R of[i.TEXTURE_MIN_FILTER,i.TEXTURE_MAG_FILTER])i.texParameteri(p,R,i.LINEAR);if(i.texParameteri(p,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(p,i.TEXTURE_COMPARE_FUNC,i.LEQUAL),i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,p,w,0),i.drawBuffers([i.NONE]),i.readBuffer(i.NONE),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw Error("Shadow atlas");i.enable(i.DEPTH_TEST),i.viewport(0,0,1024,3072),i.clear(i.DEPTH_BUFFER_BIT);for(let{a:R,count:G,b:q,n:st,mode:ft}of[s.city,s.palms,s.trees]){let gt=M(R,G,q,st,ft);i.bindVertexArray(gt.vao),i.drawArrays(i.TRIANGLES,0,st*3)}i.bindFramebuffer(i.FRAMEBUFFER,null),i.deleteFramebuffer(P),i.deleteProgram(L),i.useProgram(o),i.uniform1i(h.cityDepth,8),i.activeTexture(i.TEXTURE0);let N=a(`#version 300 es
 precision highp float;
 layout(location=0) in vec3 position;
 uniform mat4 xform;
 void main(){gl_Position=xform*vec4(position,1.);}`,`#version 300 es
 precision highp float;
 void main(){}`),j=i.getUniformLocation(N,"xform"),B=i.createFramebuffer();i.bindFramebuffer(i.FRAMEBUFFER,B),i.activeTexture(i.TEXTURE9);let H=i.createTexture();m(H),i.texImage2D(p,0,i.DEPTH_COMPONENT16,512,512,0,i.DEPTH_COMPONENT,i.UNSIGNED_SHORT,null);for(let R of[i.TEXTURE_WRAP_S,i.TEXTURE_WRAP_T])i.texParameteri(p,R,i.CLAMP_TO_EDGE);for(let R of[i.TEXTURE_MIN_FILTER,i.TEXTURE_MAG_FILTER])i.texParameteri(p,R,i.LINEAR);if(i.texParameteri(p,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(p,i.TEXTURE_COMPARE_FUNC,i.LEQUAL),i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,p,H,0),i.drawBuffers([i.NONE]),i.readBuffer(i.NONE),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw Error("Airframe depth map");i.bindFramebuffer(i.FRAMEBUFFER,null),i.uniform1i(h.jetDepth,9),i.activeTexture(i.TEXTURE0);let S=i.createVertexArray(),T=i.createBuffer();i.bindVertexArray(S),i.bindBuffer(i.ARRAY_BUFFER,T),i.bufferData(i.ARRAY_BUFFER,4*Ve*72,i.DYNAMIC_DRAW),i.enableVertexAttribArray(0),i.vertexAttribPointer(0,3,i.FLOAT,!1,24,0),i.enableVertexAttribArray(1),i.vertexAttribPointer(1,2,i.FLOAT,!1,24,12),i.enableVertexAttribArray(2),i.vertexAttribPointer(2,4,i.UNSIGNED_BYTE,!0,24,20);let z=new Float32Array(4*Ve*18),$=new Uint32Array(z.buffer),at=!1;return{start(R,G,q,st,ft,gt=!1){i.activeTexture(i.TEXTURE4),m(gt?d[0]:x),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,gt?g:null),i.viewport(0,0,R,G),i.disable(i.BLEND),at=!1,i.depthMask(!0),i.clear(i.DEPTH_BUFFER_BIT),i.disable(i.DEPTH_TEST),u.set([n[0],n[1],n[2],n[4],n[5],n[6],n[8],n[9],n[10]]),i.uniformMatrix3fv(h.toWorld,!1,u),i.uniform3f(h.eye,n[12],n[13],n[14]),i.uniform2f(h.lens,2*q/R,2*q/G),i.uniformMatrix4fv(h.matrix,!1,n),i.uniform1i(h.mode,-1),i.uniform1f(h.clock,st),i.uniform1f(h.height,ft);let Et=St=>n[St]*.754+n[St+1]*.592-n[St+2]*.283;i.uniform3f(h.sunlight,Et(0),Et(4),Et(8)),m(d[0]),i.bindVertexArray(b),i.drawArrays(i.TRIANGLES,0,3),i.enable(i.DEPTH_TEST)},capture(){},jetShadow(R,G){i.bindFramebuffer(i.FRAMEBUFFER,B),i.useProgram(N),i.viewport(0,0,512,512),i.enable(i.DEPTH_TEST),i.enable(i.POLYGON_OFFSET_FILL),i.polygonOffset(1.4,1),i.depthMask(!0),i.clear(i.DEPTH_BUFFER_BIT);for(let[{a:q,count:st,b:ft,n:gt,mode:Et},St]of G){let vt=E.get(ft)||M(q,st,ft,gt,Et);i.bindVertexArray(vt.vao),i.uniformMatrix4fv(j,!1,R.clone().multiply(St).elements),i.drawArrays(i.TRIANGLES,0,gt*3)}i.disable(i.POLYGON_OFFSET_FILL),i.useProgram(o),i.uniformMatrix4fv(h.lightProj,!1,R.elements)},clouds(R,G,q,st){i.enable(i.BLEND),i.depthMask(!1),at=!0,i.bindVertexArray(b),l(R,G,q,st),i.useProgram(o)},canopyRain(R,G,q,st,ft){ft<=0||(i.enable(i.BLEND),i.depthMask(!1),at=!0,i.disable(i.DEPTH_TEST),i.bindVertexArray(b),c(R,G,q,st,ft),i.enable(i.DEPTH_TEST),i.useProgram(o))},draw(R,G,q,st,ft,gt,Et,St=!1){let vt;if(St){let qt=new Uint32Array(t,q,4*st),v=new Float32Array(t,R,5*G);for(let W=0,A=0;W<st*4;W+=4)for(let V=W;V<W+3;V++){let rt=qt[V]*5;z[A]=v[rt],z[A+1]=v[rt+1],z[A+2]=v[rt+2],z[A+3]=v[rt+3],z[A+4]=v[rt+4],$[A+5]=qt[W+3],A+=6}i.bindBuffer(i.ARRAY_BUFFER,T),i.bufferSubData(i.ARRAY_BUFFER,0,new Uint8Array(z.buffer,0,st*72)),vt={vao:S,idx:!1}}else vt=E.get(q)||M(R,G,q,st,ft);let Ht=ft>=7&&ft<=9;Ht!==at&&(at=Ht,i.depthMask(!Ht),Ht?i.enable(i.BLEND):i.disable(i.BLEND)),i.uniformMatrix4fv(h.matrix,!1,n),i.uniform1i(h.mode,ft),i.uniform2f(h.lighting,gt,Et),m(d[ft]||d[0]),i.bindVertexArray(vt.vao),vt.idx?i.drawElements(i.TRIANGLES,st*3,i.UNSIGNED_INT,0):i.drawArrays(i.TRIANGLES,0,st*3)}}}var Rt=(i,t,e,n=255)=>Math.floor(Q(i,0,255))|Math.floor(Q(t,0,255))<<8|Math.floor(Q(e,0,255))<<16|n<<24,_t=(i,t)=>Rt((i&255)*t,(i>>8&255)*t,(i>>16&255)*t),U=i=>Rt(i>>16,i>>8&255,i&255),At=class{constructor(){this.v=[],this.t=[]}point(t,e,n,s=0,a=0){return this.v.push(t,e,n,s,a),this.v.length/5-1}tri(t,e,n,s){this.t.push(t,e,n,s)}quad(t,e,n,s,a){this.tri(t,e,n,a),this.tri(n,s,t,a)}grid(t,e,n,s=-1){let a=this.v.length/5;for(let o=0;o<=e;o++)for(let r=0;r<=t;r++){let l=r/t,c=o/e,u=n(l,c,r,o),h=this.point(...u,...u.length===3?[l,c]:[]);o&&r&&this.quad(h-t-2,h-t-1,h,h-1,typeof s=="function"?s(l,c,r,o):s)}return this}face(t,e,n,s,a,o=1){this.quad(this.point(...t,0,0),this.point(...e,o,0),this.point(...n,o,o),this.point(...s,0,o),a)}box(t,e,n,s,a,o,r){let l=t-s/2,c=t+s/2,u=n-o/2,h=n+o/2,p=e-a/2,m=e+a/2;this.face([l,m,u],[c,m,u],[c,m,h],[l,m,h],r),this.face([l,p,u],[c,p,u],[c,p,h],[l,p,h],_t(r,.38)),this.face([l,m,u],[l,m,h],[l,p,h],[l,p,u],_t(r,.48)),this.face([c,m,u],[c,m,h],[c,p,h],[c,p,u],_t(r,.94)),this.face([l,m,h],[c,m,h],[c,p,h],[l,p,h],_t(r,.69)),this.face([l,m,u],[c,m,u],[c,p,u],[l,p,u],_t(r,.79))}bake(t,e=0){let n=t.reserve(this.v.length*4),s=t.reserve(this.t.length*4);if(!n||!s||this.v.length>16e5)throw Error("Scene buffer full");return new Float32Array(t.memory.buffer,n,this.v.length).set(this.v),new Uint32Array(t.memory.buffer,s,this.t.length).set(this.t),{a:n,b:s,count:this.v.length/5,n:this.t.length/4,mode:e}}};function Sn(i,t,e=!1){for(let n=0;n<i.v.length;n+=5){let s=i.v[n],a=i.v[n+1],o=i.v[n+2];i.v[n+3]=(e?a:s+.19*a)*.118+.39,i.v[n+4]=o*.117+.45}return i.bake(t,13)}function Jt(i,t,e,n=24,s=0,a=0){i.grid(n,t.length-1,(o,r,l,c)=>{let[u,h,p,m,f=s]=t[c],d=2*wt*o;return[f+h*Math.sin(d),m+p*Math.cos(d),u]},(o,r,l,c)=>{let u=(l-.5)*wt*2/n,h=_t(e,(.77+.142*Math.cos(u)+.045*Math.sin(u)+.026*Math.cos(2*u)+c%2*.021)*(a&&l%2?.74:1));return e===U(4813190)?h&16777215|1711276032:h})}function bn(i,t,e,n=.12){let s=t.map(([a,o,r])=>[a,o-n,r]);for(let a=1;a<t.length-1;a++)i.tri(...[t[0],t[a],t[a+1]].map(o=>i.point(...o)),e),i.tri(...[s[0],s[a],s[a+1]].map(o=>i.point(...o)),_t(e,.59));for(let a=0;a<t.length;a++){let o=(a+1)%t.length;i.face(t[a],t[o],s[o],s[a],_t(e,.72))}}function vi(i,t){let e=new At,n=new At,s=[],a=[],o=[],r=[],l=U(t?11976643:10267065),c=U(2372420),u=U(5920082),h=U(t?16760360:14357035),p=t?.915:1,m=t?6.6:9.55,f=t?.93:1.55;Jt(n,[[-10.6*p,.024,.024,-.1],[-9.5*p,.34,.32,-.05],[-8.3*p,.59,.56,0],[-7.6*p,.68,.67,0],[-6,.81,.82,.02],[-4,.91,.92,0],[-2,1.3,1,.04],[0,2,.81,0],[3,2.1,.71,.12],[5.3,1.74,.56,.14],[6.9,1.44,.32,.11],[8,.58,.21,.08],[8.65,.36,.15,.06]],l,32),Jt(n,[[-8.2,.06,.02,.57],[-7,.56,.14,.67],[-4,.78,.24,.87],[-2.2,.49,.2,.99],[-1.4,.15,.09,1]],c),Jt(n,[[-7.36,.1,.04,.79],[-6.85,.45,.48,.87],[-6.2,.61,.7,.87],[-5.65,.635,.77,.88],[-4.5,.65,.76,.9],[-3.65,.61,.66,.94],[-2.65,.44,.49,.97],[-1.85,.1,.1,1.08]],U(4813190),32);for(let[d,x,g]of[[-6.3,.61,.71],[-4.72,.66,.77],[-3.1,.56,.58]])Jt(n,[[d-.045,x,g,.91],[d+.045,x,g,.91]],c);n.box(0,1.68,-5.7,.07,.02,.91,U(15005439));for(let d of[-1,1]){let _=function(S,T,z=0){return[x+d*(.15+T*(t?.39:.18)+z),T,S]},x=d*f;Jt(n,[[-3.4,.69,.58,-.38,x*.95],[-2.95,.84,.76,-.38,x],[0,.96,.96,-.24,x],[3,.95,.94,-.15,x],[5.5,.86,.92,-.13,x],[6.4,.8,.82,-.1,x],[7,.76,.78,-.1,x]],l),n.box(x,-.37,-3.4,1.43,1.38,.71,l),n.box(x,-.37,-3.77,1.24,1.13,.05,U(1120034)),Jt(n,[[6.2,.82,.84,-.09],[6.5,.85,.85,-.09],[7.25,.78,.78,-.09],[7.55,.8,.8,-.09],[8.25,.635,.635,-.09],[8.26,.575,.575,-.09]],u,32,x,1),Jt(n,[[8.22,.58,.58,-.09],[8.26,.55,.55,-.09],[8.27,0,0,-.09]],U(2299925),32,x);let g=new At,E=[_(2.1,.5),_(5.77,4.32),_(7.7,4.37),_(6.76,.49)];g.face(...E,_t(l,.7));let b=[_(2.1,.5,-.106),_(5.77,4.32,-.081),_(7.7,4.37,-.081),_(6.76,.49,-.106)];g.face(...b,c);for(let S=0;S<4;S++)g.face(E[S],E[(S+1)%4],b[(S+1)%4],b[S],_t(l,.69));g.face(_(2.77,1.15,.01),_(5.8,4.22,.01),_(7.59,4.26,.01),_(6.84,1.3,.01),c);for(let S of[-.113,.018])g.face(_(5.42,3.8,S),_(5.77,4.33,S),_(7.73,4.38,S),_(7.6,3.85,S),h),g.face(_(3.83,2.1,S),_(4.05,2.34,S),_(7.41,3.63,S),_(7.39,3.44,S),h),g.face(_(3.68,1.91,S),_(3.79,2.01,S),_(7.4,3.35,S),_(7.38,3.24,S),U(16448250));for(let S of[-.118,.022]){let T=(z,$)=>_(z,$,S);g.face(T(5,2.38),T(5.48,3.56),T(5.83,3.58),T(5.33,2.4),U(16773598)),g.face(T(5.6,2.58),T(6,3.54),T(6.34,3.54),T(5.93,2.57),U(16773598))}r.push(Sn(g,i,!0)),bn(n,[[(f+.72)*d,.15,4.1],[4.87*d,-.25,7.3],[4.91*d,-.24,8.5],[(f+.7)*d,.04,8.54],[(f+.57)*d,.02,7.4]],_t(l,.86)),bn(n,[[.5*d,.42,t?-6.5:-5.2],[d*(t?2.45:3.88),.51,.3],[3.1*d,.35,4.4],[.5*d,.37,4]],_t(l,.94));let y=new At,M=m-2.1,L=t?2.36:2.55,P=L+1.51;bn(y,[[0,.47,-.74],[d*M,.27,L],[d*M,.27,P],[d*M*.23,.42,3.73],[0,.45,4.26]],l,.15),y.face([0,.48,-.75],[d*M,.28,L],[d*M,.28,L+.14],[0,.48,-.45],_t(l,.76)),y.face([d*.3,.48,3.15],[d*(M-.12),.29,P-.48],[d*(M-.12),.29,P-.38],[d*.3,.48,3.24],_t(l,.51)),y.face([d*(M-.37),.31,L-.09],[d*M,.29,L],[d*M,.29,P],[d*(M-.37),.31,P-.02],h),y.box(d*M,.22,L+.48,.1,.08,.28,U(d>0?1179520:16720384));for(let S of[.42,.69,.88]){let T=Math.abs(S);y.face([d*M*T,.54-T*.2,-.68+T*3.29],[d*M*(T+.006),.54-T*.2,-.68+T*3.29],[d*M*(T+.006),.54-T*.2,3.32+T*.28],[d*M*T,.54-T*.2,3.32+T*.28],_t(l,.54))}let w=(S,T,z,$,at,R,G=.065)=>{let q=st=>.475-.2*st/M+G;y.face([d*S,q(S),T],[d*z,q(z),$],[d*z,q(z),$+at],[d*S,q(S),T+at],R)};for(let S=0;S<3;S++)w(.78+S*.23,.8+S*.11,.975+S*.23,.87+S*.11,.075,U(14994562));w(.48,2.77,M-.2,P-.67,.029,U(3622227)),w(.37,2.86,M-.2,P-.58,.024,U(12830403));for(let S=0;S<5;S++){let T=.14+S*.152;w(M*T,-.34+3.28*T,M*(T+.13),-.34+3.28*(T+.13),.04,U(3753561))}for(let S=0;S<3;S++)w(M-1.43+S*.16,L-.41,M-1.32+S*.16,L-.353,.058,U(3422779));let N=M*.6,j=t?2.36:2.39;w(N-.95,j-.13,N+.95,j-.13,.26,U(3621712),.076);for(let[S,T,z,$]of[[.46,.46,.085,3490640],[.345,.135,.094,14409947]]){let at=y.point(d*N,.475-.2*N/M+z,j),R=[];for(let G=0;G<10;G++){let q=G*wt/5,st=G%2?T:S,ft=N+Math.sin(q)*st;R.push(y.point(d*ft,.475-.2*ft/M+z,j-Math.cos(q)*st))}for(let G=0;G<10;G++)y.tri(at,R[G],R[(G+1)%10],U($))}s.push(Sn(y,i));for(let[S,T]of[[6.56,.848],[7.34,.807],[7.62,.8],[8.18,.679]])Jt(n,[[S,T,T,-.09],[S+.062,T-.003,T-.003,-.09]],U(3157297),32,x);for(let S=0;S<24;S++){let T=($,at,R)=>[x+Math.sin($)*at,-.09+Math.cos($)*at,R],z=S*wt/12;n.face(T(z,.841,7.53),T(z+.232,.841,7.53),T(z+.224,.66,8.26),T(z+.018,.66,8.26),_t(u,.83+.27*Math.cos(z)))}let B=new At;Jt(B,[[8.26,.545,.545,-.09],[8.29,.438,.438,-.09]],U(14897172),30,x),Jt(B,[[8.29,.42,.42,-.09],[8.3,.22,.22,-.09],[8.31,0,0,-.09]],U(11808785),30,x);for(let S=0;S<22;S++){let T=($,at)=>[x+Math.sin(at)*$,-.09+Math.cos(at)*$,8.319],z=S*2*wt/22;B.face(T(.408,z),T(.408,z+.083),T(.09,z+.13),T(.09,z),U(15099166))}a.push(B.bake(i));let H=new At;Jt(H,[[-2,.01,.01,0],[-1.56,.127,.127,0],[1.54,.127,.127,0],[1.63,.085,.085,0]],U(16184811),10),H.box(0,0,1.19,.7,.03,.44,c),H.box(0,0,1.18,.03,.63,.4,c),o.push(H.bake(i))}Jt(e,[[-3.9,.75,.9,.03],[-2,1.3,1,.04],[0,2,.81,0],[3,2.1,.71,.12],[5.3,1.74,.56,.14],[6.9,1.44,.32,.11],[8,.58,.21,.08],[8.65,.36,.15,.06]],l,32);for(let d of[-1,1]){Jt(e,[[-2.8,.85,.77,-.32],[0,.96,.96,-.24],[3,.95,.94,-.15],[5.5,.86,.92,-.13],[6.4,.8,.82,-.1],[7.2,.74,.72,-.1]],l,24,f*d),bn(e,[[.5*d,.42,-3.6],[d*(t?2.45:3.88),.51,.3],[3.1*d,.35,4.4],[.5*d,.37,4]],_t(l,.94));for(let x of[e,n]){x.face([.14*d,1.043,-1.7],[.55*d,.925,-1.55],[.6*d,.852,2],[.13*d,.86,2],_t(l,.85));for(let g=0;g<7;g++){let _=1.45+g*.155;x.face([1.13*d,.769,_],[1.77*d,.813,_],[1.77*d,.813,_+.073],[1.13*d,.769,_+.073],_t(l,.38))}x.box(.64*d,.875,-1.28,.074,.07,2.74,_t(l,.86)),x.box(.788*d,.724,3.54,.063,.071,3.23,_t(l,.62)),x.box(.16*d,.69,4.9,.055,.052,1.6,c)}}return{back:Sn(e,i),body:Sn(n,i),engines:a,w:s,tail:r,missiles:o,span:m,d:f}}function vs(i,t,e){let n=[],s=fe(322),a=U(15065814);for(let f=0;f<16;f++)for(let d=0;d<16;d++){let x=f*32-256,g=d*32-256,_=new At,E=0,b=0;for(let P=0;P<=32;P++)for(let w=0;w<=32;w++){let N=t[Math.min(511,x+w+256)*512+Math.min(511,g+P+256)]/8;E=Math.max(E,N),b=Math.min(b,N)}let y=E===0?2:32;_.grid(y,y,(P,w,N,j)=>{let B=N*(32/y)+g,H=j*(32/y)+x;return[B*62.5,Math.max(0,t[Math.min(511,H+256)*512+Math.min(511,B+256)]/8),H*62.5,(B+256)/512,(H+256)/512]});let M=_.bake(i,3),L=M;if(y>4){let P=new At,w=y+1;for(let N=0;N<y;N+=4)for(let j=0;j<y;j+=4){let B=N+w*j,H=B+2+2*w;for(let S=0;S<4;S++){let T=B+S;j||P.tri(T,T+1,H,-1),j+4===y&&P.tri(T+4*w+1,T+4*w,H,-1),N||P.tri(B+(S+1)*w,B+S*w,H,-1),N+4===y&&P.tri(B+S*w+4,B+(S+1)*w+4,H,-1)}j&&P.tri(B,B+4,H,-1),N&&P.tri(B+4*w,B,H,-1),j+4<y&&P.tri(B+4*w+4,B+4*w,H,-1),N+4<y&&P.tri(B+4,B+4*w+4,H,-1)}L={...M,b:i.reserve(P.t.length*4),n:P.t.length/4},new Uint32Array(i.memory.buffer,L.b,P.t.length).set(P.t)}n.push({p:K(g*62.5+1e3,E*.5,x*62.5+1e3),radius:Math.hypot(1415,E*.5),m:M,lod:L})}let o=fe(5335),r=new At,l=new At,c=new At,u=new At,h=new At;function p(f,d,x,g,_=5462883,E=9.6){u.quad(...[[-1,-1],[1,-1],[1,1],[-1,1]].map(([b,y])=>u.point(f+b*x/2,E,d+y*g/2,(f+b*x/2)*.041,(d+y*g/2)*.041)),U(_))}function m(f,d,x,g,_,E=a){let b=e(f,d);r.box(f,b+g/2,d,x,g,_,E);let y=f-x/2,M=d+_/2,L=b+g,P=o();if(p(f,d,x-.44,_-.44,g>48?15328727:P<.18?10706497:P<.37?9016986:P<.62?13944223:13223355,L+.13),g<48&&P>.42)for(let w=0;w<3;w++){let N=f+x*.17+w*1.98;r.box(N,L+.34,d-_*.25,1.88,.28,4.35,U(13619923)),r.box(N,L+.51,d-_*.25,1.7,.15,4.18,U(2639194))}if(g>12){for(let w=0;w<4;w++)r.box(f-x*.33+w*2.15,L+.69,d+_*.33,1.62,1.13,1.29,U(12040632));r.box(f-x*.37,L+2.6,d,.143,5,.143,U(7829625))}for(let w of[-1,1])r.box(f+w*(x*.5-.25),L+.32,d,.44,.69,_,_t(E,1.07));r.box(f,L+.55,d+_*.19,x*.138,1.32,_*.23,_t(E,.85)),r.box(f,L+1.23,d+_*.19,x*.11,.092,_*.18,U(5464169)),r.box(f-x*.27,L+.44,d-_*.27,3,1.12,2.71,U(10921636)),l.face([y+.08,b+.54,M],[y+.08,b+.54,M-_],[y-g*.98,b+.54,M-_+g*.45],[y-g*.98,b+.54,M+g*.45],Rt(8,19,32,115));for(let w of[-1,1])r.box(f+w*(x*.5+.09),b+2.1,d,.23,1.94,_*.84,U(2506320)),r.box(f,b+2.1,d+w*(_*.5+.08),x*.88,1.96,.21,U(2702665));if(l.face([y,b+.6,M],[y+x,b+.6,M],[y+x-g*.98,b+.6,M+g*.45],[y-g*.98,b+.6,M+g*.45],Rt(8,19,32,115)),g>12){for(let w=4;w<g-1;w+=3.8)if(r.box(f,b+w,d,x+.26,g>48?2.24:1.75,_+.26,U(g>48?9280420:5665672)),g>48)for(let N of[-1,1])r.box(f+N*(x*.5+.08),b+w-1.42,d,.87,.49,_+.95,U(16777195)),r.box(f,b+w-1.42,d+N*(_*.5+.08),x+.75,.49,.87,U(16777195));r.box(f,b+g+.6,d,x*.23,1.3,_*.4,_t(E,.83));for(let w of[-1,1]){for(let N=-_/2+.5;N<=_/2;N+=4.2)r.box(f+w*(x/2+.17),b+g/2,d+N,.34,g,.59,E);for(let N=-x/2+.5;N<=x/2;N+=4.8)r.box(f+N,b+g/2,d+w*(_/2+.14),.74,g,.34,E);g>48&&(r.box(f+w*(x*.5-.05),b+g/2,d-.5*_+.7,1.4,g+1.8,2.3,U(16770979)),r.box(f,b+g-2.7,d+w*(_*.5+.47),x+1.4,4.65,.88,U(15525590)),r.box(f,b+g-2.1,d+w*(_*.5+1),6,1.72,.24,U(12606518)))}}}p(-602,1040,68,2820,8814192,9.3),p(-602,1040,62,2820,4277322),p(-507,1040,18,2730,6251106,9.4);for(let f of[-280,40,630,1040,1530,1970,2350])p(-546,f,79,18,6448488,9.46),p(-545,f,77,.43,16234569,9.68);p(-507,1040,.55,2722,16703327,9.75);for(let f of[-1,1]){p(-602+8*f,1080,4.5,2420,3751491,9.72);for(let d=0;d<3;d++)for(let x of[-1,1])p(-602+17*f,1040+x*(1090-d*156),d===0?6:3,d===0?51:26,15855851,9.92)}for(let f of[40,640,1530,2050]){p(-457,f,76,275,10329236,9.24);for(let d=-1;d<=1;d++){let x=f+78*d;r.box(-445,15,x,41,12,51,U(10923694)),r.box(-465.7,14,x,.8,10,46,U(3425878)),r.box(-445,21.13,x,42,.61,52,U(d===0?10332845:14275524));for(let g=0;g<4;g++)r.box(-445,21.52,x-19+g*12,32,.31,2,U(6321281));p(-479,x,22,.58,16765776,9.8)}}for(let f=-325;f<2390;f+=68)p(-602,f,2.6,33,16777215,9.83);for(let f=-1;f<=1;f+=2){p(-602+f*29,1040,.9,2800,16181665,10);for(let d=0;d<6;d++)p(-602+f*(3+4*d),2370,2,45,16777215,9.9)}for(let f=0;f<3;f++){let d=-391+128*f;p(d,1100,18,2540,11250082,9.3),p(d,1100,14,2540,6579818,9.7);for(let x=-145;x<2350;x+=17)p(d,x,.22,6,16772533,9.94);for(let x=0;x<15;x++){let g=-145+175*x;p(-240,g,500,12,7303283,9.81),p(d+36,g+87,46,149,10131856,9.22);for(let _=0;_<8;_++){let E=d+11,b=g+15+_*6;if(p(E,b,6,.26,16116682,9.8),(f+_)%3===1)continue;let y=U([15067099,11546400,1588824,1909028,2132864,11582660][(_+f)%6]);r.box(E,10.36,b+2.1,4.7,1.2,2.4,y),r.box(E,11.02,b+2.1,2.7,.5,2.22,U(2307136)),r.box(E,11.32,b+2.1,1.78,.11,2.2,y)}for(let _=0;_<4;_++){let E=g+24+_*39;m(d+59,E,25+s()*39,4+s()**3*29,21+s()*10,_t(a,.68+s()*.32)),r.box(d+3,10.66,E,2,1.4,4,U([16138786,2648459,15658734][_%3]))}}}m(-35,1245,32,91,73),m(-33,1170,33,32,55),m(-31,1309,28,21,32);for(let f of[82,426,778,1245,1623,1950,2185]){p(6,f,57,79,14339510,10.01),p(8,f,25,54,16775917,10.1),p(8,f,22,51,1755097,10.17);for(let d=-3;d<=3;d++)r.box(26,10.42,f+d*8,3.8,.72,1.22,U(16773080)),r.box(30,11.58,f+d*8,.15,3,.15,U(5591371)),r.box(30,13.07,f+d*8,3.2,.26,3.2,U(d%2?15947318:16775633))}p(43,1100,3.8,2430,14204048,8.5),p(-65,1250,112,212,12696754,9.34);for(let f=0;f<3300;f++){let d=s()*3400-3350,x=s()*7400-3200;f<300&&(d=11+s()*69,x=s()*2500-150),f>=300&&f<725&&(d=-(f%3)*128-391+(f%2?9:-9),x=s()*2460-117);let g=e(d,x);if(g<3||f>=725&&d>-730&&d<10&&x>-320&&x<2500)continue;let _=6+s()*12;if(f<725){let M=g+_,L=h.point(d,M,x);h.tri(L,h.point(d+.3,g,x+.23),h.point(d-.3,g,x-.23),U(5783851)),h.tri(L,h.point(d+.22,g,x-.29),h.point(d-.22,g,x+.29),U(7361835));for(let P=0;P<11;P++){let w=2.4*P+f,N=Math.cos(w)*_*(.29+.17*s()),j=Math.sin(w)*_*(.29+.17*s()),B=h.point(d+.54*N+.18*j,M+_*.052,x+.54*j-.18*N),H=h.point(d+.54*N-.18*j,M+_*.052,x+.54*j+.18*N),S=h.point(d+N*.56,M+_*.129,x+j*.56),T=h.point(d+N,M-_*s()*.32,x+j),z=U([7312425,3627290,5993756,8623406][P%4]);h.quad(L,B,S,H,z),h.quad(S,B,T,H,_t(z,.66));let $=d-_*.75,at=x+.34*_;l.tri(l.point($,g+.78,at),l.point($+N*.54-j*.21,g+.79,at+j*.54+N*.21),l.point($+N,g+.78,at+j),Rt(7,22,18,127))}l.face([d-.38,g+.79,x-.2],[d+.38,g+.79,x+.2],[d-_*.75+.38,g+.79,x+_*.34],[d-_*.75-.38,g+.79,x+_*.34],Rt(7,21,14,103));continue}let E=c.point(d,g+_,x),b=c.point(d+.8,g,x),y=c.point(d-.8,g,x);c.tri(E,b,y,U(7361835));for(let M=0;M<6;M++){let L=M*wt/3,P=Math.cos(L)*_*.44,w=Math.sin(L)*_*.44;c.tri(E,c.point(d+P,g+_*.68,x+w),c.point(d+P*.57+w*.38,g+_*1.08,x+w*.57-P*.38),U(M%2?4742945:6849328))}l.face([d-2,g+.55,x-2],[d+2,g+.55,x+2],[d-_+3,g+.55,x+5],[d-_-5,g+.55,x+2],Rt(12,21,14,100))}for(let f=0;f<910;f++){let d=-391+128*(f%3)+96,x=o()*2560-175,g=d+o()*19,_=x,E=e(g,_);if((_+145)%175<11||(_+145)%175>167||E<5||g>-59&&Math.abs(_-1245)<140)continue;let b=5+o()*11,y=2+o()*4,M=U([6787118,5338914,3297056,4749357,7572006][f%5]),L=c.point(g,E+.57*b,_);c.tri(L,c.point(g-.27,E,_+.25),c.point(g+.27,E,_-.25),U(6115384)),c.tri(L,c.point(g+.27,E,_+.25),c.point(g-.27,E,_-.25),U(6115384));for(let P=0;P<4;P++){let w=1.98*P+f,N=P?g+y*.62*Math.cos(w):g,j=P?_+y*.6*Math.sin(w):_,B=E+b*(P?.68+.12*o():.83),H=y*(P?.5+o()*.36:.85),S=c.point(N,B+.71*H,j),T=c.point(N,B-1.11*H,j),z=[];for(let $=0;$<8;$++){let at=$*wt*.25+f*.12,R=H*(.75+o()*.48);z.push(c.point(N+R*Math.cos(at),B+H*(.47*o()-.37),j+R*Math.sin(at)))}for(let $=0;$<8;$++){let at=.98+.14*Math.cos($*wt*.25+f*.12)-P*.075;c.tri(S,z[$],z[($+1)%8],_t(M,at)),c.tri(T,z[$],z[($+1)%8],_t(M,.6*at))}}}return{chunks:n,palms:h.bake(i),street:u.bake(i,14),city:r.bake(i),trees:c.bake(i,15),shadows:l.bake(i,9)}}var $o=K(1,1,1),Qo=K(),$t=(i,t=new zt,e=$o)=>new Vt().compose(i,t,e),ys=i=>i-Math.floor(i);function jo(i){let t=fe(196),e=new Float32Array(65536).map(()=>t());function n(r,l){let c=Math.floor(r)&255,u=Math.floor(l)&255,h=ys(r),p=ys(l),m=c+1&255,f=u+1&255;return h=h*h*(3-2*h),p=p*p*(3-2*p),ye(ye(e[c+256*u],e[m+256*u],h),ye(e[c+256*f],e[m+256*f],h),p)}function s(r,l){let c=0;for(let u=1;u<=64;u*=2)c+=(n(r*u,l*u)-.5)/u;return c}function a(r,l,c,u){let h=new Uint32Array(i.memory.buffer,i.texture(r,l,c),l*c);for(let p=0;p<c;p++)for(let m=0;m<l;m++)h[p*l+m]=u(m/l,p/c,m,p)}let o=new Float32Array(512*512);for(let r=0;r<512;r++)for(let l=0;l<512;l++){let c=l/512,u=r/512;o[l+512*r]=n(c*256,u*256)+.82*n(u*256,c*256)+1.4*n(c*256+u*256,u*256)}a(6,512,512,(r,l,c,u)=>{let h=o[(c+1&511)+u*512]-o[(c+511&511)+512*u],p=o[c+(u+1&511)*512]-o[c+(u+511&511)*512];return Rt(255*lt(.28+s(r*5,l*6)*lt(Math.min(r,l,1-r,1-l)*8)),128+h*104,128+p*104)}),a(14,512,512,(r,l,c,u)=>{let h=202+t()*22+s(18*r,18*l)*29+s(3*r,3*l)*21;return(c%128===0||u%128===0)&&(h-=36),Rt(h,h,h)}),a(7,512,256,(r,l)=>{let c=s(r*5,l*4),u=s(100+r*10,44+l*8),h=(r-.5)*2,p=(l-.55)*2,m=.73-h*h-p*p+.4*c+.24*u-.31*Math.abs(Math.sin(r*11))*Math.abs(p),f=Q(259-l*82+38*u+45*c+26*h+17*m,160,255);return Rt(f,f+8,Math.min(255,f+22),Math.floor(lt(m*3.2)*lt((.94-l)*11)*lt((1-Math.abs(h))*11)*lt(l*11)*245))}),a(8,128,128,(r,l)=>{let c=Math.hypot(r-.5,l-.5)*2,u=lt(1-c);return Rt(255,98+157*u,16+218*u**3,Math.floor(u**2*255))}),a(13,1024,1024,(r,l,c,u)=>{let h=c%128,p=(u+Math.floor(c/128)%2*57)%202,m=183+25*n(r*7,l*9)+28*s(r*11,l*11)+t()*13;return(h<2||p<2)&&(m*=.68),(h===3||p===3)&&(m+=27),((h===5||h===122)&&p%8<2||p===5&&h%8<2)&&(m*=.56),h>41&&h<85&&p>20&&p<73&&(p<23||h<44||h>81||p>70)&&(m*=.69),h>52&&h<76&&p>32&&p<43&&p%4<2&&(m*=.48),Rt(m,m,m)}),a(12,512,512,(r,l,c,u)=>{let h=c%64,p=u%80,m=28+t()*12,f=(Math.floor(u/80)*7+Math.floor(c/64)*11)%8;(h<3||p<3)&&(m=13),(h===4||p===4)&&(m=53),p>9&&p<15&&h%5>1&&h>14&&h<51&&(m=195);let d=Math.hypot(h-32,p-42);if(d<21&&(m=12),d<18&&(m=78-p*.7),d<15&&(m=25+t()*13),d<12&&Math.abs((h-32)*Math.cos(f)+(p-42)*Math.sin(f))<1.6&&(m=226),d>11&&d<14&&Math.sin(12*Math.atan2(p-42,h-32))>.75&&(m=178),(f===4||f===6||f===2)&&(h>9&&h<56&&p>20&&p<58&&(m=17),h>14&&h<53&&p>26&&p<51)){if(f===6&&p%4<1&&h%8>1)return Rt(30,182,117);if(f===4&&p%9<3&&h%10<7)return Rt(208,164,92);if(f===2&&h%12<9)return Rt(73,83,86)}return p>68&&p<72&&h>16&&h<48&&h%3&&(m=155),c<64&&d<14?Rt(169,28,21):Rt(m,m+4,m+8)}),a(11,512,512,(r,l,c,u)=>{let h=51+s(r*5,l*8)*28+t()*12-23*(r%.25<.013||l<.01);return c%128===9&&u%10<6&&(h+=67),(c%4===0||u%4===0)&&(h-=9),Rt(h*.84,h*.91,h*.72)})}var Qe=class{constructor(){this.yaw=this.pitch=this.zy=this.zp=0,this.zoom=1,this.desired=1,this.track=!0,this.override=0,this.chase=!1,this.orbitX=this.orbitY=0,this.z2=1,this.heading=new zt}center(t=!1){this.zy=this.zp=this.orbitX=this.orbitY=0,this.track=!1,this.override=0,t&&(this.desired=1)}swap(){this.chase=!this.chase;let t=this.desired;this.desired=this.zoom=this.z2,this.z2=t}step(t,e,n,s){let a=e.lookX||0,o=e.lookY||0;this.desired=Q(this.desired*Math.exp((e.zoom||0)*s*1.6),1,4),this.zoom=ce(this.zoom,this.desired,14,s);let r=s*2.7*n.look/this.zoom,l=Math.abs(a)+Math.abs(o)>.015;if(l?(this.override||(this.zy=this.yaw,this.zp=this.pitch),this.override=.86,this.zy+=a*r,this.zp=Q(this.zp-o*r,-1.54,1.54)):this.override=Math.max(0,this.override-s),this.chase&&(this.orbitX+=a*r,this.orbitY=Q(this.orbitY+o*r,-1.43,1.43),!this.override&&n.returnOrbit&&(this.orbitX=ce(this.orbitX,0,3.8,s),this.orbitY=ce(this.orbitY,0,3.8,s))),!this.override&&t.a.lock&&this.track){if(t.a.los){let h=ke(t.a,t.b.p),p=Math.atan2(h.x,-h.z),m=Math.atan2(h.y,Math.hypot(h.x,h.z)),f=lt((h.angleTo(K(0,0,-1))/ue*this.zoom-4)/12);f=f*f*(3-2*f),this.zy=p*f,this.zp=m*f}}else!this.override&&this.track&&!t.a.lock&&this.wasLocked&&(this.zy=this.zp=0);this.wasLocked=t.a.lock;let c=this.zy-this.yaw;c=Math.atan2(Math.sin(c),Math.cos(c));let u=l?22:n.follow;this.yaw+=Q(c*(1-Math.exp(-s*u)),-s*4.6,s*4.6),this.pitch+=Q((this.zp-this.pitch)*(1-Math.exp(-s*u)),-s*4.6,s*4.6),this.heading=Nt(this.pitch,-this.yaw,0)}};async function Ms(i){let{instance:{exports:t}}=await WebAssembly.instantiate(await(await fetch("render.wasm?v=4")).arrayBuffer()),e=document.createElement("canvas"),n,s=t.memory.buffer,a=t,o=[];t={...a,texture(v,W,A){let V=a.texture(v,W,A);return o[v]={w:W,h:A,p:V},V}};let r=["sky.png","cat.png","hornet.png","albedo.webp","grass.jpg","rock.jpg"];await Promise.all(r.map(async(v,W)=>{let A=new Image;A.src=v,await A.decode();let V=document.createElement("canvas");V.width=A.width,V.height=A.height;let rt=V.getContext("2d");rt.drawImage(A,0,0);let it=rt.getImageData(0,0,V.width,V.height);new Uint8Array(s,t.texture(W,V.width,V.height),it.data.length).set(it.data)})),jo(t),t.prepare();let l=new Int16Array(await(await fetch("height.bin")).arrayBuffer()),c=ds(l),u=vs(t,l,c),h=[vi(t,0),vi(t,1)],p=new At;p.grid(40,22,(v,W)=>{let A=(v-.5)*2.12,V=(.443-W)*1.193,rt=.64-.24*A*A+.06*(W>.53?1:0);return[A*rt,V*rt,-rt]});let m=[p.bake(t,1),p.bake(t,2)],f=new At,d=new At;f.box(0,-.935,0,1.3,.14,2.4,U(1646376)),f.box(0,-.86,-.76,1.3,.51,.22,U(1514274));let x=new At;f.box(0,-.69,.99,1.14,.91,.33,U(2106417)),f.box(0,-.44,.65,.59,.62,.22,U(1053721)),x.face([-.255,-.16,.52],[.255,-.16,.52],[.255,-.71,.5],[-.255,-.71,.5],-1);for(let v of[-1,1]){let W=v*.56;f.box(W,-.61,.39,.18,.61,1.68,U(2434865)),f.box(W,-.29,.39,.13,.04,1.68,U(5066835)),f.box(W,-.26,.39,.083,.05,1.68,U(1251359)),f.box(v*.31,-.7,.03,.24,.14,.77,U(4344377));for(let A=0;A<28;A++)f.box(W,-.23,.055*A-.39,.013,.012,.014,U(12369088));x.face([v*.105,-.18,.49],[v*.18,-.18,.49],[v*.226,-.59,.48],[v*.151,-.59,.48],Rt(200,191,146)),f.box(.17*v,-.27,.477,.086,.055,.021,U(10265767)),f.box(.17*v,-.27,.455,.06,.026,.021,U(2435380)),d.face([v*.23,-.52,-.59],[v*.5,-.405,-.59],[v*.5,-.405,.34],[v*.23,-.53,.34],-1),d.face([v*.52,-.411,-.739],[0,-.411,-.739],[0,-.83,-.53],[v*.51,-.83,-.53],-1);for(let A=0;A<6;A++){let V=v*(.046+A*.067);f.box(V,-.465,-.625,.058,.021,.036,U(1645857)),f.box(V,-.467,-.601,.045,.013,.012,U(A===1?11807522:3159875)),f.box(V,-.466,-.593,.028,.0025,.005,U(A===1?16760403:11450029)),f.box(V+.021,-.469,-.596,.003,.003,.004,U(8949137))}}f.box(0,-.65,-.25,.04,.45,.04,U(5199449)),f.box(0,-.41,-.25,.082,.14,.083,U(1119516)),f.box(.018,-.34,-.21,.032,.03,.03,U(16459553));let g=f.bake(t,10),_=d.bake(t,12),E=x.bake(t,11),b=[],y=[];for(let v=0;v<8;v++){let W=new At().grid(1,1,(A,V)=>[A-.5,.5-V,0],(v+1)*31);y.push(W.bake(t,7)),b.push(W.bake(t,8))}let M=new Float32Array(s,t.matrix(),16),L=new Vt,P,w,N,j,B,H,S,T,z=!1,$;function at(){if($)return;let{pixels:v,shade:W,size:A}=Mn(),V=[],rt=new Uint8Array(s,o[6].p,512*512*4);for(let tt=0;tt<512;tt++)for(let dt=0;dt<512;dt++)rt[4*(dt+tt*512)]=W[Math.round(dt*1.5)+A*Math.round(tt*1.5)];let it=new Uint32Array(s,a.texture(7,512,512),512*512),X=new Uint32Array(s,o[7].p,512*256);for(let tt=0;tt<128;tt++)for(let dt=0;dt<256;dt++)it[tt*512+dt]=X[tt*1024+dt*2];for(let tt=0;tt<=ie*2;tt++){let dt=tt%2*256,yt=(tt>>1)*128,I=[];for(let ot=0;ot<8;ot++){let pt=new At().grid(1,1,(mt,Ut)=>[mt-.5,.5-Ut,0,(dt+1+mt*253)/511,(yt+1+Ut*125)/511],(ot+1)*31);I.push(pt.bake(a,7))}if(tt===0){y=I;continue}V.push(I);let D=tt>ie,F=(tt-1)%ie*Ft*Lt*Zt;for(let ot=0;ot<128;ot++)for(let pt=0;pt<256;pt++){let mt=0,Ut=0,me=0,ge=pt*(Ft-1)/255,Ie=Math.floor(ge),et=ge-Ie,Tt=Math.min(Ie+1,Ft-1),Pt=ot*((D?Zt:Lt)-1)/127,Mt=Math.floor(Pt),It=Pt-Mt,ae=Math.min(Mt+1,(D?Zt:Lt)-1);for(let be=0;be<(D?Lt:Zt);be++){let Ii=D?Mt:Zt-1-be,kn=D?Lt-1-be:Lt-1-Mt,Us=D?ae:Ii,Ds=D?kn:Lt-1-ae,on=2*(F+Ie+Ft*(kn+Lt*Ii)),ln=2*(F+Ie+Ft*(Ds+Lt*Us)),cn=(Tt-Ie)*2,Ns=(v[on]*(1-et)+v[on+cn]*et)*(1-It)+(v[ln]*(1-et)+v[ln+cn]*et)*It,Fs=(v[on+1]*(1-et)+v[on+cn+1]*et)*(1-It)+(v[ln+1]*(1-et)+v[ln+cn+1]*et)*It,Vn=(1-mt)*Ns*58e-5;mt+=Vn,Ut+=Vn*Fs,me+=Vn*kn/Lt}let jt=Math.max(.001,mt),oe=me/jt,se=Ut/(255*jt),an=255*(.36+.34*oe+.49*se),Bn=255*(.45+.3*oe+.45*se),Ls=255*(.57+.24*oe+.37*se),zn=be=>Math.min(255,be/(1+Math.max(0,be/255-.88)*.55));it[dt+pt+512*(yt+ot)]=Rt(zn(an),zn(Bn),zn(Ls),Math.round(mt*252))}let Y=new Uint8Array(it.buffer,it.byteOffset+4*(dt+512*yt),4*(127*512+256)),nt=Y.slice();for(let ot=2;ot<126;ot++)for(let pt=8;pt<1016;pt++){let mt=ot*2048+pt;nt[mt]=(Y[mt-8]+4*Y[mt-4]+6*Y[mt]+4*Y[mt+4]+Y[mt+8])/16}for(let ot=2;ot<126;ot++)for(let pt=8;pt<1016;pt++){let mt=ot*2048+pt;Y[mt]=(nt[mt-4096]+4*nt[mt-2048]+6*nt[mt]+4*nt[mt+2048]+nt[mt+4096])/16}}$=V}try{let v=e.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(v?.createShader){let W=_s(v,s,o,M,u);z=!0,t={...t,...W},e.addEventListener?.("webglcontextlost",()=>{if(!z)return;let A=document.createElement("canvas");n=A.getContext("2d",{alpha:!1,desynchronized:!0}),e.replaceWith(A),e=A,z=!1,t=a,P=w=0,Ht=-10,at()},{once:!0})}}catch(v){console.warn("Graphics fallback",v),e=document.createElement("canvas")}z||(at(),n=e.getContext("2d",{alpha:!1,desynchronized:!0})),i.append(e);function R(v,W=L,A=1,V=0){M.set((W===L?H:new Vt().multiplyMatrices(H,W)).elements),t.draw(v.a,v.count,v.b,v.n,v.mode,A,V)}function G(v){let W=v.clone().applyMatrix4(H),A=-W.z||1e-5;return{x:.5+N*W.x/A/P,y:.5-N*W.y/A/w,d:A,f:N/P}}function q(v,W,A,V=A){R(v,$t(W,S,K(A,V,1)))}function st(v,W,A){let V=h[v.type],rt=v.p,it=$t(rt,v.q),X=v.type?0:v.sweep*.69,tt=K(.754,.592,-.283).applyQuaternion(v.q.clone().invert()),dt=.52+.43*lt(tt.y)+.08*Math.abs(tt.x),yt=13*lt(tt.y*2-.5);R(A?V.back:V.body,it,dt,yt);for(let I=0;I<2;I++){let D=I?1:-1;if(R(V.w[I],it.clone().multiply($t(K(D*2.1,0,0),Nt(0,-D*X,0))),dt,yt),(!v.tail||I)&&R(V.tail[I],it,.63+.43*lt(D*tt.x),1),v.msl>I&&R(V.missiles[I],it.clone().multiply($t(K(D*3,-.13,1.47)))),!A&&v.rpm>.62&&v.engine!==D){R(V.engines[I],it);let F=K(D*V.d,-.09,8.47).applyMatrix4(it),Y=v.rpm>.99?3.5:1.85+.24*v.rpm;if(q(b[v.rpm>.99?7:4],F,Y),v.rpm>1)for(let nt=1;nt<=9;nt++){let ot=(v.rpm-1)*3.2+.22;q(b[Math.max(0,7-nt)],K(D*V.d,-.09,8.36+nt*ot).applyMatrix4(it),1.82-.057*nt)}}if(Math.abs(v.g)>4)for(let F=0;F<5;F++){let Y=K(D*(2.5+F*.61),.65,.85+F*.64).applyMatrix4(it);q(y[0],Y,3.9,1.1)}}}let ft=new At;for(let v=0;v<2*Ve;v++)ft.face([0,0,0],[0,0,0],[0,0,0],[0,0,0],0);let gt=ft.bake(t,9),Et=new Float32Array(s,gt.a,gt.count*5),St=new Uint32Array(s,gt.b,gt.n*4);function vt(v,W){if(!v.wake||v.dead||v.p.distanceTo(B)>2300)return;let A=[mi(v,W),...v.wake],V=0;for(let rt of["left","right"]){let it=null;for(let X=0;X<A.length;X++){let tt=A[X][rt],dt=lt((W-A[X].t)*1.5),yt=X?tt.clone().sub(A[X-1][rt]):v.v.clone().negate();yt.lengthSq()<.001&&(yt=v.v.clone().negate());let I=yt.cross(B.clone().sub(tt)).normalize().multiplyScalar(.074+dt*.54),D=[tt.clone().add(I),tt.clone().sub(I)];if(it){let F=A[X].strength*(1-dt)**1.39,Y=Rt(237,249,255,Math.round((z?76:31)*F));St[V*8+3]=St[V*8+7]=Y;let nt=20*V;for(let ot of[it[0],it[1],D[1],D[0]])Et[nt]=ot.x,Et[nt+1]=ot.y,Et[nt+2]=ot.z,nt+=5;V++}it=D}}M.set(H.elements),t.draw(gt.a,gt.count,gt.b,V*2,9,1,-1,!0)}let Ht=-10;function qt(v,W,A,V,rt,it){let X=v.a,tt=v.b,dt=V/rt,yt=Math.max(32,Math.round(V*it)),I=Math.max(32,Math.round(rt*it));yt*I>25e5&&(yt=Math.floor(Math.sqrt(247e4*dt)),I=Math.floor(yt/dt)),(P!==yt||w!==I)&&(P=e.width=yt,w=e.height=I,z||(j=new ImageData(new Uint8ClampedArray(s,t.pixels(),yt*I*4),yt,I)));let D=W.chase||X.dead,F=K(A.x*.01,A.y*.01,A.z*.01),Y=W.zoom,nt=lt((Math.abs(Math.sin(W.yaw))-.052)*5.8);F.x+=.104*nt*Math.sign(Math.sin(W.yaw)),F.y+=.038*nt+.032*lt(-W.pitch*2);let ot=A.motion*(Math.max(0,Math.abs(X.g)-4)*57e-5+(X.flash>0?.002:0));if(!D)S=X.q.clone().multiply(W.heading).multiply(Nt((A.pitch||0)*ue+Math.sin(v.time*43)*ot,-A.yaw*ue,A.tilt*ue)),B=K(0,1.37,-5.84).add(F).applyQuaternion(X.q).add(X.p),N=Math.max(w*1.02,Math.min(P,w*2.25))*.5/Math.tan(A.fov*ue*.5)*Y;else{let et=X.q.clone(),Tt=K(1,0,0).applyQuaternion(et).y,Pt=K(0,1,0).applyQuaternion(et).y;et.multiply(Nt(0,0,-Math.atan2(Tt,Pt)*(1-A.roll)));let Mt=A.distance*Math.max(1,.82/dt);S=et.multiply(Nt(-Math.atan2(A.height,Mt)-W.orbitY,-W.orbitX,0)),B=K(A.offset,0,Mt).applyQuaternion(S).add(X.p),B.y=Math.max(B.y,c(B.x,B.z)+2),S=S.clone().multiply(Nt(.135/Y,0,0)),N=Math.max(w*1.05,Math.min(P,w*2.2))*.5/Math.tan(A.lens*ue*.5)*Y}if(z){let et=K(.754,.592,-.283).normalize(),Tt=new Vt().lookAt(et,Qo,K(0,1,0)).setPosition(X.p).invert(),Pt=new Vt().makeScale(1/12,1/12,-1/12).multiply(Tt),Mt=$t(X.p,X.q),It=h[X.type],ae=[[It.body,Mt]];for(let jt=0;jt<2;jt++){let oe=jt?1:-1,se=Mt.clone().multiply($t(K(oe*2.1,0,0),Nt(0,X.type?0:-oe*X.sweep*.69,0)));ae.push([It.w[jt],se]),(!X.tail||jt)&&ae.push([It.tail[jt],Mt])}t.jetShadow(Pt,ae)}if(!D&&X.type===0&&(Math.abs(v.time-Ht)>.14||v.time===0)){Ht=v.time;let et=$t(B,X.q.clone().multiply(Nt(.018,wt,0)));M.set(et.elements),t.start(192,64,100,v.time,B.y,!0),H=et.clone().invert();for(let Tt of u.chunks)Tt.p.clone().applyMatrix4(H).z<1600&&R(Tt.lod);R(h[tt.type].body,$t(tt.p,tt.q)),t.capture()}let pt=$t(B,S);H=pt.clone().invert(),T=kt(S),M.set(pt.elements),t.start(P,w,N,v.time,B.y);let mt=(et,Tt)=>{let Pt=et.clone().applyMatrix4(H);return Pt.z<Tt&&Math.abs(Pt.x)<-Pt.z*P/(2*N)+Tt*1.7&&Math.abs(Pt.y)<-Pt.z*w/(2*N)+Tt*1.7};for(let et of u.chunks)mt(et.p,et.radius)&&R(et.p.distanceToSquared(B)>41e6?et.lod:et.m);B.length()<13e3&&mt(K(-250,0,1e3),1800)&&(R(u.street),R(u.city),B.length()<5900&&(R(u.trees),R(u.palms),z||R(u.shadows))),st(tt,W,!1),st(X,W,!D),D&&vt(X,v.time),X.los&&vt(tt,v.time);let Ut=0;if(z)t.clouds(pt,2*N/P,2*N/w,A.quality===1?.59:it<.81?.78:1);else{let et=K(0,1,0),Tt=new zt().setFromRotationMatrix(new Vt().lookAt(B,B.clone().add(T),et));for(let Pt=0;Pt<de.length;Pt++){let Mt=de[Pt],It=Mt.pos.distanceTo(B);if(It<Mt.w*.37&&(Ut=Math.max(Ut,lt((.37-It/Mt.w)*3.1))),It>17900||!mt(Mt.pos,Mt.w*.69)||It<Mt.w*.1)continue;let ae=Math.abs(Mt.pos.y-B.y)/It,jt=lt((18e3-It)/5e3)*lt((It/Mt.w-.1)*3),oe=lt((ae-.37)*3.9);for(let se=0;se<2;se++){let an=jt*(se?oe:1-oe);if(an<.06)continue;let Bn=$[Pt%ie+se*ie][Q(Math.round(an*8)-1,0,7)];R(Bn,$t(Mt.pos,Tt,K(Mt.w,Mt.w*(.5+.47*ae),1)))}}}for(let et of v.effects){let Tt=1-et.life/et.max;et.kind==="smoke"||et.kind==="trail"?q(y[Math.floor((1-Tt)*4)],et.p,(3+et.size*Tt)*2):q(b[Math.floor(7*(1-Tt))],et.p,et.size*(et.kind==="boom"?Tt*4+.6:5))}for(let et of v.shots)et.rocket&&q(b[7],et.p,7);let me=$t(X.p,X.q),ge=me.clone().multiply($t(K(0,1.37,-5.84)));if(!D){A.canopyRain&&(z?t.canopyRain(v.time,P,w,X.speed,.95):xs(j.data,P,w,v.time,X.speed,.95)),R(g,ge),R(_,ge),R(E,ge);let et=K(.754,.592,-.283).applyQuaternion(X.q.clone().invert());R(m[X.type],ge,.91+.2*et.y,.42*et.x)}return z||n.putImageData(j,0,0),{project:G,cam:B,rot:S,external:D,cockpit:(et,Tt)=>{let Pt=(et-.5)*2.12,Mt=(.443-Tt)*1.193,It=.64-.24*Pt*Pt+(Tt>.53?.06:0);return G(K(Pt*It,Mt*It,-It).applyMatrix4(ge))},haze:Ut,front:T,renderer:z?"WebGL":"Software"}}return{render:qt,ground:c,get canvas(){return e},get gpu(){return z}}}function tl(i,t=.12){return Math.sign(i)*Math.pow(Math.max(0,(Math.abs(i)-t)/(1-t)),1.28)}var En=class{constructor(){this.before=[],this.held=!1,this.pressAt=0,this.lastTap=-1e3,this.block=!1}poll(t,e,n=!1){let s={events:[]};if(!t)return this.before=[],this.held=this.block=!1,this.dir="",s;let a=t.buttons.map(p=>p.pressed),o=p=>a[p]&&!this.before[p],r=(p,m)=>{o(p)&&s.events.push(m)},[l,c,u,h]=t.axes.map(p=>tl(p));if(n){this.held=!1,this.block=!1,r(0,"enter"),r(1,"back"),r(9,"continue"),r(12,"prev"),r(13,"next"),r(14,"minus"),r(15,"plus");let p=Math.abs(c)>.45?c>0?"next":"prev":Math.abs(l)>.45?l>0?"plus":"minus":"";p&&p!==this.dir&&s.events.push(p),this.dir=p}else{if(s.fire=!!a[0],s.throttle=(t.buttons[7]?.value||0)-(t.buttons[6]?.value||0),s.pitch=c,s.roll=l,s.yaw=+!!a[15]-+!!a[14],r(1,"missile"),r(2,"lock"),r(3,"cam"),r(4,"flare"),r(5,"eye"),r(8,"view"),r(9,"pause"),o(11)&&(this.held=!0,this.pressAt=e,this.used=!1),this.held&&a[11]&&(s.zoom=-h,Math.abs(h)>.015&&(this.used=!0)),this.held&&!a[11]){if(!this.used&&e-this.pressAt<330){let p=e-this.lastTap<360;s.events.push(p?"reset":"center"),this.lastTap=p?-1e5:e}this.held=!1,this.block=!0}!u&&!h&&(this.block=!1),!this.held&&!this.block&&(s.lookX=u,s.lookY=h)}return this.before=a,s}};var wn=class{start(){if(this.ctx){this.ctx.resume().catch(()=>{});return}let t=this.ctx=new AudioContext,e=this.out=t.createGain();e.gain.value=0,e.connect(t.destination);let n=this.buf=t.createBuffer(1,t.sampleRate*3,t.sampleRate),s=n.getChannelData(0);for(let a=0;a<s.length;a++)s[a]=Math.random()*2-1;this.nodes=[];for(let a=0;a<5;a++){let o=t.createGain(),r=t.createBiquadFilter(),l=a>1?t.createOscillator():t.createBufferSource();o.gain.value=0,r.type="lowpass",r.frequency.value=180,a<2?(l.buffer=n,l.loop=!0):l.type=a===2?"triangle":"sine",l.connect(r),r.connect(o),o.connect(e),l.start(),this.nodes.push({f:r,g:o,o:l})}}event(t,e){if(!this.ctx)return;let n=this.ctx,s=n.currentTime,a=n.createGain(),o={lock:[780,.09,.13],ready:[1210,.22,.11],warn:[945,.14,.23],hit:[110,.45,.8],gun:[350,.09,1.3],boom:[210,1.8,1.6],launch:[730,.87,.79],flare:[1800,.25,.44]}[t];if(!o)return;let[r,l,c]=o,u;if(["ready","lock","warn"].includes(t))u=n.createOscillator(),u.frequency.value=r,u.connect(a);else{u=n.createBufferSource(),u.buffer=this.buf;let h=n.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(r,s),h.frequency.exponentialRampToValueAtTime(70,s+l),u.connect(h),h.connect(a)}a.gain.setValueAtTime(1e-4,s),a.gain.linearRampToValueAtTime(c*(e?.35:1),s+.009),a.gain.exponentialRampToValueAtTime(1e-4,s+l),a.connect(this.out),u.start(s),u.stop(s+l+.02)}run(t,e,n){if(!this.ctx)return;let s=this.ctx.currentTime;if(this.out.gain.setTargetAtTime(n?.54:0,s,.045),!n)return;let a=t.a.rpm,o=t.a.speed/265;this.nodes.forEach(({f:r,g:l,o:c},u)=>{r.frequency.setTargetAtTime([100+a*(e?475:216),450+1650*o,230,2200,2400][u],s,.22),l.gain.setTargetAtTime([.49+a*.41,o*.096,.049+a*.038,.017,.01][u],s,.15),u>=2&&c.frequency.setTargetAtTime([0,0,45+49*a,361+446*a,378+450*a][u],s,.18)}),t.shots.some(r=>r.a===t.b&&r.rocket&&!r.decoy)&&(!this.warn||s>this.warn)&&(this.event("warn"),this.warn=s+.46)}};var Ct="#83ffab",Ss="#ffd45c",yi="#75f7ff",bs="#ff4b3b";function Es(i){let t=i.getContext("2d");function e(r,l,c,u,h,p=1.5){t.beginPath(),t.moveTo(r,l),t.lineTo(c,u),t.strokeStyle=h,t.lineWidth=p,t.stroke()}function n(r,l,c,u,h=1.5){t.beginPath(),t.arc(r,l,c,0,2*wt),h?(t.lineWidth=h,t.strokeStyle=u,t.stroke()):(t.fillStyle=u,t.fill())}function s(r,l,c,u="#fff",h=16,p="center",m="Fly"){t.font=h+"px "+m,t.fillStyle=u,t.textAlign=p,t.textBaseline="middle",t.fillText(r,l,c)}function a(r,l,c,u){t.fillStyle="#021729b8",t.beginPath(),t.roundRect(r,l,c,u,4),t.fill()}function o(r,l,c){let u=t.createRadialGradient(r,l,0,r,l,c);u.addColorStop(0,"#ffffe9"),u.addColorStop(.24,"#ffb32ead"),u.addColorStop(1,"#ff520000"),t.fillStyle=u,t.fillRect(r-c,l-c,c*2,c*2)}return(r,l,c,u,h,p,m)=>{let f=innerWidth,d=innerHeight,x=Math.min(1.7,devicePixelRatio||1);(i.width!==Math.round(f*x)||i.height!==Math.round(d*x))&&(i.width=Math.round(f*x),i.height=Math.round(d*x)),t.setTransform(x,0,0,x,0,0),t.clearRect(0,0,f,d);let g=r.a,_=r.b,E=f<650,b=f/2,y=E?14:16,{project:M,cockpit:L,external:P,haze:w,cam:N,rot:j}=u;function B(I){return{x:I.x*f,y:I.y*d,d:I.d}}let H=I=>B(M(I)),S=(I,D)=>B(L(I,D)),T=H(_.p),z=H(g.p.clone().addScaledVector(kt(g.q),Math.max(300,r.dist))),$=z.y,at=z.x,R=I=>I.d>0&&I.x>=0&&I.x<f&&I.y>=0&&I.y<d,G=Math.round(g.speed*1.944),q=Math.round(g.p.y*3.28084),st=kt(g.q),ft=(Math.atan2(st.x,-st.z)/ue+360)%360,gt=Math.atan2(K(1,0,0).applyQuaternion(g.q).y,K(0,1,0).applyQuaternion(g.q).y);w>.01&&(t.fillStyle="rgba(232,244,249,"+w*.91+")",t.fillRect(0,0,f,d));let Et=H(N.clone().addScaledVector(K(.754,.592,-.283),1e4));Et.d>0&&Math.abs(Et.x-b)<f&&(t.save(),t.globalAlpha=.22,o(Et.x,Et.y,f*.45),t.restore());for(let I of r.shots)if(I.rocket||I.tracer){let D=H(I.p),F=H(I.p.clone().addScaledVector(I.v,I.rocket?-.028:-.012));if(R(D)&&F.d>0){if(!P&&I.a===g&&D.d<28)continue;e(D.x,D.y,F.x,F.y,I.rocket?"#fff9eeaa":"#fe6604aa",I.rocket?3:2.6),e(D.x,D.y,F.x,F.y,"#fffed8",1.25),I.rocket&&o(D.x,D.y,5)}}for(let I of r.effects)if(I.kind==="flare"){let D=H(I.p);R(D)&&o(D.x,D.y,Q(3800/D.d,2,14)*lt(I.life*1.7))}if(!P){let I=function(F,Y,nt,ot){let pt=S(F,Y),mt=S(F+nt,Y),Ut=S(F,Y+nt*1.777);!R(pt)||mt.d<=0||Ut.d<=0||(t.save(),t.transform((mt.x-pt.x)/100,(mt.y-pt.y)/100,(Ut.x-pt.x)/100,(Ut.y-pt.y)/100,pt.x,pt.y),t.beginPath(),t.rect(-48,-48,96,96),t.clip(),t.shadowColor="#69ff93",t.shadowBlur=2,ot(),t.restore())},D=function(){n(0,0,41,Ct,1),n(0,0,21,Ct,.6);for(let nt=0;nt<8;nt++)t.rotate(wt/4),e(0,37,0,42,Ct,1);let F=ke(g,_.p),Y=38/Math.max(1500,r.dist);g.los&&!_.dead&&n(F.x*Y,F.z*Y,3,Ct,0),t.rotate(r.time*1.8),e(0,0,0,40,Ct,1)};if(!g.type){let F=S(.5,.419),Y=S(.428,.419),nt=S(.5,.282),ot=S(.5,.574);if(R(F)&&Y.d>0&&nt.d>0&&ot.d>0){t.save(),t.transform(F.x-Y.x,F.y-Y.y,(ot.x-nt.x)*.5,(ot.y-nt.y)*.5,F.x,F.y);let pt=t.createLinearGradient(0,-1,0,1);pt.addColorStop(0,"#1cd68e0b"),pt.addColorStop(.9,"#16e75a37"),t.fillStyle=pt,t.beginPath(),t.ellipse(0,0,.98,1.01,0,0,2*wt),t.fill(),t.restore()}}if(I(g.type?.328:.499,g.type?.81:.846,g.type?.099:.09,()=>{t.save(),t.rotate(-gt);for(let F=-5;F<=5;F++){let Y=F*13+st.y*65;e(-29,Y,29,Y,Ct,F===0?2:.65)}t.restore(),e(-16,0,-4,0,Ct),e(4,0,16,0,Ct),n(0,0,2,Ct),s(G,-27,-34,Ct,12),s(q,24,-34,Ct,12),s(Math.round(ft)+"\xB0",0,36,Ct,12)}),I(g.type?.669:.681,g.type?.81:.881,g.type?.098:.048,D),!g.type)for(let[F,Y,nt]of[[.301,.884,G*.012],[.368,.878,q*48e-5],[.371,.765,g.g*.51],[.617,.878,g.rpm*4.8]])I(F,Y,.049,()=>{let ot=nt-2.2;e(0,0,Math.sin(ot)*31,-Math.cos(ot)*31,"#f3ebc8",2)})}if(c.clean)return;t.save(),t.shadowColor="#00151eee",t.shadowBlur=3;let St=T.d<0,vt=r.dist>999?(r.dist/1e3).toFixed(1)+" KM":Math.round(r.dist)+" M";if(!_.dead&&g.los&&c.mark&&!p){let I=g.lock?g.ready>=1?Ct:Ss:"#fff";if(R(T)&&T.y>26&&T.y<d-24&&T.x>17&&T.x<f-17){let D=T.x,F=T.y,Y=Q(8.5*f/r.dist,E?9:10,43);if(g.lock)t.save(),t.translate(D,F),t.rotate(wt/4),t.lineWidth=1.5,t.strokeStyle=I,t.strokeRect(-Y*.74,-Y*.74,1.48*Y,1.48*Y),t.restore(),g.ready&&(t.strokeStyle=Ct,t.lineWidth=2,t.beginPath(),t.arc(D,F,Y+4,-wt/2,-wt/2+g.ready*wt*2),t.stroke());else for(let nt of[-1,1])e(D+nt*Y,F-5,D+nt*Y,F+5,I),e(D+nt*Y,F-5,D+nt*(Y-4),F-5,I),e(D+nt*Y,F+5,D+nt*(Y-4),F+5,I);s(vt,D,F-Y-13,I,13)}else{let D=St?-1:1,F=Math.atan2((T.y-d/2)*D,(T.x-b)*D),Y=Math.min((d*.4-18)/Math.abs(Math.sin(F)),(f*.46-18)/Math.abs(Math.cos(F))),nt=b+Math.cos(F)*Y,ot=d*.5+Math.sin(F)*Y;t.save(),t.translate(nt,ot),t.rotate(F),e(-8,-7,4,0,I,3),e(4,0,-8,7,I,3),t.restore(),s(vt,Q(nt,35,f-35),ot+16,I,14)}}if(R(z)&&!g.dead){t.save(),t.translate(at,$);let I=Q(Math.min(f,d)*.019,8,21);t.shadowColor="#143410",t.shadowBlur=1.6,n(0,0,I,Ct,1.3),n(0,0,1.6,Ct,0);for(let D=0;D<4;D++)t.rotate(wt*.5),e(I-2,0,I+6,0,Ct,1);if(!P&&Math.abs(l.yaw)<.6){let D=Math.min(d*.074,f*.054)*l.zoom;t.globalAlpha=.86,s(G,-D,0,Ct,12),s(q,D,0,Ct,12),t.rotate(-gt);for(let F of[-1,1])e(16*F,0,D*.7*F,0,Ct,.9)}if(t.restore(),g.lock&&g.los&&r.dist<1200&&c.lead&&T.d>0){let D=_.p.clone().addScaledVector(_.v.clone().sub(g.v),r.dist/990);D.y+=4.905*(r.dist/990)**2;let F=H(D);R(F)&&(e(T.x,T.y,F.x,F.y,"#92ffcf69",1),n(F.x,F.y,5,Ct,1.4))}}g.flash>0&&R(z)&&(t.save(),t.globalAlpha=.47,o(at-d*.049,$+d*.065,d*.095),t.restore());let Ht=Math.max(0,360-Math.floor(r.time)),qt=r.cfg.mode===he?"FREE":r.cfg.mode===Te?r.wins+" \u2013 "+r.losses:Math.floor(Ht/60)+":"+String(Ht%60).padStart(2,"0"),v=E?27:30;a(f-92,v-16,80,32),s(qt,f-52,v,"white",18),c.fps&&s(h+" FPS \xB7 "+u.renderer,f-90,v+28,yi,14);let W=r.cfg.rules?"GUNS":g.msl?r.armed?g.ready>=1?"READY":g.ready?"ACQ":"SEARCH":"HOLD":"EMPTY",A=E?b-152:b-200,V=m?E?68:34:d-27,rt=[G+" KT",q+" FT",Math.round(g.power*100)+"%","G "+g.rounds,...r.cfg.rules?[]:["M "+g.msl,"F "+g.flares,W]],it=E?Math.min(f-18,345):m?367:446;m&&!E&&f<1090&&(V=69),A=b-it/2,a(A,V-14,it,28);let X=r.cfg.rules?[1,1.1,1,1]:[1.07,1.26,.91,.94,.66,.66,1.08],tt=X.reduce((I,D)=>I+D);rt.forEach((I,D)=>{let F=it*X[D]/tt;s(I,A+F/2,V,I==="READY"?Ct:D>3?yi:"white",y),A+=F}),!m&&!E&&s(g.g.toFixed(1)+" G    /    "+String(Math.round(ft)%360).padStart(3,"0")+"\xB0",17,d-24,"white",16,"left"),l.zoom>1.02&&s(l.zoom.toFixed(1)+"\xD7",f-17,E?102:d-24,yi,16,"right");let dt=r.shots.find(I=>I.rocket&&I.a===_&&!I.decoy),yt=g.dead&&r.continuous?"RESPAWNING":dt?"\u26A0  MISSILE   /   FLARE":g.p.y-r.ground(g.p.x,g.p.z)<96?"PULL UP":g.speed<102?"STALL":g.reload?"RELOADING   /   "+g.reload.toFixed(1)+" S":r.time<r.until?r.message:"";if(p&&(yt="REPLAY    /    "+p),yt){let I=Math.max(98,d*.177);a(b-110,I-14,220,28),s(yt,b,I,dt?bs:Ss,16)}g.damage&&!g.dead&&s(g.engine?"ENGINE FIRE":g.wing?"WING DAMAGE":"TAIL DAMAGE",b,d*.76,bs,17),t.restore()}}var J=i=>document.getElementById(i),el=Es(J("hud")),nl=new En,Rn=new wn,il={air:0,mode:Te,entry:0,rules:0,level:1,auto:!1,open:!1,expert:!1,sound:!0,chase:!1,clean:!1,touch:"Auto",look:1,follow:10,mark:!0,lead:!0,invert:!1,returnOrbit:!0,fps:!1,motion:.65,quality:0,canopyRain:!1,profiles:{}},tn={x:0,y:0,z:0,pitch:0,yaw:0,tilt:0,fov:90,distance:36,height:7,offset:0,lens:68,roll:1},Rs={};try{Rs=JSON.parse(localStorage.topGunfight||"{}")}catch{}var Z={...il,...ps(Rs)},en=()=>{let i=k?.cfg.entry===2,t=Z.air+"_"+(innerWidth<innerHeight?"v":"h")+(i?"_high":"");return Z.profiles[t]??(Z.profiles[t]={...tn,...i?{height:42,distance:82,roll:.1,lens:76}:{}})};function Ai(){try{localStorage.topGunfight=JSON.stringify(Z)}catch{}}var ct="menu",Dn="",k,C,Ge,Cn,Ti=!1,Mi=!1,je=60,Si=1,An=0,Kt=[],He=0,Ce=1,bi=[0,0],Ei=0,wi=0,Nn="";var Pn=!1,qe={},nn={},Pe={},Re=null,In=!1,We=null,Me=()=>performance.now();function Cs(){document.fullscreenElement||document.documentElement.requestFullscreen?.().catch(()=>{})}var Ln={air:["F-14B Tomcat","F/A-18F Super Hornet"],mode:["Quick duel","Three rounds","Free flight","Continuous"],rules:["Guns + missiles","Guns only"],entry:["Coastal merge","Hotel pass","Above clouds","Pursuit"]};function Xt(){for(let[i,t]of Object.entries(Ln))J(i).querySelector("span").textContent=t[Z[i]];J("sound").textContent="Sound "+(Z.sound?"on":"off"),J("load").textContent=Ti?"READY":Pn?"Loading\u2026":"Preparing flight\u2026",Mi=Z.touch==="On"||Z.touch==="Auto"&&(matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0),J("touch").hidden=!Mi||ct!=="fly"||Z.clean,J("bar").hidden=(ct!=="fly"||Z.clean)&&ct!=="replay",J("bar").classList.toggle("replaying",ct==="replay"),J("flare").hidden=J("missile").hidden=!!Z.rules,J("menu").hidden=ct!=="menu"&&!(ct==="modal"&&Nn==="menu"),J("modal").hidden=!["modal","end"].includes(ct),J("world").hidden=J("hud").hidden=!J("menu").hidden,C&&(J("cam").textContent=C.chase?"PILOT":"CHASE"),Ai()}for(let[i,t]of Object.entries(Ln))J(i).onclick=()=>{Z[i]=(Z[i]+1)%t.length,Xt()};J("sound").onclick=()=>{Z.sound=!Z.sound,Xt()};function Ye(){qe={},nn={},Pe={},Re=null,In=!1;for(let i of["left","right"])J(i).querySelector("i").style.transform="";J("gun").classList.remove("down")}function Xe(i=!0){if(Cs(),Z.sound)try{Rn.start()}catch{}if(!Ti){Pn=!0,Xt();return}Pn=!1,i&&(bi=[0,0],Ce=1),Kt=[],wi=-1,An=0,C=new Qe,C.chase=Z.chase,k=new yn({...Z,entry:Z.mode===1?(Z.entry+Ce-1)%4:Z.entry,round:Ce},Ge.ground),k.cfg.entry===2&&(C.chase=!0),k.cfg.entry===1&&!Z.auto&&!C.chase&&(C.yaw=.41,C.pitch=.48,C.heading=Nt(C.pitch,-C.yaw,0),C.override=.35,C.zy=C.yaw,C.zp=C.pitch,C.entryLook=!0),ct="fly",Ye(),Xt(),Cn=Me(),document.activeElement?.blur(),Se()}J("fly").onclick=()=>Xe();function Fn(i){if(ct==="replay"){i==="pause"?(k=rn,C=sn,Se(),Un(!1)):i==="cam"&&(C.swap(),J("cam").textContent=C.chase?"PILOT":"CHASE");return}if(ct==="fly"){if(i==="pause"){pe("pause");return}if(i==="view"){pe("view");return}(i==="lock"||i==="center"||i==="reset"||i==="eye")&&(C.entryLook=!1),i==="lock"&&(k.toggle(),C.track=!0,C.override=0,k.a.lock||C.center()),i==="missile"&&k.launch(k.a),i==="flare"&&k.flare(k.a),i==="eye"&&(k.a.lock?C.track?C.center():(C.track=!0,C.override=0):(k.toggle(),C.track=!0)),(i==="center"||i==="reset")&&C.center(i==="reset"),i==="cam"&&(C.swap(),Z.chase=C.chase,Xt()),i==="clean"&&(Z.clean=!Z.clean,Xt())}}for(let i of["lock","cam","eye","pause","missile","flare"])J(i).onclick=()=>Fn(i);J("fs").onclick=()=>{document.fullscreenElement?document.exitFullscreen():Cs()};J("manual").onclick=()=>pe("help");J("prefs").onclick=()=>pe("prefs");function Tn(i,t,e=!1){return'<button data-do="'+t+'" class="'+(e?"hot":"")+'">'+i+"</button>"}function sl(i,t,e){let n=Z[t];return"<label>"+i+(e?'<select data-key="'+t+'">'+e.map((s,a)=>"<option "+(a===n||s===n?"selected":"")+">"+s+"</option>").join("")+"</select>":'<input type="checkbox" data-key="'+t+'" '+(n?"checked":"")+">")+"</label>"}function rl(i,t,e,n,s=1){let a=t in tn?en()[t]:Z[t];return"<label>"+i+" <output>"+a+'</output><input type="range" min="'+e+'" max="'+n+'" step="'+s+'" value="'+a+'" data-key="'+t+'"></label>'}function Ri(){if(ct==="end"){Ci();return}ct=Nn||"menu",Dn="",We=null,Ye(),Xt(),Cn=Me(),document.activeElement?.blur()}function Ci(){ct="menu",k=null,C=null,Kt=[],sn=rn=null,Z.clean=!1,Ye(),Xt()}function Un(i=!0){i&&k.outcome!=="Draw"&&bi[k.outcome==="Victory"?0:1]++,ct="end",Dn="end",Ye(),J("modal").classList.remove("view");let t=Z.mode===1;J("card").innerHTML="<h1>"+k.outcome+"</h1><p>"+(k.cause||"Time limit")+" \xB7 "+Math.floor(k.time)+" seconds \xB7 "+k.hits+" hits"+(t?"<br>Round "+Ce+" of 3 &nbsp; "+bi.join(" \u2013 "):"")+"</p>"+Tn(t&&Ce<3?"Next round":"Fly again","again",1)+(Kt.length?Tn("Replay last "+Math.min(20,Math.ceil(k.time))+" seconds","replay"):"")+Tn("Flight setup","home"),Xt(),We=null}function pe(i){ct!=="modal"&&(Nn=ct),ct="modal",Dn=i,Ye(),We=null;let t=sl,e=rl,n=Tn,s="";i==="pause"&&(s="<h1>Paused</h1><p>"+Ln.air[Z.air]+" \xB7 "+Ln.mode[Z.mode]+"</p>"+n("Resume","resume",1)+n("Adjust view","view")+n("Controls","help")+n("Settings","prefs")+n("Restart flight","restart")+(k.continuous?n("End flight","endflight"):"")+n("Flight setup","home")),i==="help"&&(s="<h1>Flight controls</h1><table><tr><th>Action</th><th>Controller</th><th>Keyboard</th></tr>"+[["Pitch / roll","Left stick","W S / A D"],["Throttle + / \u2013","RT / LT","R / F"],["Rudder","D-pad L / R","Q / E"],["Cannon","A","Space"],["Missile","B","M"],["Flares","LB","X"],["Lock target","X","T"],["Follow / hold view","RB","H"],["Camera","Y","C"],["Look","Right stick","Drag"],["Zoom","Hold R3 + \u2191 \u2193","Wheel"],["Recenter","Tap R3","V"],["Reset zoom","Double R3","Z"],["View setup","View","Tab"],["Pause","Menu","P / Esc"]].map(a=>"<tr>"+a.map(o=>"<td>"+o+"</td>").join("")+"</tr>").join("")+"</table><p>Continuous keeps you flying after a loss and brings in new opponents. The score shows kills and losses. Pause and choose End flight to see your replay. Quick duel ends after one encounter.</p><p>Pull back to climb. Bank and pull to turn. A visual lock follows the opponent with your head. Point the jet at the target until READY appears to fire a missile.</p><p>Touch: drag the left stick to fly and the right to look. Hold the right center, then slide up or down to zoom. Tap twice to reset. Slide THR for power.</p>"+n("Done","back",1)),i==="prefs"&&(s="<h1>Settings</h1>"+t("Sound","sound")+t("Touch controls","touch",["Auto","On","Off"])+t("Opponent","level",["Rookie","Veteran","Ace"])+t("Start locked","auto")+t("Missiles before merge","open")+t("Expert flight","expert")+t("Invert pitch","invert")+t("Target marker","mark")+t("Cannon lead cue","lead")+t("Show FPS","fps")+t("Rendering","quality",["Adaptive","Performance","High detail"])+t("Canopy rain (visual)","canopyRain")+e("Look sensitivity","look",.4,2.4,.1)+e("Tracking speed","follow",4,18)+e("Head motion","motion",0,1,.05)+n("Done","back",1)),i==="view"&&(s="<h1>"+(C.chase?"Chase view":"Pilot view")+"</h1>"+n(C.chase?"Switch to cockpit":"Switch to chase","swap")+(C.chase?e("Distance","distance",18,90)+e("Height","height",0,50)+e("Offset","offset",-9,9)+e("Field of view","lens",40,100)+e("Roll follow","roll",0,1,.05)+t("Return orbit","returnOrbit"):e("Field of view","fov",55,115)+e("Seat height","y",-10,11)+e("Fore / aft","z",-13,13)+e("Lean","x",-11,11)+e("Pitch","pitch",-24,24)+e("Yaw","yaw",-45,45)+e("Head tilt","tilt",-25,25))+n("Save preset","save")+n("Recall preset","recall")+n("Reset view","reset")+n("Resume","resume",1)),J("card").innerHTML=s,J("card").scrollTop=0,Xt(),J("modal").classList.toggle("view",i==="view"),k&&i==="view"&&Se()}J("card").oninput=i=>{let t=i.target,e=t.dataset.key;if(!e)return;let n=t.type==="checkbox"?t.checked:t.type==="select-one"?e==="touch"?t.value:t.selectedIndex:+t.value;if(e in tn?en()[e]=n:Z[e]=n,t.type==="range"&&(t.previousElementSibling.textContent=n),e==="sound"&&Z.sound)try{Rn.start()}catch{}k&&(k.cfg.level=Z.level,k.cfg.expert=Z.expert,Se()),Ai()};function Pi(){ct==="end"?Ci():Nn==="fly"&&Dn!=="pause"?pe("pause"):Ri()}J("card").onclick=i=>{let t=i.target.dataset.do;if(t)if(t==="back")Pi();else if(t==="resume")Ri();else if(t==="home")Ci();else if(t==="restart")Xe();else if(t==="endflight")k.outcome="Flight complete",k.cause=Z.mode===he?"Free flight":k.wins+" kills \xB7 "+k.losses+" losses",rn=k,sn=C,Un(!1);else if(t==="again")Z.mode===1&&Ce<3?(Ce++,Xe(!1)):Xe();else if(t==="swap")C.swap(),Z.chase=C.chase,pe("view");else if(["reset","save","recall"].includes(t)){let e="saved"+Z.air+C.chase+(innerWidth<innerHeight?"v":"h");t==="save"?(Z[e]={...en()},i.target.textContent="Preset saved",Ai()):(Object.assign(en(),t==="reset"?tn:Z[e]||tn),C.center(!0),pe("view"))}else t==="replay"?(ct="replay",Ei=0,He=0,Xt(),J("bar").hidden=!1,J("bar").classList.add("replaying")):pe(t)};function al(i){let t=Array.from(document.querySelectorAll((ct==="menu"?"#hangar":"#card")+" :is(button,input,select)")).filter(n=>!n.disabled);if(i==="back"){ct!=="menu"&&Pi();return}if(i==="continue"){ct==="menu"?Xe():ct==="modal"&&Ri();return}let e=t.indexOf(We);if(e===-1&&(e=ct==="menu"?t.indexOf(J("fly")):0),i==="enter"){t[e]?.click();return}if(["plus","minus"].includes(i)&&["range","select-one"].includes(t[e]?.type)){let n=t[e];n.type==="range"?i==="plus"?n.stepUp():n.stepDown():n.selectedIndex=Q(n.selectedIndex+(i==="plus"?1:-1),0,n.length-1),n.dispatchEvent(new Event("input",{bubbles:!0}));return}["prev","next","minus","plus"].includes(i)&&(We=t[(e+(["next","plus"].includes(i)?1:-1)+t.length)%t.length],We.focus())}var ws={KeyC:"cam",KeyT:"lock",KeyH:"eye",KeyM:"missile",KeyX:"flare",KeyV:"center",KeyZ:"reset",KeyP:"pause",Escape:"pause",Tab:"view",KeyU:"clean"};addEventListener("keydown",i=>{if(ct==="menu"||ct==="modal"||ct==="end"){i.code==="Escape"&&ct!=="menu"&&Pi();return}i.preventDefault(),qe[i.code]=!0,!i.repeat&&ws[i.code]&&Fn(ws[i.code])});addEventListener("keyup",i=>qe[i.code]=!1);function On(i,t,e,n){let s=null;i.onpointerdown=a=>{s===null&&(s=a.pointerId,i.setPointerCapture(s),t(a))},i.onpointermove=a=>{a.pointerId===s&&e(a)},i.onlostpointercapture=i.onpointercancel=i.onpointerup=a=>{s===a.pointerId&&(s=null,n(a))}}for(let i of["left","right"]){let o=function(r){let l=2*(r.clientX-s.left)/s.width-1,c=2*(r.clientY-s.top)/s.height-1,u=Math.max(1,Math.hypot(l,c));l/=u,c/=u,!n&&(Math.abs(l)+Math.abs(c)>.14||Me()-e>250)&&(n=Me()-e>250?"zoom":"look"),i==="left"?nn={x:l,y:c}:Pe=n==="zoom"?{z:-c}:n?{x:l,y:c}:{},t.querySelector("i").style.transform="translate("+l*87+"%,"+c*87+"%)"},t=J(i),e,n,s,a=-1e4;On(t,r=>{s=t.getBoundingClientRect(),e=Me(),n=null,o(r)},o,()=>{t.querySelector("i").style.transform="",i==="left"?nn={}:(!n&&Me()-e<250&&(Fn(Me()-a<380?"reset":"center"),a=Me()),Pe={},t.querySelector("span").textContent="LOOK")}),i==="right"&&setInterval(()=>{Pe.z!=null&&(t.querySelector("span").textContent="ZOOM")},100)}On(J("gun"),()=>{In=!0,J("gun").classList.add("down")},()=>{},()=>{In=!1,J("gun").classList.remove("down")});function As(i){let t=J("power").getBoundingClientRect();k.a.power=lt(1-(i.clientY-t.top)/t.height)*1.15}On(J("power"),As,As,()=>{});On(J("world"),i=>Re=[i.clientX,i.clientY],i=>{if(!Re||!C||ct!=="fly")return;C.entryLook=!1;let t=(i.clientX-Re[0])*.004*Z.look/C.zoom,e=(i.clientY-Re[1])*.004*Z.look/C.zoom;C.chase?(C.orbitX+=t,C.orbitY=Q(C.orbitY+e,-1.4,1.4)):(C.override||(C.zy=C.yaw,C.zp=C.pitch),C.zy+=t,C.zp=Q(C.zp-e,-1.55,1.55)),C.override=1,Re=[i.clientX,i.clientY]},()=>Re=null);addEventListener("wheel",i=>{C&&ct==="fly"&&(C.desired=Q(C.desired*Math.exp(-i.deltaY*.0019),1,4))},{passive:!0});function Ps(){Ye(),ct==="fly"&&pe("pause")}addEventListener("blur",Ps);document.addEventListener("visibilitychange",()=>{document.hidden&&Ps()});addEventListener("resize",()=>{Xt(),k&&Se()});function Se(){if(!Ge||!k)return;let i=Z.quality===1?.59:Z.quality===2?1.27:Si;!Ge.gpu&&!Z.quality&&(i=Math.min(i,Math.sqrt(525e3/(innerWidth*innerHeight))));let t=Ge.render(k,C,{...Z,...en()},innerWidth,innerHeight,i);el(k,C,Z,t,Math.round(je),ct==="replay"?Math.max(1,Math.round(Kt.at(-1)[0].time-k.time))+" S":null,Mi),J("lock").classList.toggle("on",k.a.lock),J("lock").textContent=k.a.lock?"UNLOCK":"LOCK",J("eye").classList.toggle("on",k.a.lock&&C.track),J("missile").classList.toggle("ready",k.a.ready>=1),J("power").querySelector("i").style.height=100*k.a.power/1.15+"%"}function Ts(i){return{...i,p:i.p.clone(),q:i.q.clone(),v:i.v.clone()}}function ol(){if(k.time-wi<1/24-1e-6)return;wi=k.time;let i=Ts(k.a),t=Ts(k.b),e=k.shots.filter(s=>s.rocket||s.tracer).map(s=>({rocket:s.rocket,tracer:s.tracer,p:s.p.clone(),v:s.v.clone(),a:s.a===k.a?i:t,decoy:!!s.decoy})),n=k.effects.map(({kind:s,life:a,max:o,size:r,p:l})=>({kind:s,life:a,max:o,size:r,p:l.clone()}));for(Kt.push([{...k,a:i,b:t,shots:e,effects:n},{...C,heading:C.heading.clone()}]);Kt.length>480||Kt[0][0].time<k.time-20;)Kt.shift()}var sn,rn,ll=0,Qt=i=>qe[i]?1:0;function Is(i){requestAnimationFrame(Is);let t=(i-Cn)*.001||.016,e=Q(t,0,.17);Cn=i;let n;try{n=Array.from(navigator.getGamepads?.()||[]).find(Boolean)}catch{}let s=ct==="fly"||ct==="replay",a=nl.poll(n,i,!s);ct==="menu"&&(J("padState").textContent=n?"CONTROLLER CONNECTED":"SOLO");for(let o of a.events)s?Fn(o):al(o);if(ct==="fly"){let o={roll:Q((nn.x||0)+(a.roll||0)+Qt("KeyD")-Qt("KeyA")+Qt("ArrowRight")-Qt("ArrowLeft")),pitch:Q((nn.y||0)+(a.pitch||0)+Qt("KeyS")-Qt("KeyW")+Qt("ArrowDown")-Qt("ArrowUp"))*(Z.invert?-1:1),yaw:Q((a.yaw||0)+Qt("KeyE")-Qt("KeyQ")),throttle:(a.throttle||0)+Qt("KeyR")-Qt("KeyF"),fire:In||s&&a.fire||qe.Space,lookX:(a.lookX||0)+(Pe.x||0),lookY:(a.lookY||0)+(Pe.y||0),zoom:(a.zoom||0)+(Pe.z||0)};qe.ShiftLeft&&(k.a.power=1.15);let r=k.life;for(An+=e;An>=1/120;)k.step(1/120,o),An-=1/120;if(k.life!==r&&(C.center(!0),C.yaw=C.pitch=0,C.track=!0,C.entryLook=!1,C.wasLocked=!1),C.entryLook){if(k.a.lock||C.chase||o.lookX||o.lookY||o.zoom||o.roll||o.pitch||o.fire)C.entryLook=!1,!k.a.lock&&!o.lookX&&!o.lookY&&C.center();else if(k.time>.37){let l=lt(1-(k.time-.37)/1.16);l=l*l*(3-2*l),C.zy=.41*l,C.zp=.48*l,l||(C.entryLook=!1)}}C.step(k,o,Z,e);for(let[l,c]of k.events)Z.sound&&Rn.event(l,c);k.events.length=0,ol(),Se(),je=je*.94+.06/Math.max(.004,t),++ll%16===0&&(Si=Q(Si+(je<44?-.085:je>56?.04:0),Ge.gpu?.68:.49,Math.min(1.36,devicePixelRatio))),k.outcome&&(rn=k,sn=C,Un())}else if(ct==="replay"){for(Ei+=e;He<Kt.length&&Kt[He][0].time-Kt[0][0].time<Ei-.03;)He++;if(He>=Kt.length)k=rn,C=sn,Se(),Un(!1);else{let o=Kt[He];k=o[0];let r=C.chase;C=Object.assign(new Qe,o[1]),C.chase=r,Se()}}Rn.run(k,C?.chase,ct==="fly"&&Z.sound)}Xt();requestAnimationFrame(Is);Ms(J("world")).then(i=>{Ge=i,Ti=!0,Xt(),Pn&&Xe()}).catch(i=>{throw J("load").textContent="Flight unavailable \xB7 reload",i});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
