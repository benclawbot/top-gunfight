(()=>{var ti=0,ei=1,ni=2,ii=3,si=4,ri=5,ai=6,oi=7;var Ci=300;var li=1e3,Oe=1001,ci=1002;var Ji=1006;var Ki=1008;var $i=1009;var Qi=1023;var Ge=2300,vn=2301,un=2302,hi=2400,ui=2401,fi=2402;var Pi="",jt="srgb",Dn="srgb-linear",ji="display-p3",Ii="display-p3-linear",yn="linear",di="srgb",pi="rec709",mi="p3";var Be=2e3,gi=2001,We=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,t);t.target=null}}},_t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _o=Math.PI/180,xo=180/Math.PI;function Nn(){let a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_t[a&255]+_t[a>>8&255]+_t[a>>16&255]+_t[a>>24&255]+"-"+_t[t&255]+_t[t>>8&255]+"-"+_t[t>>16&15|64]+_t[t>>24&255]+"-"+_t[e&63|128]+_t[e>>8&255]+"-"+_t[e>>16&255]+_t[e>>24&255]+_t[n&255]+_t[n>>8&255]+_t[n>>16&255]+_t[n>>24&255]).toLowerCase()}function Et(a,t,e){return Math.max(t,Math.min(e,a))}function ts(a,t){return(a%t+t)%t}function fn(a,t,e){return(1-e)*a+e*t}var Wt=class a{constructor(t=0,e=0){a.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Et(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,s=this.y-t.y;return this.x=r*n-s*i+t.x,this.y=r*i+s*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Y=class a{constructor(t,e,n,i,r,s,o,l,h){a.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,s,o,l,h)}set(t,e,n,i,r,s,o,l,h){let c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=s,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,s=n[0],o=n[3],l=n[6],h=n[1],c=n[4],u=n[7],p=n[2],f=n[5],d=n[8],m=i[0],_=i[3],g=i[6],x=i[1],y=i[4],M=i[7],S=i[2],w=i[5],v=i[8];return r[0]=s*m+o*x+l*S,r[3]=s*_+o*y+l*w,r[6]=s*g+o*M+l*v,r[1]=h*m+c*x+u*S,r[4]=h*_+c*y+u*w,r[7]=h*g+c*M+u*v,r[2]=p*m+f*x+d*S,r[5]=p*_+f*y+d*w,r[8]=p*g+f*M+d*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*s*c-e*o*h-n*r*c+n*o*l+i*r*h-i*s*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*s-o*h,p=o*l-c*r,f=h*r-s*l,d=e*u+n*p+i*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/d;return t[0]=u*m,t[1]=(i*h-c*n)*m,t[2]=(o*n-i*s)*m,t[3]=p*m,t[4]=(c*e-i*l)*m,t[5]=(i*r-o*e)*m,t[6]=f*m,t[7]=(n*l-h*e)*m,t[8]=(s*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,s,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*s+h*o)+s+t,-i*h,i*l,-i*(-h*s+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(dn.makeScale(t,e)),this}rotate(t){return this.premultiply(dn.makeRotation(-t)),this}translate(t,e){return this.premultiply(dn.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},dn=new Y;function _i(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}var xi=new Y().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),vi=new Y().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Te={[Dn]:{transfer:yn,primaries:pi,luminanceCoefficients:[.2126,.7152,.0722],toReference:a=>a,fromReference:a=>a},[jt]:{transfer:di,primaries:pi,luminanceCoefficients:[.2126,.7152,.0722],toReference:a=>a.convertSRGBToLinear(),fromReference:a=>a.convertLinearToSRGB()},[Ii]:{transfer:yn,primaries:mi,luminanceCoefficients:[.2289,.6917,.0793],toReference:a=>a.applyMatrix3(vi),fromReference:a=>a.applyMatrix3(xi)},[ji]:{transfer:di,primaries:mi,luminanceCoefficients:[.2289,.6917,.0793],toReference:a=>a.convertSRGBToLinear().applyMatrix3(vi),fromReference:a=>a.applyMatrix3(xi).convertLinearToSRGB()}},es=new Set([Dn,Ii]),Bt={enabled:!0,_workingColorSpace:Dn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(a){if(!es.has(a))throw new Error(`Unsupported working color space, "${a}".`);this._workingColorSpace=a},convert:function(a,t,e){if(this.enabled===!1||t===e||!t||!e)return a;let n=Te[t].toReference,i=Te[e].fromReference;return i(n(a))},fromWorkingColorSpace:function(a,t){return this.convert(a,this._workingColorSpace,t)},toWorkingColorSpace:function(a,t){return this.convert(a,t,this._workingColorSpace)},getPrimaries:function(a){return Te[a].primaries},getTransfer:function(a){return a===Pi?yn:Te[a].transfer},getLuminanceCoefficients:function(a,t=this._workingColorSpace){return a.fromArray(Te[t].luminanceCoefficients)}};function me(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function pn(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}var he,Mn=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{he===void 0&&(he=_i("canvas")),he.width=t.width,he.height=t.height;let n=he.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=he}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_i("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let s=0;s<r.length;s++)r[s]=me(r[s]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(me(e[n]/255)*255):e[n]=me(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ns=0,Sn=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ns++}),this.uuid=Nn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let s=0,o=i.length;s<o;s++)i[s].isDataTexture?r.push(mn(i[s].image)):r.push(mn(i[s]))}else r=mn(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function mn(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Mn.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var is=0,Ce=class a extends We{constructor(t=a.DEFAULT_IMAGE,e=a.DEFAULT_MAPPING,n=Oe,i=Oe,r=Ji,s=Ki,o=Qi,l=$i,h=a.DEFAULT_ANISOTROPY,c=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:is++}),this.uuid=Nn(),this.name="",this.source=new Sn(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Y,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ci)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case li:t.x=t.x-Math.floor(t.x);break;case Oe:t.x=t.x<0?0:1;break;case ci:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case li:t.y=t.y-Math.floor(t.y);break;case Oe:t.y=t.y<0?0:1;break;case ci:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ce.DEFAULT_IMAGE=null;Ce.DEFAULT_MAPPING=Ci;Ce.DEFAULT_ANISOTROPY=1;var yt=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,s,o){let l=n[i+0],h=n[i+1],c=n[i+2],u=n[i+3],p=r[s+0],f=r[s+1],d=r[s+2],m=r[s+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(o===1){t[e+0]=p,t[e+1]=f,t[e+2]=d,t[e+3]=m;return}if(u!==m||l!==p||h!==f||c!==d){let _=1-o,g=l*p+h*f+c*d+u*m,x=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let S=Math.sqrt(y),w=Math.atan2(S,g*x);_=Math.sin(_*w)/S,o=Math.sin(o*w)/S}let M=o*x;if(l=l*_+p*M,h=h*_+f*M,c=c*_+d*M,u=u*_+m*M,_===1-o){let S=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=S,h*=S,c*=S,u*=S}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,s){let o=n[i],l=n[i+1],h=n[i+2],c=n[i+3],u=r[s],p=r[s+1],f=r[s+2],d=r[s+3];return t[e]=o*d+c*u+l*f-h*p,t[e+1]=l*d+c*p+h*u-o*f,t[e+2]=h*d+c*f+o*p-l*u,t[e+3]=c*d-o*u-l*p-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,s=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(i/2),u=o(r/2),p=l(n/2),f=l(i/2),d=l(r/2);switch(s){case"XYZ":this._x=p*c*u+h*f*d,this._y=h*f*u-p*c*d,this._z=h*c*d+p*f*u,this._w=h*c*u-p*f*d;break;case"YXZ":this._x=p*c*u+h*f*d,this._y=h*f*u-p*c*d,this._z=h*c*d-p*f*u,this._w=h*c*u+p*f*d;break;case"ZXY":this._x=p*c*u-h*f*d,this._y=h*f*u+p*c*d,this._z=h*c*d+p*f*u,this._w=h*c*u-p*f*d;break;case"ZYX":this._x=p*c*u-h*f*d,this._y=h*f*u+p*c*d,this._z=h*c*d-p*f*u,this._w=h*c*u+p*f*d;break;case"YZX":this._x=p*c*u+h*f*d,this._y=h*f*u+p*c*d,this._z=h*c*d-p*f*u,this._w=h*c*u-p*f*d;break;case"XZY":this._x=p*c*u-h*f*d,this._y=h*f*u-p*c*d,this._z=h*c*d+p*f*u,this._w=h*c*u+p*f*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],l=e[9],h=e[2],c=e[6],u=e[10],p=n+o+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(s-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(c-l)/f,this._x=.25*f,this._y=(i+s)/f,this._z=(r+h)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-h)/f,this._x=(i+s)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(s-i)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Et(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,s=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+s*o+i*h-r*l,this._y=i*c+s*l+r*o-n*h,this._z=r*c+s*h+n*l-i*o,this._w=s*c-n*o-i*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,s=this._w,o=s*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=s,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*s+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,o),u=Math.sin((1-e)*c)/h,p=Math.sin(e*c)/h;return this._w=s*u+this._w*p,this._x=n*u+this._x*p,this._y=i*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class a{constructor(t=0,e=0,n=0){a.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yi.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yi.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,s=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*s,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*s,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*s,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,s=t.y,o=t.z,l=t.w,h=2*(s*i-o*n),c=2*(o*e-r*i),u=2*(r*n-s*e);return this.x=e+l*h+s*u-o*c,this.y=n+l*c+o*h-r*u,this.z=i+l*u+r*c-s*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,s=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*s-n*l,this.z=n*o-i*s,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return gn.copy(this).projectOnVector(t),this.sub(gn)}reflect(t){return this.sub(gn.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Et(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gn=new j,yi=new yt;var Nt=class a{constructor(t,e,n,i,r,s,o,l,h,c,u,p,f,d,m,_){a.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,s,o,l,h,c,u,p,f,d,m,_)}set(t,e,n,i,r,s,o,l,h,c,u,p,f,d,m,_){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=s,g[9]=o,g[13]=l,g[2]=h,g[6]=c,g[10]=u,g[14]=p,g[3]=f,g[7]=d,g[11]=m,g[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new a().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ue.setFromMatrixColumn(t,0).length(),r=1/ue.setFromMatrixColumn(t,1).length(),s=1/ue.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*s,e[9]=n[9]*s,e[10]=n[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(i),h=Math.sin(i),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=s*c,f=s*u,d=o*c,m=o*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=f+d*h,e[5]=p-m*h,e[9]=-o*l,e[2]=m-p*h,e[6]=d+f*h,e[10]=s*l}else if(t.order==="YXZ"){let p=l*c,f=l*u,d=h*c,m=h*u;e[0]=p+m*o,e[4]=d*o-f,e[8]=s*h,e[1]=s*u,e[5]=s*c,e[9]=-o,e[2]=f*o-d,e[6]=m+p*o,e[10]=s*l}else if(t.order==="ZXY"){let p=l*c,f=l*u,d=h*c,m=h*u;e[0]=p-m*o,e[4]=-s*u,e[8]=d+f*o,e[1]=f+d*o,e[5]=s*c,e[9]=m-p*o,e[2]=-s*h,e[6]=o,e[10]=s*l}else if(t.order==="ZYX"){let p=s*c,f=s*u,d=o*c,m=o*u;e[0]=l*c,e[4]=d*h-f,e[8]=p*h+m,e[1]=l*u,e[5]=m*h+p,e[9]=f*h-d,e[2]=-h,e[6]=o*l,e[10]=s*l}else if(t.order==="YZX"){let p=s*l,f=s*h,d=o*l,m=o*h;e[0]=l*c,e[4]=m-p*u,e[8]=d*u+f,e[1]=u,e[5]=s*c,e[9]=-o*c,e[2]=-h*c,e[6]=f*u+d,e[10]=p-m*u}else if(t.order==="XZY"){let p=s*l,f=s*h,d=o*l,m=o*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=p*u+m,e[5]=s*c,e[9]=f*u-d,e[2]=d*u-f,e[6]=o*c,e[10]=m*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ss,t,rs)}lookAt(t,e,n){let i=this.elements;return Pt.subVectors(t,e),Pt.lengthSq()===0&&(Pt.z=1),Pt.normalize(),$t.crossVectors(n,Pt),$t.lengthSq()===0&&(Math.abs(n.z)===1?Pt.x+=1e-4:Pt.z+=1e-4,Pt.normalize(),$t.crossVectors(n,Pt)),$t.normalize(),ze.crossVectors(Pt,$t),i[0]=$t.x,i[4]=ze.x,i[8]=Pt.x,i[1]=$t.y,i[5]=ze.y,i[9]=Pt.y,i[2]=$t.z,i[6]=ze.z,i[10]=Pt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,s=n[0],o=n[4],l=n[8],h=n[12],c=n[1],u=n[5],p=n[9],f=n[13],d=n[2],m=n[6],_=n[10],g=n[14],x=n[3],y=n[7],M=n[11],S=n[15],w=i[0],v=i[4],E=i[8],U=i[12],k=i[1],I=i[5],A=i[9],V=i[13],$=i[2],tt=i[6],rt=i[10],K=i[14],Lt=i[3],nt=i[7],Ut=i[11],Dt=i[15];return r[0]=s*w+o*k+l*$+h*Lt,r[4]=s*v+o*I+l*tt+h*nt,r[8]=s*E+o*A+l*rt+h*Ut,r[12]=s*U+o*V+l*K+h*Dt,r[1]=c*w+u*k+p*$+f*Lt,r[5]=c*v+u*I+p*tt+f*nt,r[9]=c*E+u*A+p*rt+f*Ut,r[13]=c*U+u*V+p*K+f*Dt,r[2]=d*w+m*k+_*$+g*Lt,r[6]=d*v+m*I+_*tt+g*nt,r[10]=d*E+m*A+_*rt+g*Ut,r[14]=d*U+m*V+_*K+g*Dt,r[3]=x*w+y*k+M*$+S*Lt,r[7]=x*v+y*I+M*tt+S*nt,r[11]=x*E+y*A+M*rt+S*Ut,r[15]=x*U+y*V+M*K+S*Dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],s=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],p=t[10],f=t[14],d=t[3],m=t[7],_=t[11],g=t[15];return d*(+r*l*u-i*h*u-r*o*p+n*h*p+i*o*f-n*l*f)+m*(+e*l*f-e*h*p+r*s*p-i*s*f+i*h*c-r*l*c)+_*(+e*h*u-e*o*f-r*s*u+n*s*f+r*o*c-n*h*c)+g*(-i*o*c-e*l*u+e*o*p+i*s*u-n*s*p+n*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],p=t[10],f=t[11],d=t[12],m=t[13],_=t[14],g=t[15],x=u*_*h-m*p*h+m*l*f-o*_*f-u*l*g+o*p*g,y=d*p*h-c*_*h-d*l*f+s*_*f+c*l*g-s*p*g,M=c*m*h-d*u*h+d*o*f-s*m*f-c*o*g+s*u*g,S=d*u*l-c*m*l-d*o*p+s*m*p+c*o*_-s*u*_,w=e*x+n*y+i*M+r*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/w;return t[0]=x*v,t[1]=(m*p*r-u*_*r-m*i*f+n*_*f+u*i*g-n*p*g)*v,t[2]=(o*_*r-m*l*r+m*i*h-n*_*h-o*i*g+n*l*g)*v,t[3]=(u*l*r-o*p*r-u*i*h+n*p*h+o*i*f-n*l*f)*v,t[4]=y*v,t[5]=(c*_*r-d*p*r+d*i*f-e*_*f-c*i*g+e*p*g)*v,t[6]=(d*l*r-s*_*r-d*i*h+e*_*h+s*i*g-e*l*g)*v,t[7]=(s*p*r-c*l*r+c*i*h-e*p*h-s*i*f+e*l*f)*v,t[8]=M*v,t[9]=(d*u*r-c*m*r-d*n*f+e*m*f+c*n*g-e*u*g)*v,t[10]=(s*m*r-d*o*r+d*n*h-e*m*h-s*n*g+e*o*g)*v,t[11]=(c*o*r-s*u*r-c*n*h+e*u*h+s*n*f-e*o*f)*v,t[12]=S*v,t[13]=(c*m*i-d*u*i+d*n*p-e*m*p-c*n*_+e*u*_)*v,t[14]=(d*o*i-s*m*i-d*n*l+e*m*l+s*n*_-e*o*_)*v,t[15]=(s*u*i-c*o*i+c*n*l-e*u*l-s*n*p+e*o*p)*v,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,s=t.x,o=t.y,l=t.z,h=r*s,c=r*o;return this.set(h*s+n,h*o-i*l,h*l+i*o,0,h*o+i*l,c*o+n,c*l-i*s,0,h*l-i*o,c*l+i*s,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,s){return this.set(1,n,r,0,t,1,s,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,s=e._y,o=e._z,l=e._w,h=r+r,c=s+s,u=o+o,p=r*h,f=r*c,d=r*u,m=s*c,_=s*u,g=o*u,x=l*h,y=l*c,M=l*u,S=n.x,w=n.y,v=n.z;return i[0]=(1-(m+g))*S,i[1]=(f+M)*S,i[2]=(d-y)*S,i[3]=0,i[4]=(f-M)*w,i[5]=(1-(p+g))*w,i[6]=(_+x)*w,i[7]=0,i[8]=(d+y)*v,i[9]=(_-x)*v,i[10]=(1-(p+m))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=ue.set(i[0],i[1],i[2]).length(),s=ue.set(i[4],i[5],i[6]).length(),o=ue.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],zt.copy(this);let h=1/r,c=1/s,u=1/o;return zt.elements[0]*=h,zt.elements[1]*=h,zt.elements[2]*=h,zt.elements[4]*=c,zt.elements[5]*=c,zt.elements[6]*=c,zt.elements[8]*=u,zt.elements[9]*=u,zt.elements[10]*=u,e.setFromRotationMatrix(zt),n.x=r,n.y=s,n.z=o,this}makePerspective(t,e,n,i,r,s,o=Be){let l=this.elements,h=2*r/(e-t),c=2*r/(n-i),u=(e+t)/(e-t),p=(n+i)/(n-i),f,d;if(o===Be)f=-(s+r)/(s-r),d=-2*s*r/(s-r);else if(o===gi)f=-s/(s-r),d=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=d,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,s,o=Be){let l=this.elements,h=1/(e-t),c=1/(n-i),u=1/(s-r),p=(e+t)*h,f=(n+i)*c,d,m;if(o===Be)d=(s+r)*u,m=-2*u;else if(o===gi)d=r*u,m=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=m,l[14]=-d,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ue=new j,zt=new Nt,ss=new j(0,0,0),rs=new j(1,1,1),$t=new j,ze=new j,Pt=new j,Mi=new Nt,Si=new yt,ge=class a{constructor(t=0,e=0,n=0,i=a.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],s=i[4],o=i[8],l=i[1],h=i[5],c=i[9],u=i[2],p=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Et(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(Et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Et(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Mi.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mi,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Si.setFromEuler(this),this.setFromQuaternion(Si,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ge.DEFAULT_ORDER="XYZ";var bn=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},as=0,bi=new j,fe=new yt,Xt=new Nt,ke=new j,Re=new j,os=new j,ls=new yt,wi=new j(1,0,0),Ei=new j(0,1,0),Ai=new j(0,0,1),Ti={type:"added"},cs={type:"removed"},de={type:"childadded",child:null},_n={type:"childremoved",child:null},Pe=class a extends We{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:as++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a.DEFAULT_UP.clone();let t=new j,e=new ge,n=new yt,i=new j(1,1,1);function r(){n.setFromEuler(e,!1)}function s(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Nt},normalMatrix:{value:new Y}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=a.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=a.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fe.setFromAxisAngle(t,e),this.quaternion.multiply(fe),this}rotateOnWorldAxis(t,e){return fe.setFromAxisAngle(t,e),this.quaternion.premultiply(fe),this}rotateX(t){return this.rotateOnAxis(wi,t)}rotateY(t){return this.rotateOnAxis(Ei,t)}rotateZ(t){return this.rotateOnAxis(Ai,t)}translateOnAxis(t,e){return bi.copy(t).applyQuaternion(this.quaternion),this.position.add(bi.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wi,t)}translateY(t){return this.translateOnAxis(Ei,t)}translateZ(t){return this.translateOnAxis(Ai,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xt.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ke.copy(t):ke.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Re.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xt.lookAt(Re,ke,this.up):Xt.lookAt(ke,Re,this.up),this.quaternion.setFromRotationMatrix(Xt),i&&(Xt.extractRotation(i.matrixWorld),fe.setFromRotationMatrix(Xt),this.quaternion.premultiply(fe.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ti),de.child=t,this.dispatchEvent(de),de.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cs),_n.child=t,this.dispatchEvent(_n),_n.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xt.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xt.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xt),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ti),de.child=t,this.dispatchEvent(de),de.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Re,t,os),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Re,ls,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),c=s(t.images),u=s(t.shapes),p=s(t.skeletons),f=s(t.animations),d=s(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=i,n;function s(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Pe.DEFAULT_UP=new j(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Li={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qt={h:0,s:0,l:0},Ve={h:0,s:0,l:0};function xn(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}var dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=jt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Bt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Bt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Bt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Bt.workingColorSpace){if(t=ts(t,1),e=Et(e,0,1),n=Et(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,s=2*n-r;this.r=xn(s,r,t+1/3),this.g=xn(s,r,t),this.b=xn(s,r,t-1/3)}return Bt.toWorkingColorSpace(this,i),this}setStyle(t,e=jt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,s=i[1],o=i[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(s===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=jt){let n=Li[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=me(t.r),this.g=me(t.g),this.b=me(t.b),this}copyLinearToSRGB(t){return this.r=pn(t.r),this.g=pn(t.g),this.b=pn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=jt){return Bt.fromWorkingColorSpace(xt.copy(this),t),Math.round(Et(xt.r*255,0,255))*65536+Math.round(Et(xt.g*255,0,255))*256+Math.round(Et(xt.b*255,0,255))}getHexString(t=jt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Bt.workingColorSpace){Bt.fromWorkingColorSpace(xt.copy(this),e);let n=xt.r,i=xt.g,r=xt.b,s=Math.max(n,i,r),o=Math.min(n,i,r),l,h,c=(o+s)/2;if(o===s)l=0,h=0;else{let u=s-o;switch(h=c<=.5?u/(s+o):u/(2-s-o),s){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Bt.workingColorSpace){return Bt.fromWorkingColorSpace(xt.copy(this),e),t.r=xt.r,t.g=xt.g,t.b=xt.b,t}getStyle(t=jt){Bt.fromWorkingColorSpace(xt.copy(this),t);let e=xt.r,n=xt.g,i=xt.b;return t!==jt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Qt),this.setHSL(Qt.h+t,Qt.s+e,Qt.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qt),t.getHSL(Ve);let n=fn(Qt.h,Ve.h,e),i=fn(Qt.s,Ve.s,e),r=fn(Qt.l,Ve.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xt=new dt;dt.NAMES=Li;function hs(a){let t={};for(let e in a){t[e]={};for(let n in a[e]){let i=a[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function wt(a){let t={};for(let e=0;e<a.length;e++){let n=hs(a[e]);for(let i in n)t[i]=n[i]}return t}var us=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fs=`#ifdef USE_ALPHAHASH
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
#endif`,ds=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ps=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ms=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gs=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_s=`#ifdef USE_AOMAP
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
#endif`,xs=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vs=`#ifdef USE_BATCHING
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
#endif`,ys=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ms=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ss=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bs=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ws=`#ifdef USE_IRIDESCENCE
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
#endif`,Es=`#ifdef USE_BUMPMAP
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
#endif`,As=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ts=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cs=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ps=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Is=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ls=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Us=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ds=`#define PI 3.141592653589793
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
} // validated`,Ns=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fs=`vec3 transformedNormal = objectNormal;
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
#endif`,Os=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bs=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zs=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ks=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vs="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hs=`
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
}`,Gs=`#ifdef USE_ENVMAP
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
#endif`,Ws=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xs=`#ifdef USE_ENVMAP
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
#endif`,qs=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ys=`#ifdef USE_ENVMAP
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
#endif`,Zs=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Js=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ks=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$s=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qs=`#ifdef USE_GRADIENTMAP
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
}`,js=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tr=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,er=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nr=`uniform bool receiveShadow;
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
#endif`,ir=`#ifdef USE_ENVMAP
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
#endif`,sr=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ar=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,or=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lr=`PhysicalMaterial material;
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
#endif`,cr=`struct PhysicalMaterial {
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
}`,hr=`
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
#endif`,ur=`#if defined( RE_IndirectDiffuse )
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
#endif`,fr=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dr=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pr=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mr=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gr=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_r=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xr=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vr=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yr=`#if defined( USE_POINTS_UV )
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
#endif`,Mr=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sr=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,br=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wr=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Er=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ar=`#ifdef USE_MORPHTARGETS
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
#endif`,Tr=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rr=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cr=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pr=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ir=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lr=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ur=`#ifdef USE_NORMALMAP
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
#endif`,Dr=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nr=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fr=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Or=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Br=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zr=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kr=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vr=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hr=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gr=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wr=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xr=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qr=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yr=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zr=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jr=`float getShadowMask() {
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
}`,Kr=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$r=`#ifdef USE_SKINNING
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
#endif`,Qr=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jr=`#ifdef USE_SKINNING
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
#endif`,ta=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ea=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,na=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ia=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sa=`#ifdef USE_TRANSMISSION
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
#endif`,ra=`#ifdef USE_TRANSMISSION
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
#endif`,aa=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oa=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,la=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ca=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ha=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ua=`uniform sampler2D t2D;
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
}`,fa=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,da=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pa=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ma=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ga=`#include <common>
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
}`,_a=`#if DEPTH_PACKING == 3200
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
}`,xa=`#define DISTANCE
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
}`,va=`#define DISTANCE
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
}`,ya=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ma=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sa=`uniform float scale;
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
}`,ba=`uniform vec3 diffuse;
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
}`,wa=`#include <common>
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
}`,Ea=`uniform vec3 diffuse;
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
}`,Aa=`#define LAMBERT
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
}`,Ta=`#define LAMBERT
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
}`,Ra=`#define MATCAP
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
}`,Ca=`#define MATCAP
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
}`,Pa=`#define NORMAL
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
}`,Ia=`#define NORMAL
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
}`,La=`#define PHONG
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
}`,Ua=`#define PHONG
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
}`,Da=`#define STANDARD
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
}`,Na=`#define STANDARD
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
}`,Fa=`#define TOON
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
}`,Oa=`#define TOON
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
}`,Ba=`uniform float size;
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
}`,za=`uniform vec3 diffuse;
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
}`,ka=`#include <common>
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
}`,Va=`uniform vec3 color;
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
}`,Ha=`uniform float rotation;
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
}`,Ga=`uniform vec3 diffuse;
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
}`,J={alphahash_fragment:us,alphahash_pars_fragment:fs,alphamap_fragment:ds,alphamap_pars_fragment:ps,alphatest_fragment:ms,alphatest_pars_fragment:gs,aomap_fragment:_s,aomap_pars_fragment:xs,batching_pars_vertex:vs,batching_vertex:ys,begin_vertex:Ms,beginnormal_vertex:Ss,bsdfs:bs,iridescence_fragment:ws,bumpmap_pars_fragment:Es,clipping_planes_fragment:As,clipping_planes_pars_fragment:Ts,clipping_planes_pars_vertex:Rs,clipping_planes_vertex:Cs,color_fragment:Ps,color_pars_fragment:Is,color_pars_vertex:Ls,color_vertex:Us,common:Ds,cube_uv_reflection_fragment:Ns,defaultnormal_vertex:Fs,displacementmap_pars_vertex:Os,displacementmap_vertex:Bs,emissivemap_fragment:zs,emissivemap_pars_fragment:ks,colorspace_fragment:Vs,colorspace_pars_fragment:Hs,envmap_fragment:Gs,envmap_common_pars_fragment:Ws,envmap_pars_fragment:Xs,envmap_pars_vertex:qs,envmap_physical_pars_fragment:ir,envmap_vertex:Ys,fog_vertex:Zs,fog_pars_vertex:Js,fog_fragment:Ks,fog_pars_fragment:$s,gradientmap_pars_fragment:Qs,lightmap_pars_fragment:js,lights_lambert_fragment:tr,lights_lambert_pars_fragment:er,lights_pars_begin:nr,lights_toon_fragment:sr,lights_toon_pars_fragment:rr,lights_phong_fragment:ar,lights_phong_pars_fragment:or,lights_physical_fragment:lr,lights_physical_pars_fragment:cr,lights_fragment_begin:hr,lights_fragment_maps:ur,lights_fragment_end:fr,logdepthbuf_fragment:dr,logdepthbuf_pars_fragment:pr,logdepthbuf_pars_vertex:mr,logdepthbuf_vertex:gr,map_fragment:_r,map_pars_fragment:xr,map_particle_fragment:vr,map_particle_pars_fragment:yr,metalnessmap_fragment:Mr,metalnessmap_pars_fragment:Sr,morphinstance_vertex:br,morphcolor_vertex:wr,morphnormal_vertex:Er,morphtarget_pars_vertex:Ar,morphtarget_vertex:Tr,normal_fragment_begin:Rr,normal_fragment_maps:Cr,normal_pars_fragment:Pr,normal_pars_vertex:Ir,normal_vertex:Lr,normalmap_pars_fragment:Ur,clearcoat_normal_fragment_begin:Dr,clearcoat_normal_fragment_maps:Nr,clearcoat_pars_fragment:Fr,iridescence_pars_fragment:Or,opaque_fragment:Br,packing:zr,premultiplied_alpha_fragment:kr,project_vertex:Vr,dithering_fragment:Hr,dithering_pars_fragment:Gr,roughnessmap_fragment:Wr,roughnessmap_pars_fragment:Xr,shadowmap_pars_fragment:qr,shadowmap_pars_vertex:Yr,shadowmap_vertex:Zr,shadowmask_pars_fragment:Jr,skinbase_vertex:Kr,skinning_pars_vertex:$r,skinning_vertex:Qr,skinnormal_vertex:jr,specularmap_fragment:ta,specularmap_pars_fragment:ea,tonemapping_fragment:na,tonemapping_pars_fragment:ia,transmission_fragment:sa,transmission_pars_fragment:ra,uv_pars_fragment:aa,uv_pars_vertex:oa,uv_vertex:la,worldpos_vertex:ca,background_vert:ha,background_frag:ua,backgroundCube_vert:fa,backgroundCube_frag:da,cube_vert:pa,cube_frag:ma,depth_vert:ga,depth_frag:_a,distanceRGBA_vert:xa,distanceRGBA_frag:va,equirect_vert:ya,equirect_frag:Ma,linedashed_vert:Sa,linedashed_frag:ba,meshbasic_vert:wa,meshbasic_frag:Ea,meshlambert_vert:Aa,meshlambert_frag:Ta,meshmatcap_vert:Ra,meshmatcap_frag:Ca,meshnormal_vert:Pa,meshnormal_frag:Ia,meshphong_vert:La,meshphong_frag:Ua,meshphysical_vert:Da,meshphysical_frag:Na,meshtoon_vert:Fa,meshtoon_frag:Oa,points_vert:Ba,points_frag:za,shadow_vert:ka,shadow_frag:Va,sprite_vert:Ha,sprite_frag:Ga},R={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Y}},envmap:{envMap:{value:null},envMapRotation:{value:new Y},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Y}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Y}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Y},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Y},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Y},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Y}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Y}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Y}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0},uvTransform:{value:new Y}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}}},Ri={basic:{uniforms:wt([R.common,R.specularmap,R.envmap,R.aomap,R.lightmap,R.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:wt([R.common,R.specularmap,R.envmap,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.fog,R.lights,{emissive:{value:new dt(0)}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:wt([R.common,R.specularmap,R.envmap,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.fog,R.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:wt([R.common,R.envmap,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.roughnessmap,R.metalnessmap,R.fog,R.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:wt([R.common,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.gradientmap,R.fog,R.lights,{emissive:{value:new dt(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:wt([R.common,R.bumpmap,R.normalmap,R.displacementmap,R.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:wt([R.points,R.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:wt([R.common,R.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:wt([R.common,R.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:wt([R.common,R.bumpmap,R.normalmap,R.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:wt([R.sprite,R.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new Y},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Y}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distanceRGBA:{uniforms:wt([R.common,R.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distanceRGBA_vert,fragmentShader:J.distanceRGBA_frag},shadow:{uniforms:wt([R.lights,R.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};Ri.physical={uniforms:wt([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Y},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Y},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Y},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Y},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Y},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Y},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Y},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Y},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Y},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Y},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Y},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Y}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var ie=(1+Math.sqrt(5))/2,pe=1/ie,vo=[new j(-ie,pe,0),new j(ie,pe,0),new j(-pe,0,ie),new j(pe,0,ie),new j(0,ie,-pe),new j(0,ie,pe),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)];var yo=new Float32Array(16),Mo=new Float32Array(9),So=new Float32Array(4);var bo={[ti]:ei,[ni]:ai,[si]:oi,[ii]:ri,[ei]:ti,[ai]:ni,[oi]:si,[ri]:ii};function He(a,t,e){return!a||!e&&a.constructor===t?a:typeof t.BYTES_PER_ELEMENT=="number"?new t(a):Array.prototype.slice.call(a)}function Wa(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}var _e=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let s;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}s=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}s=n,n=0;break e}break n}for(;n<s;){let o=n+s>>>1;t<e[o]?s=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let s=0;s!==i;++s)e[s]=n[r+s];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wn=class extends _e{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hi,endingEnd:hi}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,s=t+1,o=i[r],l=i[s];if(o===void 0)switch(this.getSettings_().endingStart){case ui:r=t,o=2*e-n;break;case fi:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ui:s=t,l=2*n-e;break;case fi:s=1,l=n+i[1]-i[0];break;default:s=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=s*c}interpolate_(t,e,n,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,d=(n-e)/(i-e),m=d*d,_=m*d,g=-p*_+2*p*m-p*d,x=(1+p)*_+(-1.5-2*p)*m+(-.5+p)*d+1,y=(-1-f)*_+(1.5+f)*m+.5*d,M=f*_-f*m;for(let S=0;S!==o;++S)r[S]=g*s[c+S]+x*s[h+S]+y*s[l+S]+M*s[u+S];return r}},En=class extends _e{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(n-e)/(i-e),u=1-c;for(let p=0;p!==o;++p)r[p]=s[h+p]*u+s[l+p]*c;return r}},An=class extends _e{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},kt=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=He(e,this.TimeBufferType),this.values=He(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:He(t.times,Array),values:He(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new An(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new En(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wn(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ge:e=this.InterpolantFactoryMethodDiscrete;break;case vn:e=this.InterpolantFactoryMethodLinear;break;case un:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ge;case this.InterpolantFactoryMethodLinear:return vn;case this.InterpolantFactoryMethodSmooth:return un}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,s=i-1;for(;r!==i&&n[r]<t;)++r;for(;s!==-1&&n[s]>e;)--s;if(++s,r!==0||s!==i){r>=s&&(s=Math.max(s,1),r=s-1);let o=this.getValueSize();this.times=n.slice(r,s),this.values=this.values.slice(r*o,s*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let s=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),t=!1;break}s=l}if(i!==void 0&&Wa(i))for(let o=0,l=i.length;o!==l;++o){let h=i[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===un,r=t.length-1,s=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(i)l=!0;else{let u=o*n,p=u-n,f=u+n;for(let d=0;d!==n;++d){let m=e[u+d];if(m!==e[p+d]||m!==e[f+d]){l=!0;break}}}if(l){if(o!==s){t[s]=t[o];let u=o*n,p=s*n;for(let f=0;f!==n;++f)e[p+f]=e[u+f]}++s}}if(r>0){t[s]=t[r];for(let o=r*n,l=s*n,h=0;h!==n;++h)e[l+h]=e[o+h];++s}return s!==t.length?(this.times=t.slice(0,s),this.values=e.slice(0,s*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};kt.prototype.TimeBufferType=Float32Array;kt.prototype.ValueBufferType=Float32Array;kt.prototype.DefaultInterpolation=vn;var se=class extends kt{constructor(t,e,n){super(t,e,n)}};se.prototype.ValueTypeName="bool";se.prototype.ValueBufferType=Array;se.prototype.DefaultInterpolation=Ge;se.prototype.InterpolantFactoryMethodLinear=void 0;se.prototype.InterpolantFactoryMethodSmooth=void 0;var Tn=class extends kt{};Tn.prototype.ValueTypeName="color";var Rn=class extends kt{};Rn.prototype.ValueTypeName="number";var Cn=class extends _e{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),h=t*o;for(let c=h+o;h!==c;h+=4)yt.slerpFlat(r,0,s,h-o,s,h,l);return r}},Xe=class extends kt{InterpolantFactoryMethodLinear(t){return new Cn(this.times,this.values,this.getValueSize(),t)}};Xe.prototype.ValueTypeName="quaternion";Xe.prototype.InterpolantFactoryMethodSmooth=void 0;var re=class extends kt{constructor(t,e,n){super(t,e,n)}};re.prototype.ValueTypeName="string";re.prototype.ValueBufferType=Array;re.prototype.DefaultInterpolation=Ge;re.prototype.InterpolantFactoryMethodLinear=void 0;re.prototype.InterpolantFactoryMethodSmooth=void 0;var Pn=class extends kt{};Pn.prototype.ValueTypeName="vector";var In=class{constructor(t,e,n){let i=this,r=!1,s=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){o++,r===!1&&i.onStart!==void 0&&i.onStart(c,s,o),r=!0},this.itemEnd=function(c){s++,i.onProgress!==void 0&&i.onProgress(c,s,o),s===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,p=h.length;u<p;u+=2){let f=h[u],d=h[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return d}return null}}},Xa=new In,Ln=class{constructor(t){this.manager=t!==void 0?t:Xa,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ln.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fn="\\[\\]\\.:\\/",qa=new RegExp("["+Fn+"]","g"),On="[^"+Fn+"]",Ya="[^"+Fn.replace("\\.","")+"]",Za=/((?:WC+[\/:])*)/.source.replace("WC",On),Ja=/(WCOD+)?/.source.replace("WCOD",Ya),Ka=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",On),$a=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",On),Qa=new RegExp("^"+Za+Ja+Ka+$a+"$"),ja=["material","materials","bones","map"],Un=class{constructor(t,e,n){let i=n||st.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},st=class a{constructor(t,e,n){this.path=e,this.parsedPath=n||a.parseTrackName(e),this.node=a.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new a.Composite(t,e,n):new a(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qa,"")}static parseTrackName(t){let e=Qa.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);ja.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let s=0;s<r.length;s++){let o=r[s];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=a.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[i];if(s===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};st.Composite=Un;st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray];st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wo=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var pt=Math.PI,Yt=pt/180,W=(a,t=-1,e=1)=>Math.max(t,Math.min(e,a)),et=a=>W(a,0,1),te=(a,t,e)=>a+(t-a)*e,qt=(a,t,e,n)=>te(a,t,1-Math.exp(-n*e)),G=(a,t,e)=>new j(a,t,e),Mt=(a,t,e)=>new yt().setFromEuler(new ge(a,t,e,"YXZ")),At=a=>G(0,0,-1).applyQuaternion(a);function Di(a){return(t,e)=>{let n=t/62.5+256,i=e/62.5+256,r=Math.floor(n),s=Math.floor(i);if(r<0||s<0||r>510||s>510)return 0;let o=r+512*s;return Math.max(0,te(te(a[o],a[o+1],n-r),te(a[o+512],a[o+513],n-r),i-s)/8)}}function ve(a=12){return()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296}function to(){let a=ve(127),t=[];for(let e=0;e<118;e++){let n=a()*34e3-17e3,i=a()*34e3-17e3,r=a()*1250+1550,s=500+a()*2250;Math.abs(n)<2e3&&Math.abs(i)<6200||t.push({pos:G(n,r,i),w:s})}for(let[e,n,i,r]of[[2550,1960,2150,1690],[3750,2850,2510,980],[4200,1770,2210,780],[5150,-990,2640,1640],[6580,2480,2280,1320],[7510,1390,2480,980],[6460,320,2330,870],[7950,-700,2400,1730],[3880,-570,2190,1100],[2830,1030,2450,720],[6300,3280,2610,730],[3080,2850,2150,1530]])t.push({pos:G(e,i,n),w:r});return t}var Bn=to();function Ui(a,t,e,n,i,r=0){let s=Mt(0,i,r);return{type:a,p:G(t,e,n),q:s,v:At(s).multiplyScalar(227),speed:227,power:.79,rpm:.79,g:1,pr:0,rr:0,yr:0,th:0,rounds:650,msl:2,flares:6,gun:0,ready:0,cool:0,flareCool:0,damage:0,wing:0,engine:0,tail:0,dead:!1,lock:!1,los:!0,flash:0,sweep:.25,fuel:100}}function xe(a,t){return t.clone().sub(a.p).applyQuaternion(a.q.clone().invert())}function eo(a,t,e){let n=t.clone().sub(a),i=n.length();if(i>16e3)return!1;for(let r=70/i;r<1;r+=70/i)if(e(a.x+n.x*r,a.z+n.z*r)>a.y+n.y*r)return!1;if(Math.max(a.y,t.y)>1250&&Math.min(a.y,t.y)<3600)for(let r of Bn){let s=r.pos.clone().sub(a),o=et(s.dot(n)/(i*i||1));if(s.addScaledVector(n,-o),s.y*=2,s.length()<r.w*.225)return!1}return!0}function no(a,t,e,n){let i=At(a.q),r=G(0,1,0).applyQuaternion(a.q),s=a.v.length(),o=a.type===1;a.power=W(a.power+(t.throttle||0)*e*.55,0,1.15),a.rpm=qt(a.rpm,a.power,2.4,e),a.fuel=Math.max(0,a.fuel-e*(.03+a.rpm*.07+Math.max(0,a.rpm-1)*1.3)),a.sweep=qt(a.sweep,et((s-152)/183),.95,e);let l=et((s-47)/(o?96:110)),h=(o?.55:.49)*l*W(222/s,.58,1.15)*(1-.55*a.tail),c=W(t.pitch||0),u=G(1,0,0).applyQuaternion(a.q).y,p=-(t.roll||0)*(o?2.45:2.16)*(.26+.74*l)+a.wing*.32,f=c*h*(c<0?.65:1)-.38*(1-l)-.035*a.tail;n&&(f+=.042*(r.y-1),Math.abs(t.roll||0)<.01&&Math.abs(u)<.19&&r.y>.65&&(p-=u*1.65)),a.pr=qt(a.pr,f,5,e),a.rr=qt(a.rr,p,6,e),a.yr=qt(a.yr,-(t.yaw||0)*.25*l+u*(n?.105:.042)+a.engine*.033,4,e),a.q.multiply(Mt(a.pr*e,a.yr*e,a.rr*e)).normalize();let d=a.v.angleTo(i),m=At(a.q);a.g=W(r.y+a.pr*s/9.81,-5,10);let _=(a.fuel>0?a.rpm*24+Math.max(0,a.rpm-1)*91:0)*(1-Math.abs(a.engine)*.45),g=3.1+s*s*(o?304e-6:32e-5-38e-6*a.sweep)+Math.abs(c)**2*(o?18:14)+d*37+a.damage*.04;s=W(s+(_-g-9.81*i.y)*e,48,426),a.v.normalize().lerp(m,1-Math.exp(-e*(3.25+3.1*l))),a.v.y-=(1-l)*e*.22,a.v.setLength(s),a.speed=s,a.p.addScaledVector(a.v,e)}var qe=class{constructor(t={},e=()=>0){this.cfg=t,this.ground=e,this.time=0,this.effects=[],this.shots=[],this.events=[],this.seed=ve(82+(t.round||0)*17),this.n=0,this.lost=0,this.near=!1,this.until=0,this.message="",this.outcome=null,this.hits=0,this.decoys=0,this.gunHits=0,this.fin=0,this.cause="",this.lastSeen=null,this.dry=0;let n=t.entry===1,i=t.entry===2,r=t.entry===3,s=t.mode===2,o=n?145:i?4160:r?1320:1680,l=n?-240:i?4890:560,h=n?1450:i?3490:3020;if(this.a=Ui(t.air||0,l,o,h,n?-.16:i?-.13:0,n?-1.05:i?-.43:0),this.b=Ui(t.air?0:1,l+(s?35:r?7:n?90:180),o+(s?6:r?2:68),h-(s?95:r?345:n?2200:4950),s||r?0:pt),n&&!s&&this.b.p.set(285,225,-1640),i&&(this.a.q=Mt(-.46,-.13,-.43),this.a.v=At(this.a.q).multiplyScalar(this.a.speed),this.b.p.set(4900,4090,3398),this.b.q=Mt(-.4,.28,.8),this.b.v=At(this.b.q).multiplyScalar(260)),t.rules)for(let c of[this.a,this.b])c.flares=c.msl=0;this.armed=!!(i||r||s||t.open),this.dist=this.a.p.distanceTo(this.b.p),this.b.lock=!s,this.a.lock=!!t.auto,this.tip(s?"FORMATION   /   FREE FLIGHT":r?"PURSUIT   /   WEAPONS LIVE":i?"DIVE   /   WEAPONS LIVE":n?"LOW PASS   /   WATCH ALTITUDE":"MERGE   /   LOCK TARGET",2.4)}tip(t,e=1.5){this.message=t,this.until=this.time+e}emit(t,e=0){this.events.push([t,e])}toggle(){this.a.lock?(this.a.lock=!1,this.tip("TARGET RELEASED",.7)):this.a.los&&!this.b.dead?(this.a.lock=!0,this.emit("lock"),this.tip("VISUAL LOCK",.7)):this.tip("NO VISUAL")}flare(t){if(!(t.dead||t.flareCool>0)){if(t.flares===0){t===this.a&&this.tip("NO FLARES");return}t.flares--,t.flareCool=.65,this.emit("flare",t===this.b);for(let e=-3;e<=3;e+=2){let n=G(e*13,-12-this.seed()*20,38+25*this.seed()).applyQuaternion(t.q).addScaledVector(t.v,.55);this.fx("flare",t.p.clone().addScaledVector(At(t.q),-6),n,2.4,1.2)}for(let e of this.shots)e.rocket&&e.a!==t&&!e.decoy&&e.p.distanceTo(t.p)<3e3&&this.seed()<.78&&(e.decoy=this.effects[this.effects.length-1],this.decoys++,t===this.a&&this.tip("MISSILE DIVERTED"))}}fx(t,e,n,i,r){let s={kind:t,p:e.clone(),v:n,life:i,max:i,size:r};return this.effects.push(s),s}launch(t){if(t.dead)return;if(t.ready<1||t.msl<1||t.cool>0||!this.armed||!t.lock){t===this.a&&this.tip(t.msl?this.armed?t.lock?t.cool>0?"CYCLING":"ACQUIRE IN FORWARD SIGHT":"LOCK A TARGET":"HOLD UNTIL MERGE":"MISSILES EMPTY");return}t.msl--,t.ready=0,t.cool=2;let e=G(t.msl?-3:3,-1,-2).applyQuaternion(t.q).add(t.p);this.shots.push({a:t,p:e,v:At(t.q).multiplyScalar(t.speed+160),life:9,rocket:!0}),this.emit("launch",t===this.b),t===this.a&&this.tip("MISSILE AWAY")}fire(t,e){if(t.dead||t.gun>0||t.rounds<=0)return;t.rounds--,t.gun=.025,t.flash=.052;let n=At(t.q),i=t.p.clone().addScaledVector(n,10);n.x+=(this.seed()-.5)*.009,n.y+=(this.seed()-.5)*.009,n.z+=(this.seed()-.5)*.009,this.shots.push({p:i,v:n.multiplyScalar(990).add(t.v),a:t,life:2.1,rocket:!1,tracer:t.rounds%3===0}),t.rounds%3===0&&this.emit("gun",t===this.b)}hurt(t,e,n){if(t.dead)return;let i=t===this.a;!i&&(n==="Cannon"||n==="Missile")&&(this.hits++,n==="Cannon"&&this.gunHits++,this.tip("HIT   /   "+n.toUpperCase(),.45)),t.damage+=e;let r=this.seed();if(r<.32?t.tail=1:r<.64?t.wing=this.seed()<.5?-1:1:t.engine=this.seed()<.5?-1:1,i&&(this.emit("hit"),this.tip(t.engine?"ENGINE FIRE":t.wing?"WING DAMAGE":"STABILIZER HIT")),t.damage>=100){t.dead=!0,this.emit("boom",!i),this.cause=n,this.fx("boom",t.p,t.v.clone().multiplyScalar(.38),1.6,45);for(let s=0;s<18;s++)this.fx("spark",t.p,G(this.seed()-.5,this.seed()-.5,this.seed()-.5).multiplyScalar(120).addScaledVector(t.v,.4),1.1+this.seed(),3)}}ai(t){let{a:e,b:n,time:i,dist:r,cfg:s}=this,o=s.level??1;if(s.mode===2)return{pitch:0,roll:0,throttle:0};let l=e.p.clone().addScaledVector(e.v.clone().sub(n.v),Math.min(1,r/1060));n.los?this.lastSeen=l.clone():l=this.lastSeen?.clone()||n.p.clone().add(n.v);let h=0;for(let x=1;x<=5;x++)h=Math.max(h,this.ground(n.p.x+n.v.x*x,n.p.z+n.v.z*x)+260-n.p.y-n.v.y*x*.65);let c=this.shots.find(x=>x.rocket&&x.a===e&&!x.decoy);c&&c.life<8.5&&c.p.distanceTo(n.p)<1100&&this.n%23===0&&n.flareCool<=0&&this.seed()<[.07,.23,.47][o]&&this.flare(n);let u=xe(n,l),p=Math.atan2(u.x,-u.z),f=Math.atan2(u.y,Math.hypot(u.x,u.z)),d=G(1,0,0).applyQuaternion(n.q).y,m=G(0,1,0).applyQuaternion(n.q).y,_=W(p*2.15+d*1.2),g=W(f*3.1+Math.abs(p)*.52);return Math.abs(p)>1.3&&(_=W(Math.atan2(u.x,u.y)*1.65),g=.94),r<330&&-u.z>0&&Math.abs(p)<.35&&(_=.67,g=.47),(!this.armed&&r>700||s.entry===3&&i<2.8)&&(g=0,_=0),c&&c.p.distanceTo(n.p)<1600&&(_=Math.cos(i)*.55,g=.83),h>0&&(_=W(Math.atan2(d,m)*2.1),g=m>.4?W(.24+h/400):-.1),n.p.y>7200&&(g=m>0?-.3:.4),n.los&&i>3&&r<1320&&u.z<0&&Math.hypot(u.x,u.y)<Math.max(14,r*.057)&&Math.sin(i*5)>.22-o*.28&&this.fire(n,t),n.ready>=1&&i>[16,12,8][o]&&r>500&&this.n%41===0&&this.seed()<.23+o*.24&&this.launch(n),{roll:_*(.68+o*.14),pitch:g*(.73+o*.13),yaw:W(p*1.7),throttle:W(((r>1600?1.08:.865)-n.power)*8)}}step(t,e={}){if(this.outcome)return;this.time+=t,this.n++;let{a:n,b:i}=this;this.dist=n.p.distanceTo(i.p),this.n%6===1&&(n.los=i.los=eo(n.p,i.p,this.ground)),n.los?this.lost=0:(this.lost+=t,this.lost>1&&n.lock&&(n.lock=!1,this.tip("VISUAL LOST"))),i.dead&&(n.lock=!1),this.armed||(this.dist<500&&(this.near=!0),(this.time>15||this.near&&xe(n,i.p).z>0)&&(this.armed=!0,this.cfg.rules||this.tip("MISSILES LIVE")));for(let s of[n,i]){s.cool-=t,s.gun-=t,s.flash-=t,s.flareCool-=t;let o=s===n?i:n,l=At(s.q).angleTo(o.p.clone().sub(s.p)),h=s.lock&&s.msl&&s.los&&this.armed&&s.cool<=0&&l<.34&&this.dist<5300&&this.dist>75&&!o.dead,c=s.ready;s.ready=h?et(s.ready+t*1.55):0,s===n&&s.ready===1&&c<1&&this.emit("ready")}e.fire&&this.fire(n,t);let r=this.ai(t);for(let s of[n,i]){if(s.dead){s.v.y-=t*23,s.p.addScaledVector(s.v,t),s.q.multiply(Mt(0,0,t));continue}no(s,s===n?e:r,t,s!==n||!this.cfg.expert),s.p.y<this.ground(s.p.x,s.p.z)+2?this.hurt(s,110,"Terrain"):s.p.y<102&&Math.abs(s.p.x+35)<19&&Math.abs(s.p.z-1245)<39&&this.hurt(s,110,"Hotel impact"),s.engine&&this.n%5===0&&this.fx("smoke",s.p,G(0,4,0),3,8),s.engine&&(s.damage+=t*.32),s.damage>=100&&this.hurt(s,1,"Engine fire")}this.dist<10&&!n.dead&&!i.dead&&(this.hurt(n,120,"Collision"),this.hurt(i,120,"Collision"));for(let s of this.shots){let o=s.a===n?i:n;if(s.life-=t,s.rocket){let p=s.decoy?.p||o.p,f=p.clone().sub(s.p),d=s.v.length();if(s.life>0&&(s.decoy||s.a.los)&&s.v.angleTo(f)<1.9){s.decoy||f.addScaledVector(o.v,Math.min(1.15,f.length()/Math.max(d,300))*.86);let m=new yt().setFromUnitVectors(s.v.clone().normalize(),f.normalize()),_=new yt().rotateTowards(m,t*1.72);s.v.applyQuaternion(_)}s.v.setLength(Math.min(810,d+275*t)),this.n%3===0&&this.fx("trail",s.p,G(0,1,0),1.55,3.8),s.decoy&&(s.decoy.life<0||f.length()<30)&&(s.life=0,this.fx("boom",s.p,G(),.42,12))}else s.v.y-=9.81*t;let l=s.v.clone().multiplyScalar(t),h=o.p.clone().sub(s.p),c=h.clone().addScaledVector(l,-et(h.dot(l)/(l.lengthSq()||1))).length();s.p.add(l);let u=s.rocket?c<17||c<27&&h.dot(l)<=l.lengthSq():c<10;!o.dead&&!s.decoy&&u&&(s.life=0,this.hurt(o,s.rocket?c<17?108:72:18,s.rocket?"Missile":"Cannon"),this.fx("boom",s.p,o.v.clone(),.25,4)),s.p.y<this.ground(s.p.x,s.p.z)&&(s.life=0)}this.shots=this.shots.filter(s=>s.life>0);for(let s of this.effects)s.life-=t,s.p.addScaledVector(s.v,t),s.kind==="flare"&&(s.v.multiplyScalar(1-.8*t),s.v.y-=t*10);this.effects=this.effects.filter(s=>s.life>0),n.dead||i.dead?(this.fin+=t,this.fin>=2&&(this.outcome=n.dead&&i.dead?"Draw":n.dead?"Aircraft lost":"Victory")):this.cfg.mode!==2&&(n.rounds+i.rounds+n.msl+i.msl===0&&!this.shots.length&&(this.dry+=t),(this.time>=360||this.dry>=10)&&(this.outcome="Draw"))}};var io=`#version 300 es
precision highp float;
layout(location=0) in vec3 position;
layout(location=1) in vec2 uv;
layout(location=2) in vec4 paint;
uniform mat4 matrix;
uniform vec2 lens;
uniform int mode;
out vec3 ray;
out vec2 st;
out vec4 color;
void main(){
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
}`,so=`#version 300 es
precision highp float;
precision highp int;
in vec3 ray;
in vec2 st;
in vec4 color;
uniform sampler2D skin,grass,rock,noiseMap,mirrorView;
uniform float height,clock;
uniform vec2 lighting;
uniform int mode;
uniform vec3 sunlight;
out vec4 result;
const vec3 sun=vec3(.754,.592,-.283), distant=vec3(.604,.784,.918),sea=vec3(.04,.198,.426);
float sat(float t){return clamp(t,0.,1.);}
vec3 mist(vec3 surface,float d){return mix(surface,distant,1.-exp(-.000038*max(0.,d-500.)));}
void main(){
 vec3 n=normalize(ray);
 vec3 c=color.rgb;
 float a=1.;
 if(mode==-1){
  float u=.5+atan(n.x,-n.z)*.15915494,v=.948-.727*asin(clamp(n.y,-1.,1.));
  if(n.y<0.)c=mist(sea,max(1.,height)/(-n.y));
  else{
   vec2 t=vec2(.015+u*.97,v);
   c=textureLod(skin,t,0.).rgb;
   c=mix(c,textureLod(skin,vec2(1.-t.x,v),0.).rgb,.5*sat(1.-min(u,1.-u)/.048));
   c=mix(c,vec3(.043,.229,.508),sat((.29-v)*5.));
   c=mix(c,distant,sat((v-.91)/.038));
   float l=max(0.,dot(n,sun));c+=vec3(1.,.844,.63)*(.25*pow(l,18.)+.38*pow(l,217.)+1.1*pow(l,4780.));
  }
 }else if(mode==3){
  float d=length(ray);
  c=texture(skin,st,-.6).rgb;
  vec3 turf=texture(grass,st*368.).rgb;
  vec3 stone=texture(rock,st*243.).rgb;
  vec2 oceanUV=vec2(91.,178.)*st;
  float w=texture(grass,oceanUV+clock*vec2(.003,.007)).g;
  float e=texture(rock,st*vec2(51.,88.)-clock*vec2(.004,.006)).g;
  if(c.b>c.r*1.68&&c.g>c.r*1.28){
    c=mix(c,sea,sat((.38-c.g)*5.8));
    c*=1.+(w+e-.75)*.37*sat(1.-d/8000.);
    c+=vec3(.014,.029,.054)*texture(noiseMap,st*4.85).r;
    vec3 pert=normalize(vec3(.114*(w-.43),1.,.128*(e-.41)));
    float light=max(0.,dot(reflect(n,pert),sunlight));
    c+=vec3(1.,.944,.78)*(.17*pow(light,38.)+1.24*pow(light,522.));
  }else{
    c*=1.+((c.g>c.r+.02?turf:stone)-vec3(.42))*.99*sat(1.-d/3700.);
  }
  float shade=texture(noiseMap,st*1.79+vec2(clock*.0016,0.)).r;
  c=mix(c,vec3(.018,.1,.24),.46*smoothstep(.32,.98,shade));
  c=mix(c,sea,smoothstep(.433,.499,max(abs(st.x-.5),abs(st.y-.5))));
  c=mist(c,d);
 }else if(mode==1||mode==2){
  vec4 v=texture(skin,st,-.5);
  if(v.a<.47)discard;
  c=v.rgb/max(.82,v.a);
  vec2 m=(st-vec2(.402,.081))*vec2(5.12,9.85);
  if(mode==1&&all(greaterThan(m,vec2(0)))&&all(lessThan(m,vec2(1)))&&c.b>c.r+.15&&c.b>c.g+.093)
    c=mix(c,texture(mirrorView,1.-m).rgb,.89);
  if(c.g<c.r*1.5)c*=lighting.x+lighting.y*(st.x-.5);
 }else if(mode==7||mode==8){
  vec4 t=texture(skin,st);c=t.rgb;a=t.a*color.r;
 }else if(mode==9){a=color.a;}
 else if(mode==13){
  vec3 norm=normalize(cross(dFdx(ray),dFdy(ray)));
  float sheen=pow(max(0.,dot(reflect(n,norm),sunlight)),19.);
  c*=lighting.x*(texture(skin,st,-.2).r+.204);
  c+=vec3(lighting.y/255.)+.22*sheen+vec3(.035,.05,.077)*pow(1.-abs(dot(n,norm)),4.);
 }else if(mode>=11)c*=texture(skin,st).rgb*1.25;
 else if(mode!=10)c=mist(c,length(ray));
 result=vec4(c,a);
}`;function zn(a,t,e,n){let i=a.createProgram();for(let[x,y]of[[a.VERTEX_SHADER,io],[a.FRAGMENT_SHADER,so]]){let M=a.createShader(x);if(a.shaderSource(M,y),a.compileShader(M),!a.getShaderParameter(M,a.COMPILE_STATUS))throw Error(a.getShaderInfoLog(M));a.attachShader(i,M)}if(a.linkProgram(i),!a.getProgramParameter(i,a.LINK_STATUS))throw Error(a.getProgramInfoLog(i));a.useProgram(i);let r={};for(let x of"skin grass rock noiseMap mirrorView matrix lens mode lighting clock height sunlight".split(" "))r[x]=a.getUniformLocation(i,x);let s=a.TEXTURE_2D,o=x=>a.bindTexture(s,x);function l(x,y,M,S=!1,w=!0){let v=a.createTexture();o(v),a.texImage2D(s,0,a.RGBA,x,y,0,a.RGBA,a.UNSIGNED_BYTE,M);for(let E of[a.TEXTURE_WRAP_S,a.TEXTURE_WRAP_T])a.texParameteri(s,E,S?a.REPEAT:a.CLAMP_TO_EDGE);return a.texParameteri(s,a.TEXTURE_MIN_FILTER,w?a.LINEAR_MIPMAP_LINEAR:a.LINEAR),a.texParameteri(s,a.TEXTURE_MAG_FILTER,a.LINEAR),w&&a.generateMipmap(s),v}let h=e.map(({w:x,h:y,p:M},S)=>l(x,y,new Uint8Array(t,M,x*y*4),[4,5,6,13,14].includes(S))),c=l(192,64,null,!1,!1),u=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,u),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,s,c,0);let p=a.createRenderbuffer();if(a.bindRenderbuffer(a.RENDERBUFFER,p),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT24,192,64),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,p),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)throw Error("mirror buffer");a.bindFramebuffer(a.FRAMEBUFFER,null),["skin","grass","rock","noiseMap","mirrorView"].forEach((x,y)=>{a.uniform1i(r[x],y),a.activeTexture(a.TEXTURE0+y),o([h[0],h[4],h[5],h[6],c][y])}),a.activeTexture(a.TEXTURE0),a.blendFunc(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA);let f=new Map,d=a.createVertexArray();function m(x,y){a.bindBuffer(x,a.createBuffer()),a.bufferData(x,y,a.STATIC_DRAW)}function _(x,y,M,S,w){let v=a.createVertexArray(),E=w===3||w===1||w===2;a.bindVertexArray(v);let U=new Uint32Array(t,M,S*4),k=new Float32Array(t,x,5*y);if(E){let A=new Uint32Array(S*3);for(let V=0;V<S*3;V++)A[V]=U[V+Math.floor(V/3)];m(a.ARRAY_BUFFER,k),m(a.ELEMENT_ARRAY_BUFFER,A)}else{let A=new ArrayBuffer(S*72),V=new Float32Array(A),$=new Uint32Array(A);for(let tt=0,rt=0;tt<U.length;tt+=4)for(let K=tt;K<tt+3;K++){let Lt=5*U[K];for(let nt=0;nt<5;nt++)V[rt++]=k[Lt+nt];$[rt++]=U[tt+3]}m(a.ARRAY_BUFFER,new Uint8Array(A)),a.enableVertexAttribArray(2),a.vertexAttribPointer(2,4,a.UNSIGNED_BYTE,!0,24,20)}a.enableVertexAttribArray(0),a.vertexAttribPointer(0,3,a.FLOAT,!1,E?20:24,0),a.enableVertexAttribArray(1),a.vertexAttribPointer(1,2,a.FLOAT,!1,E?20:24,12);let I={vao:v,idx:E};return f.set(M,I),I}let g=!1;return{start(x,y,M,S,w,v=!1){a.activeTexture(a.TEXTURE4),o(v?h[0]:c),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,v?u:null),a.viewport(0,0,x,y),a.disable(a.BLEND),g=!1,a.depthMask(!0),a.clear(a.DEPTH_BUFFER_BIT),a.disable(a.DEPTH_TEST),a.uniform2f(r.lens,2*M/x,2*M/y),a.uniformMatrix4fv(r.matrix,!1,n),a.uniform1i(r.mode,-1),a.uniform1f(r.clock,S),a.uniform1f(r.height,w);let E=U=>n[U]*.754+n[U+1]*.592-n[U+2]*.283;a.uniform3f(r.sunlight,E(0),E(4),E(8)),o(h[0]),a.bindVertexArray(d),a.drawArrays(a.TRIANGLES,0,3),a.enable(a.DEPTH_TEST)},capture(){},draw(x,y,M,S,w,v,E){let U=f.get(M)||_(x,y,M,S,w),k=w>=7&&w<=9;k!==g&&(g=k,a.depthMask(!k),k?a.enable(a.BLEND):a.disable(a.BLEND)),a.uniformMatrix4fv(r.matrix,!1,n),a.uniform1i(r.mode,w),a.uniform2f(r.lighting,v,E),o(h[w]||h[0]),a.bindVertexArray(U.vao),U.idx?a.drawElements(a.TRIANGLES,S*3,a.UNSIGNED_INT,0):a.drawArrays(a.TRIANGLES,0,S*3)}}}var mt=(a,t,e,n=255)=>Math.floor(W(a,0,255))|Math.floor(W(t,0,255))<<8|Math.floor(W(e,0,255))<<16|n<<24,it=(a,t)=>mt((a&255)*t,(a>>8&255)*t,(a>>16&255)*t),F=a=>mt(a>>16,a>>8&255,a&255),lt=class{constructor(){this.v=[],this.t=[]}point(t,e,n,i=0,r=0){return this.v.push(t,e,n,i,r),this.v.length/5-1}tri(t,e,n,i){this.t.push(t,e,n,i)}quad(t,e,n,i,r){this.tri(t,e,n,r),this.tri(n,i,t,r)}grid(t,e,n,i=-1){let r=this.v.length/5;for(let s=0;s<=e;s++)for(let o=0;o<=t;o++){let l=o/t,h=s/e,c=n(l,h,o,s),u=this.point(...c,...c.length===3?[l,h]:[]);s&&o&&this.quad(u-t-2,u-t-1,u,u-1,typeof i=="function"?i(l,h,o,s):i)}return this}face(t,e,n,i,r,s=1){this.quad(this.point(...t,0,0),this.point(...e,s,0),this.point(...n,s,s),this.point(...i,0,s),r)}box(t,e,n,i,r,s,o){let l=t-i/2,h=t+i/2,c=n-s/2,u=n+s/2,p=e-r/2,f=e+r/2;this.face([l,f,c],[h,f,c],[h,f,u],[l,f,u],o),this.face([l,p,c],[h,p,c],[h,p,u],[l,p,u],it(o,.38)),this.face([l,f,c],[l,f,u],[l,p,u],[l,p,c],it(o,.48)),this.face([h,f,c],[h,f,u],[h,p,u],[h,p,c],it(o,.94)),this.face([l,f,u],[h,f,u],[h,p,u],[l,p,u],it(o,.69)),this.face([l,f,c],[h,f,c],[h,p,c],[l,p,c],it(o,.79))}bake(t,e=0){let n=t.reserve(this.v.length*4),i=t.reserve(this.t.length*4);if(!n||!i||this.v.length>16e5)throw Error("Scene buffer full");return new Float32Array(t.memory.buffer,n,this.v.length).set(this.v),new Uint32Array(t.memory.buffer,i,this.t.length).set(this.t),{a:n,b:i,count:this.v.length/5,n:this.t.length/4,mode:e}}};function Ye(a,t,e=!1){for(let n=0;n<a.v.length;n+=5){let i=a.v[n],r=a.v[n+1],s=a.v[n+2];a.v[n+3]=(e?r:i+.19*r)*.118+.39,a.v[n+4]=s*.117+.45}return a.bake(t,13)}function Ft(a,t,e,n=24,i=0,r=0){a.grid(n,t.length-1,(s,o,l,h)=>{let[c,u,p,f,d=i]=t[h],m=2*pt*s;return[d+u*Math.sin(m),f+p*Math.cos(m),c]},(s,o,l,h)=>{let c=(l-.5)*pt*2/n;return it(e,(.66+.23*Math.cos(c)+.21*Math.sin(c)+.07*Math.cos(2*c)+h%2*.04)*(r&&l%2?.74:1))})}function Ze(a,t,e,n=.12){let i=t.map(([r,s,o])=>[r,s-n,o]);for(let r=1;r<t.length-1;r++)a.tri(...[t[0],t[r],t[r+1]].map(s=>a.point(...s)),e),a.tri(...[i[0],i[r],i[r+1]].map(s=>a.point(...s)),it(e,.59));for(let r=0;r<t.length;r++){let s=(r+1)%t.length;a.face(t[r],t[s],i[s],i[r],it(e,.72))}}function kn(a,t){let e=new lt,n=new lt,i=[],r=[],s=[],o=[],l=F(t?11976643:10267065),h=F(2372420),c=F(5920082),u=F(t?16760360:14357035),p=t?.915:1,f=t?6.6:9.55,d=t?.93:1.55;Ft(n,[[-10.6*p,.024,.024,-.1],[-9.5*p,.34,.32,-.05],[-8.3*p,.59,.56,0],[-7.6*p,.68,.67,0],[-6,.81,.82,.02],[-4,.91,.92,0],[-2,1.3,1,.04],[0,2,.81,0],[3,2.1,.71,.12],[5.3,1.74,.56,.14],[6.9,1.44,.32,.11],[8,.58,.21,.08],[8.65,.36,.15,.06]],l,32),Ft(n,[[-8.2,.06,.02,.57],[-7,.56,.14,.67],[-4,.78,.24,.87],[-2.2,.49,.2,.99],[-1.4,.15,.09,1]],h),Ft(n,[[-7.36,.1,.04,.79],[-6.85,.45,.48,.87],[-6.2,.61,.7,.87],[-5.65,.635,.77,.88],[-4.5,.65,.76,.9],[-3.65,.61,.66,.94],[-2.65,.44,.49,.97],[-1.85,.1,.1,1.08]],F(4813190),32);for(let[m,_,g]of[[-6.3,.61,.71],[-4.72,.66,.77],[-3.1,.56,.58]])Ft(n,[[m-.045,_,g,.91],[m+.045,_,g,.91]],h);n.box(0,1.68,-5.7,.07,.02,.91,F(15005439));for(let m of[-1,1]){let x=function(I,A,V=0){return[_+m*(.15+A*(t?.39:.18)+V),A,I]},_=m*d;Ft(n,[[-3.4,.69,.58,-.38,_*.95],[-2.95,.84,.76,-.38,_],[0,.96,.96,-.24,_],[3,.95,.94,-.15,_],[5.5,.86,.92,-.13,_],[6.4,.8,.82,-.1,_],[7,.76,.78,-.1,_]],l),n.box(_,-.37,-3.4,1.43,1.38,.71,l),n.box(_,-.37,-3.77,1.24,1.13,.05,F(1120034)),Ft(n,[[6.2,.82,.84,-.09],[6.5,.85,.85,-.09],[7.25,.78,.78,-.09],[7.55,.8,.8,-.09],[8.25,.635,.635,-.09],[8.26,.575,.575,-.09]],c,32,_,1),Ft(n,[[8.22,.58,.58,-.09],[8.26,.55,.55,-.09],[8.27,0,0,-.09]],F(2299925),32,_);let g=new lt,y=[x(2.1,.5),x(5.77,4.32),x(7.7,4.37),x(6.76,.49)];g.face(...y,it(l,.7));let M=[x(2.1,.5,-.106),x(5.77,4.32,-.081),x(7.7,4.37,-.081),x(6.76,.49,-.106)];g.face(...M,h);for(let I=0;I<4;I++)g.face(y[I],y[(I+1)%4],M[(I+1)%4],M[I],it(l,.69));g.face(x(2.77,1.15,.01),x(5.8,4.22,.01),x(7.59,4.26,.01),x(6.84,1.3,.01),h);for(let I of[-.113,.018])g.face(x(5.42,3.8,I),x(5.77,4.33,I),x(7.73,4.38,I),x(7.6,3.85,I),u),g.face(x(3.83,2.1,I),x(4.05,2.34,I),x(7.41,3.63,I),x(7.39,3.44,I),u),g.face(x(3.68,1.91,I),x(3.79,2.01,I),x(7.4,3.35,I),x(7.38,3.24,I),F(16448250));for(let I of[-.118,.022]){let A=(V,$)=>x(V,$,I);g.face(A(5,2.38),A(5.48,3.56),A(5.83,3.58),A(5.33,2.4),F(16773598)),g.face(A(5.6,2.58),A(6,3.54),A(6.34,3.54),A(5.93,2.57),F(16773598))}o.push(Ye(g,a,!0)),Ze(n,[[(d+.72)*m,.15,4.1],[4.87*m,-.25,7.3],[4.91*m,-.24,8.5],[(d+.7)*m,.04,8.54],[(d+.57)*m,.02,7.4]],it(l,.86)),Ze(n,[[.5*m,.42,t?-6.5:-5.2],[m*(t?2.45:3.88),.51,.3],[3.1*m,.35,4.4],[.5*m,.37,4]],it(l,.94));let S=new lt,w=f-2.1,v=t?2.36:2.55,E=v+1.51;Ze(S,[[0,.47,-.74],[m*w,.27,v],[m*w,.27,E],[m*w*.23,.42,3.73],[0,.45,4.26]],l,.15),S.face([0,.48,-.75],[m*w,.28,v],[m*w,.28,v+.14],[0,.48,-.45],it(l,.76)),S.face([m*.3,.48,3.15],[m*(w-.12),.29,E-.48],[m*(w-.12),.29,E-.38],[m*.3,.48,3.24],it(l,.51)),S.face([m*(w-.37),.31,v-.09],[m*w,.29,v],[m*w,.29,E],[m*(w-.37),.31,E-.02],u),S.box(m*w,.22,v+.48,.1,.08,.28,F(m>0?1179520:16720384));for(let I of[.42,.69,.88]){let A=Math.abs(I);S.face([m*w*A,.54-A*.2,-.68+A*3.29],[m*w*(A+.006),.54-A*.2,-.68+A*3.29],[m*w*(A+.006),.54-A*.2,3.32+A*.28],[m*w*A,.54-A*.2,3.32+A*.28],it(l,.54))}i.push(Ye(S,a));let U=new lt;Ft(U,[[8.26,.545,.545,-.09],[8.29,.438,.438,-.09]],F(14897172),30,_),Ft(U,[[8.29,.42,.42,-.09],[8.3,.22,.22,-.09],[8.31,0,0,-.09]],F(16749108),30,_),r.push(U.bake(a));let k=new lt;Ft(k,[[-2,.01,.01,0],[-1.56,.127,.127,0],[1.54,.127,.127,0],[1.63,.085,.085,0]],F(16184811),10),k.box(0,0,1.19,.7,.03,.44,h),k.box(0,0,1.18,.03,.63,.4,h),s.push(k.bake(a))}Ft(e,[[-3.9,.75,.9,.03],[-2,1.3,1,.04],[0,2,.81,0],[3,2.1,.71,.12],[5.3,1.74,.56,.14],[6.9,1.44,.32,.11],[8,.58,.21,.08],[8.65,.36,.15,.06]],l,32);for(let m of[-1,1]){Ft(e,[[-2.8,.85,.77,-.32],[0,.96,.96,-.24],[3,.95,.94,-.15],[5.5,.86,.92,-.13],[6.4,.8,.82,-.1],[7.2,.74,.72,-.1]],l,24,d*m),Ze(e,[[.5*m,.42,-3.6],[m*(t?2.45:3.88),.51,.3],[3.1*m,.35,4.4],[.5*m,.37,4]],it(l,.94));for(let _ of[e,n]){_.face([.14*m,1.043,-1.7],[.55*m,.925,-1.55],[.6*m,.852,2],[.13*m,.86,2],it(l,.85));for(let g=0;g<7;g++){let x=1.45+g*.155;_.face([1.13*m,.769,x],[1.77*m,.813,x],[1.77*m,.813,x+.073],[1.13*m,.769,x+.073],it(l,.38))}_.box(.64*m,.875,-1.28,.074,.07,2.74,it(l,.86)),_.box(.788*m,.724,3.54,.063,.071,3.23,it(l,.62)),_.box(.16*m,.69,4.9,.055,.052,1.6,h)}}return{back:Ye(e,a),body:Ye(n,a),engines:r,w:i,tail:o,missiles:s,span:f,d}}function Ni(a,t,e){let n=[],i=ve(322),r=F(15065814);for(let f=0;f<16;f++)for(let d=0;d<16;d++){let m=f*32-256,_=d*32-256,g=new lt,x=0,y=0;for(let v=0;v<=32;v++)for(let E=0;E<=32;E++){let U=t[Math.min(511,m+E+256)*512+Math.min(511,_+v+256)]/8;x=Math.max(x,U),y=Math.min(y,U)}let M=x===0?2:32;g.grid(M,M,(v,E,U,k)=>{let I=U*(32/M)+_,A=k*(32/M)+m;return[I*62.5,Math.max(0,t[Math.min(511,A+256)*512+Math.min(511,I+256)]/8),A*62.5,(I+256)/512,(A+256)/512]});let S=g.bake(a,3),w=S;if(M>4){let v=new lt,E=M+1;for(let U=0;U<M;U+=4)for(let k=0;k<M;k+=4){let I=U+E*k,A=I+2+2*E;for(let V=0;V<4;V++){let $=I+V;k||v.tri($,$+1,A,-1),k+4===M&&v.tri($+4*E+1,$+4*E,A,-1),U||v.tri(I+(V+1)*E,I+V*E,A,-1),U+4===M&&v.tri(I+V*E+4,I+(V+1)*E+4,A,-1)}k&&v.tri(I,I+4,A,-1),U&&v.tri(I+4*E,I,A,-1),k+4<M&&v.tri(I+4*E+4,I+4*E,A,-1),U+4<M&&v.tri(I+4,I+4*E+4,A,-1)}w={...S,b:a.reserve(v.t.length*4),n:v.t.length/4},new Uint32Array(a.memory.buffer,w.b,v.t.length).set(v.t)}n.push({p:G(_*62.5+1e3,x*.5,m*62.5+1e3),radius:Math.hypot(1415,x*.5),m:S,lod:w})}let s=new lt,o=new lt,l=new lt,h=new lt,c=new lt;function u(f,d,m,_,g=5462883,x=9.6){h.quad(...[[-1,-1],[1,-1],[1,1],[-1,1]].map(([y,M])=>h.point(f+y*m/2,x,d+M*_/2,(f+y*m/2)*.041,(d+M*_/2)*.041)),F(g))}function p(f,d,m,_,g,x=r){let y=e(f,d);s.box(f,y+_/2,d,m,_,g,x);let M=f-m/2,S=d+g/2,w=y+_;u(f,d,m-.44,g-.44,13223355,w+.13);for(let v of[-1,1])s.box(f+v*(m*.5-.25),w+.32,d,.44,.69,g,it(x,1.07));s.box(f,w+.55,d+g*.19,m*.138,1.32,g*.23,it(x,.85)),s.box(f,w+1.23,d+g*.19,m*.11,.092,g*.18,F(5464169)),s.box(f-m*.27,w+.44,d-g*.27,3,1.12,2.71,F(10921636)),o.face([M+.08,y+.54,S],[M+.08,y+.54,S-g],[M-_*.98,y+.54,S-g+_*.45],[M-_*.98,y+.54,S+_*.45],mt(8,19,32,115));for(let v of[-1,1])s.box(f+v*(m*.5+.09),y+2.1,d,.23,1.94,g*.84,F(2506320)),s.box(f,y+2.1,d+v*(g*.5+.08),m*.88,1.96,.21,F(2702665));if(o.face([M,y+.6,S],[M+m,y+.6,S],[M+m-_*.98,y+.6,S+_*.45],[M-_*.98,y+.6,S+_*.45],mt(8,19,32,115)),_>12){for(let v=4;v<_-1;v+=3.8)if(s.box(f,y+v,d,m+.26,_>48?2.24:1.75,g+.26,F(_>48?9280420:5665672)),_>48)for(let E of[-1,1])s.box(f+E*(m*.5+.08),y+v-1.42,d,.87,.49,g+.95,F(16777195)),s.box(f,y+v-1.42,d+E*(g*.5+.08),m+.75,.49,.87,F(16777195));s.box(f,y+_+.6,d,m*.23,1.3,g*.4,it(x,.83));for(let v of[-1,1]){for(let E=-g/2+.5;E<=g/2;E+=4.2)s.box(f+v*(m/2+.17),y+_/2,d+E,.34,_,.59,x);for(let E=-m/2+.5;E<=m/2;E+=4.8)s.box(f+E,y+_/2,d+v*(g/2+.14),.74,_,.34,x);_>48&&(s.box(f+v*(m*.5-.05),y+_/2,d-.5*g+.7,1.4,_+1.8,2.3,F(16770979)),s.box(f,y+_-2.7,d+v*(g*.5+.47),m+1.4,4.65,.88,F(15525590)),s.box(f,y+_-2.1,d+v*(g*.5+1),6,1.72,.24,F(12606518)))}}}u(-602,1040,62,2820,4277322);for(let f=-325;f<2390;f+=68)u(-602,f,2.6,33,16777215,9.83);for(let f=-1;f<=1;f+=2){u(-602+f*29,1040,.9,2800,16181665,10);for(let d=0;d<6;d++)u(-602+f*(3+4*d),2370,2,45,16777215,9.9)}for(let f=0;f<3;f++){let d=-391+128*f;u(d,1100,18,2540,11250082,9.3),u(d,1100,14,2540,6579818,9.7);for(let m=-145;m<2350;m+=17)u(d,m,.22,6,16772533,9.94);for(let m=0;m<15;m++){let _=-145+175*m;u(-240,_,500,12,7303283,9.81),u(d+36,_+87,46,149,10131856,9.22);for(let g=0;g<8;g++){let x=d+11,y=_+15+g*6;if(u(x,y,6,.26,16116682,9.8),(f+g)%3===1)continue;let M=F([15067099,11546400,1588824,1909028,2132864,11582660][(g+f)%6]);s.box(x,10.36,y+2.1,4.7,1.2,2.4,M),s.box(x,11.02,y+2.1,2.7,.5,2.22,F(2307136)),s.box(x,11.32,y+2.1,1.78,.11,2.2,M)}for(let g=0;g<4;g++){let x=_+24+g*39;p(d+59,x,25+i()*39,4+i()**3*29,21+i()*10,it(r,.68+i()*.32)),s.box(d+3,10.66,x,2,1.4,4,F([16138786,2648459,15658734][g%3]))}}}p(-35,1245,32,91,73),p(-33,1170,33,32,55),p(-31,1309,28,21,32),u(2,1245,20,48,3262952,10.2),u(-65,1250,112,212,12696754,9.34);for(let f=0;f<3300;f++){let d=i()*3400-3350,m=i()*7400-3200;f<300&&(d=11+i()*69,m=i()*2500-150),f>=300&&f<725&&(d=-(f%3)*128-391+(f%2?9:-9),m=i()*2460-117);let _=e(d,m);if(_<3||f>=725&&d>-730&&d<10&&m>-320&&m<2500)continue;let g=6+i()*12;if(f<725){let S=_+g,w=c.point(d,S,m);c.tri(w,c.point(d+.3,_,m+.23),c.point(d-.3,_,m-.23),F(5783851)),c.tri(w,c.point(d+.22,_,m-.29),c.point(d-.22,_,m+.29),F(7361835));for(let v=0;v<11;v++){let E=2.4*v+f,U=Math.cos(E)*g*(.29+.17*i()),k=Math.sin(E)*g*(.29+.17*i()),I=c.point(d+.54*U+.18*k,S+g*.052,m+.54*k-.18*U),A=c.point(d+.54*U-.18*k,S+g*.052,m+.54*k+.18*U),V=c.point(d+U*.56,S+g*.129,m+k*.56),$=c.point(d+U,S-g*i()*.32,m+k),tt=F([7312425,3627290,5993756,8623406][v%4]);c.quad(w,I,V,A,tt),c.quad(V,I,$,A,it(tt,.66));let rt=d-g*.75,K=m+.34*g;o.tri(o.point(rt,_+.78,K),o.point(rt+U*.54-k*.21,_+.79,K+k*.54+U*.21),o.point(rt+U,_+.78,K+k),mt(7,22,18,127))}o.face([d-.38,_+.79,m-.2],[d+.38,_+.79,m+.2],[d-g*.75+.38,_+.79,m+g*.34],[d-g*.75-.38,_+.79,m+g*.34],mt(7,21,14,103));continue}let x=l.point(d,_+g,m),y=l.point(d+.8,_,m),M=l.point(d-.8,_,m);l.tri(x,y,M,F(7361835));for(let S=0;S<6;S++){let w=S*pt/3,v=Math.cos(w)*g*.44,E=Math.sin(w)*g*.44;l.tri(x,l.point(d+v,_+g*.68,m+E),l.point(d+v*.57+E*.38,_+g*1.08,m+E*.57-v*.38),F(S%2?4742945:6849328))}o.face([d-2,_+.55,m-2],[d+2,_+.55,m+2],[d-g+3,_+.55,m+5],[d-g-5,_+.55,m+2],mt(12,21,14,100))}return{chunks:n,palms:c.bake(a),street:h.bake(a,14),city:s.bake(a),trees:l.bake(a),shadows:o.bake(a,9)}}var ro=G(1,1,1),zo=G(),Zt=(a,t=new yt,e=ro)=>new Nt().compose(a,t,e),Fi=a=>a-Math.floor(a);function ao(a){let t=ve(196),e=new Float32Array(65536).map(()=>t());function n(s,o){let l=Math.floor(s)&255,h=Math.floor(o)&255,c=Fi(s),u=Fi(o),p=l+1&255,f=h+1&255;return c=c*c*(3-2*c),u=u*u*(3-2*u),te(te(e[l+256*h],e[p+256*h],c),te(e[l+256*f],e[p+256*f],c),u)}function i(s,o){let l=0;for(let h=1;h<=64;h*=2)l+=(n(s*h,o*h)-.5)/h;return l}function r(s,o,l,h){let c=new Uint32Array(a.memory.buffer,a.texture(s,o,l),o*l);for(let u=0;u<l;u++)for(let p=0;p<o;p++)c[u*o+p]=h(p/o,u/l,p,u)}r(6,512,512,(s,o)=>mt(255*et(.28+i(s*5,o*6)*et(Math.min(s,o,1-s,1-o)*8)),0,0)),r(14,512,512,(s,o,l,h)=>{let c=202+t()*22+i(18*s,18*o)*29+i(3*s,3*o)*21;return(l%128===0||h%128===0)&&(c-=36),mt(c,c,c)}),r(7,512,256,(s,o)=>{let l=i(s*5,o*4),h=i(100+s*10,44+o*8),c=(s-.5)*2,u=(o-.55)*2,p=.73-c*c-u*u+.4*l+.24*h-.31*Math.abs(Math.sin(s*11))*Math.abs(u),f=W(259-o*82+38*h+45*l+26*c+17*p,160,255);return mt(f,f+8,Math.min(255,f+22),Math.floor(et(p*3.2)*et((.94-o)*11)*et((1-Math.abs(c))*11)*et(o*11)*245))}),r(8,128,128,(s,o)=>{let l=Math.hypot(s-.5,o-.5)*2,h=et(1-l);return mt(255,98+157*h,16+218*h**3,Math.floor(h**2*255))}),r(13,1024,1024,(s,o,l,h)=>{let c=l%128,u=(h+Math.floor(l/128)%2*57)%202,p=183+25*n(s*7,o*9)+28*i(s*11,o*11)+t()*13;return(c<2||u<2)&&(p*=.45),(c===3||u===3)&&(p+=27),((c===5||c===122)&&u%8<2||u===5&&c%8<2)&&(p*=.44),c>41&&c<85&&u>20&&u<73&&(u<23||c<44||c>81||u>70)&&(p*=.48),c>52&&c<76&&u>32&&u<43&&u%4<2&&(p*=.27),mt(p,p,p)}),r(12,512,512,(s,o,l,h)=>{let c=l%64,u=h%80,p=28+t()*12;(c<3||u<3)&&(p=13),(c===4||u===4)&&(p=53),u>9&&u<15&&c%5>1&&c>14&&c<51&&(p=195);let f=Math.hypot(c-32,u-42);return f<21&&(p=12),f<18&&(p=78-u*.7),f<15&&(p=25+t()*13),f<10&&Math.abs(c-32+(u-42)*.43)<2&&(p=226),u>68&&u<72&&c>16&&c<48&&c%3&&(p=155),l<64&&f<14?mt(169,28,21):mt(p,p+4,p+8)}),r(11,512,512,(s,o,l,h)=>{let c=51+i(s*5,o*8)*28+t()*12-23*(s%.25<.013||o<.01);return l%128===9&&h%10<6&&(c+=67),(l%4===0||h%4===0)&&(c-=9),mt(c*.84,c*.91,c*.72)})}var Ie=class{constructor(){this.yaw=this.pitch=this.zy=this.zp=0,this.zoom=1,this.desired=1,this.track=!0,this.override=0,this.chase=!1,this.orbitX=this.orbitY=0,this.z2=1,this.heading=new yt}center(t=!1){this.zy=this.zp=this.orbitX=this.orbitY=0,this.track=!1,this.override=0,t&&(this.desired=1)}swap(){this.chase=!this.chase;let t=this.desired;this.desired=this.zoom=this.z2,this.z2=t}step(t,e,n,i){let r=e.lookX||0,s=e.lookY||0;this.desired=W(this.desired*Math.exp((e.zoom||0)*i*1.6),1,4),this.zoom=qt(this.zoom,this.desired,14,i);let o=i*2.7*n.look/this.zoom,l=Math.abs(r)+Math.abs(s)>.015;if(l?(this.override||(this.zy=this.yaw,this.zp=this.pitch),this.override=.86,this.zy+=r*o,this.zp=W(this.zp-s*o,-1.54,1.54)):this.override=Math.max(0,this.override-i),this.chase&&(this.orbitX+=r*o,this.orbitY=W(this.orbitY+s*o,-1.43,1.43),!this.override&&n.returnOrbit&&(this.orbitX=qt(this.orbitX,0,3.8,i),this.orbitY=qt(this.orbitY,0,3.8,i))),!this.override&&t.a.lock&&this.track){if(t.a.los){let u=xe(t.a,t.b.p),p=Math.atan2(u.x,-u.z),f=Math.atan2(u.y,Math.hypot(u.x,u.z)),d=et((u.angleTo(G(0,0,-1))/Yt*this.zoom-4)/12);d=d*d*(3-2*d),this.zy=p*d,this.zp=f*d}}else!this.override&&this.track&&!t.a.lock&&this.wasLocked&&(this.zy=this.zp=0);this.wasLocked=t.a.lock;let h=this.zy-this.yaw;h=Math.atan2(Math.sin(h),Math.cos(h));let c=l?22:n.follow;this.yaw+=W(h*(1-Math.exp(-i*c)),-i*4.6,i*4.6),this.pitch+=W((this.zp-this.pitch)*(1-Math.exp(-i*c)),-i*4.6,i*4.6),this.heading=Mt(this.pitch,-this.yaw,0)}};async function Oi(a){let{instance:{exports:t}}=await WebAssembly.instantiate(await(await fetch("render.wasm")).arrayBuffer()),e=document.createElement("canvas"),n,i=t.memory.buffer,r=t,s=[];t={...r,texture(T,H,D){let Q=r.texture(T,H,D);return s[T]={w:H,h:D,p:Q},Q}};let o=["sky.png","cat.png","hornet.png","albedo.webp","grass.jpg","rock.jpg"];await Promise.all(o.map(async(T,H)=>{let D=new Image;D.src=T,await D.decode();let Q=document.createElement("canvas");Q.width=D.width,Q.height=D.height;let St=Q.getContext("2d");St.drawImage(D,0,0);let ft=St.getImageData(0,0,Q.width,Q.height);new Uint8Array(i,t.texture(H,Q.width,Q.height),ft.data.length).set(ft.data)})),ao(t),t.prepare();let l=new Int16Array(await(await fetch("height.bin")).arrayBuffer()),h=Di(l),c=Ni(t,l,h),u=[kn(t,0),kn(t,1)],p=new lt;p.grid(40,22,(T,H)=>{let D=(T-.5)*2.12,Q=(.443-H)*1.193,St=.64-.24*D*D+.06*(H>.53?1:0);return[D*St,Q*St,-St]});let f=[p.bake(t,1),p.bake(t,2)],d=new lt,m=new lt;d.box(0,-.935,0,1.3,.14,2.4,F(1646376)),d.box(0,-.86,-.76,1.3,.51,.22,F(1514274));let _=new lt;d.box(0,-.69,.99,1.14,.91,.33,F(2106417)),d.box(0,-.44,.65,.59,.62,.22,F(1053721)),_.face([-.255,-.16,.52],[.255,-.16,.52],[.255,-.71,.5],[-.255,-.71,.5],-1);for(let T of[-1,1]){let H=T*.56;d.box(H,-.61,.39,.18,.61,1.68,F(2434865)),d.box(H,-.29,.39,.13,.04,1.68,F(5066835)),d.box(H,-.26,.39,.083,.05,1.68,F(1251359)),d.box(T*.31,-.7,.03,.24,.14,.77,F(4344377));for(let D=0;D<28;D++)d.box(H,-.23,.055*D-.39,.013,.012,.014,F(12369088));_.face([T*.105,-.18,.49],[T*.18,-.18,.49],[T*.226,-.59,.48],[T*.151,-.59,.48],mt(200,191,146)),d.box(.17*T,-.27,.477,.086,.055,.021,F(10265767)),d.box(.17*T,-.27,.455,.06,.026,.021,F(2435380)),m.face([T*.23,-.52,-.59],[T*.5,-.405,-.59],[T*.5,-.405,.34],[T*.23,-.53,.34],-1),m.face([T*.52,-.411,-.739],[0,-.411,-.739],[0,-.83,-.53],[T*.51,-.83,-.53],-1);for(let D=0;D<6;D++)d.box(T*(.046+D*.067),-.465,-.625,.058,.021,.036,F(D===1?10231841:3159875))}d.box(0,-.65,-.25,.04,.45,.04,F(5199449)),d.box(0,-.41,-.25,.082,.14,.083,F(1119516)),d.box(.018,-.34,-.21,.032,.03,.03,F(16459553));let g=d.bake(t,10),x=m.bake(t,12),y=_.bake(t,11),M=[],S=[];for(let T=0;T<8;T++){let H=new lt().grid(1,1,(D,Q)=>[D-.5,.5-Q,0],(T+1)*31);S.push(H.bake(t,7)),M.push(H.bake(t,8))}let w=new Float32Array(i,t.matrix(),16),v=new Nt,E,U,k,I,A,V,$,tt,rt=!1;try{let T=e.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(T?.createShader){let H=zn(T,i,s,w);rt=!0,t={...t,...H},e.addEventListener?.("webglcontextlost",D=>D.preventDefault()),e.addEventListener?.("webglcontextrestored",()=>{Object.assign(t,zn(T,i,s,w))})}}catch(T){console.warn("Graphics fallback",T),e=document.createElement("canvas")}rt||(n=e.getContext("2d",{alpha:!1,desynchronized:!0})),a.append(e);function K(T,H=v,D=1,Q=0){w.set((H===v?V:new Nt().multiplyMatrices(V,H)).elements),t.draw(T.a,T.count,T.b,T.n,T.mode,D,Q)}function Lt(T){let H=T.clone().applyMatrix4(V),D=-H.z||1e-5;return{x:.5+k*H.x/D/E,y:.5-k*H.y/D/U,d:D,f:k/E}}function nt(T,H,D,Q=D){K(T,Zt(H,$,G(D,Q,1)))}function Ut(T,H,D){let Q=u[T.type],St=T.p,ft=Zt(St,T.q),ht=T.type?0:T.sweep*.69,Rt=G(.754,.592,-.283).applyQuaternion(T.q.clone().invert()),Kt=.52+.43*et(Rt.y)+.08*Math.abs(Rt.x),vt=13*et(Rt.y*2-.5);K(D?Q.back:Q.body,ft,Kt,vt);for(let ct=0;ct<2;ct++){let gt=ct?1:-1;if(K(Q.w[ct],ft.clone().multiply(Zt(G(gt*2.1,0,0),Mt(0,-gt*ht,0))),Kt,vt),(!T.tail||ct)&&K(Q.tail[ct],ft,.63+.43*et(gt*Rt.x),1),T.msl>ct&&K(Q.missiles[ct],ft.clone().multiply(Zt(G(gt*3,-.13,1.47)))),!D&&T.rpm>.62&&T.engine!==gt){K(Q.engines[ct],ft);let bt=G(gt*Q.d,-.09,8.47).applyMatrix4(ft),Vt=T.rpm>.99?4.5:2.8;if(nt(M[T.rpm>.99?7:5],bt,Vt),T.rpm>1)for(let Ht=1;Ht<=5;Ht++)nt(M[6-Ht],G(gt*Q.d,-.09,8.4+Ht*.52).applyMatrix4(ft),2-Ht*.1)}if(Math.abs(T.g)>4)for(let bt=0;bt<5;bt++){let Vt=G(gt*(2.5+bt*.74),.68,1+bt*.7).applyMatrix4(ft);nt(S[0],Vt,3.9,1.1)}}}let Dt=-10;function Ae(T,H,D,Q,St,ft){let ht=T.a,Rt=T.b,Kt=Q/St,vt=Math.max(32,Math.round(Q*ft)),ct=Math.max(32,Math.round(St*ft));vt*ct>25e5&&(vt=Math.floor(Math.sqrt(247e4*Kt)),ct=Math.floor(vt/Kt)),(E!==vt||U!==ct)&&(E=e.width=vt,U=e.height=ct,rt||(I=new ImageData(new Uint8ClampedArray(i,t.pixels(),vt*ct*4),vt,ct)));let gt=H.chase||ht.dead,bt=G(D.x*.01,D.y*.01,D.z*.01),Vt=H.zoom,Ht=et((Math.abs(Math.sin(H.yaw))-.052)*5.8);bt.x+=.104*Ht*Math.sign(Math.sin(H.yaw)),bt.y+=.038*Ht+.032*et(-H.pitch*2);let Fe=D.motion*(Math.max(0,Math.abs(ht.g)-4)*57e-5+(ht.flash>0?.002:0));if(!gt)$=ht.q.clone().multiply(H.heading).multiply(Mt((D.pitch||0)*Yt+Math.sin(T.time*43)*Fe,-D.yaw*Yt,D.tilt*Yt)),A=G(0,1.37,-5.84).add(bt).applyQuaternion(ht.q).add(ht.p),k=Math.max(U*1.02,Math.min(E,U*2.25))*.5/Math.tan(D.fov*Yt*.5)*Vt;else{let P=ht.q.clone(),Z=G(1,0,0).applyQuaternion(P).y,ut=G(0,1,0).applyQuaternion(P).y;P.multiply(Mt(0,0,-Math.atan2(Z,ut)*(1-D.roll)));let Ct=D.distance*Math.max(1,.82/Kt);$=P.multiply(Mt(-Math.atan2(D.height,Ct)-H.orbitY,-H.orbitX,0)),A=G(D.offset,0,Ct).applyQuaternion($).add(ht.p),A.y=Math.max(A.y,h(A.x,A.z)+2),$=$.clone().multiply(Mt(.135/Vt,0,0)),k=Math.max(U*1.05,Math.min(E,U*2.2))*.5/Math.tan(D.lens*Yt*.5)*Vt}if(!gt&&ht.type===0&&(Math.abs(T.time-Dt)>.14||T.time===0)){Dt=T.time;let P=Zt(A,ht.q.clone().multiply(Mt(.018,pt,0)));w.set(P.elements),t.start(192,64,100,T.time,A.y,!0),V=P.clone().invert();for(let Z of c.chunks)Z.p.clone().applyMatrix4(V).z<1600&&K(Z.lod);K(u[Rt.type].body,Zt(Rt.p,Rt.q)),t.capture()}let ce=Zt(A,$);V=ce.clone().invert(),tt=At($),w.set(ce.elements),t.start(E,U,k,T.time,A.y);let C=(P,Z)=>{let ut=P.clone().applyMatrix4(V);return ut.z<Z&&Math.abs(ut.x)<-ut.z*E/(2*k)+Z*1.7&&Math.abs(ut.y)<-ut.z*U/(2*k)+Z*1.7};for(let P of c.chunks)C(P.p,P.radius)&&K(P.p.distanceToSquared(A)>41e6?P.lod:P.m);A.length()<13e3&&C(G(-250,0,1e3),1800)&&(K(c.street),K(c.city),A.length()<5900&&(K(c.trees),K(c.palms),K(c.shadows))),Ut(Rt,H,!1),Ut(ht,H,!gt);let z=0;for(let P of Bn){let Z=P.pos.distanceTo(A);if(Z<P.w*.43&&(z=Math.max(z,et((.43-Z/P.w)*3))),Z>17e3||!C(P.pos,P.w*.57)||Z<P.w*.12)continue;let ut=W(Math.round(5*et((18e3-Z)/5400)*et((Z/P.w-.12)*3)),0,7);if(nt(S[ut],P.pos,P.w,P.w*.53),Z<12e3){let Ct=P.pos.z*.031;for(let Gt=0;Gt<4;Gt++){let jn=P.w*(.29+.16*Math.sin(Ct+Gt)),Zi=G(.36*Math.sin(5.47*Gt+Ct),.087*Math.sin(Ct+Gt*2.7),.38*Math.cos(Ct+Gt*3.11)).multiplyScalar(P.w).add(P.pos);nt(S[ut],Zi,jn,jn*.69)}}}for(let P of T.effects){let Z=1-P.life/P.max;P.kind==="smoke"||P.kind==="trail"?nt(S[Math.floor((1-Z)*4)],P.p,(3+P.size*Z)*2):nt(M[Math.floor(7*(1-Z))],P.p,P.size*(P.kind==="boom"?Z*4+.6:5))}for(let P of T.shots)P.rocket&&nt(M[7],P.p,7);let N=Zt(ht.p,ht.q),q=N.clone().multiply(Zt(G(0,1.37,-5.84)));if(!gt){K(g,q),K(x,q),K(y,q);let P=G(.754,.592,-.283).applyQuaternion(ht.q.clone().invert());K(f[ht.type],q,.91+.2*P.y,.42*P.x)}return rt||n.putImageData(I,0,0),{project:Lt,cam:A,rot:$,external:gt,cockpit:(P,Z)=>{let ut=(P-.5)*2.12,Ct=(.443-Z)*1.193,Gt=.64-.24*ut*ut+(Z>.53?.06:0);return Lt(G(ut*Gt,Ct*Gt,-Gt).applyMatrix4(q))},haze:z,front:tt}}return{render:Ae,ground:h,canvas:e,gpu:rt}}function oo(a,t=.12){return Math.sign(a)*Math.pow(Math.max(0,(Math.abs(a)-t)/(1-t)),1.28)}var Je=class{constructor(){this.before=[],this.held=!1,this.pressAt=0,this.lastTap=-1e3,this.block=!1}poll(t,e,n=!1){let i={events:[]};if(!t)return this.before=[],this.held=this.block=!1,this.dir="",i;let r=t.buttons.map(p=>p.pressed),s=p=>r[p]&&!this.before[p],o=(p,f)=>{s(p)&&i.events.push(f)},[l,h,c,u]=t.axes.map(p=>oo(p));if(n){this.held=!1,this.block=!1,o(0,"enter"),o(1,"back"),o(9,"continue"),o(12,"prev"),o(13,"next"),o(14,"minus"),o(15,"plus");let p=Math.abs(h)>.45?h>0?"next":"prev":Math.abs(l)>.45?l>0?"plus":"minus":"";p&&p!==this.dir&&i.events.push(p),this.dir=p}else{if(i.fire=!!r[0],i.throttle=(t.buttons[7]?.value||0)-(t.buttons[6]?.value||0),i.pitch=h,i.roll=l,i.yaw=+!!r[15]-+!!r[14],o(1,"missile"),o(2,"lock"),o(3,"cam"),o(4,"flare"),o(5,"eye"),o(8,"view"),o(9,"pause"),s(11)&&(this.held=!0,this.pressAt=e,this.used=!1),this.held&&r[11]&&(i.zoom=-u,Math.abs(u)>.015&&(this.used=!0)),this.held&&!r[11]){if(!this.used&&e-this.pressAt<330){let p=e-this.lastTap<360;i.events.push(p?"reset":"center"),this.lastTap=p?-1e5:e}this.held=!1,this.block=!0}!c&&!u&&(this.block=!1),!this.held&&!this.block&&(i.lookX=c,i.lookY=u)}return this.before=r,i}};var Ke=class{start(){if(this.ctx){this.ctx.resume().catch(()=>{});return}let t=this.ctx=new AudioContext,e=this.out=t.createGain();e.gain.value=0,e.connect(t.destination);let n=this.buf=t.createBuffer(1,t.sampleRate*3,t.sampleRate),i=n.getChannelData(0);for(let r=0;r<i.length;r++)i[r]=Math.random()*2-1;this.nodes=[];for(let r=0;r<5;r++){let s=t.createGain(),o=t.createBiquadFilter(),l=r>1?t.createOscillator():t.createBufferSource();s.gain.value=0,o.type="lowpass",o.frequency.value=180,r<2?(l.buffer=n,l.loop=!0):l.type=r===2?"triangle":"sine",l.connect(o),o.connect(s),s.connect(e),l.start(),this.nodes.push({f:o,g:s,o:l})}}event(t,e){if(!this.ctx)return;let n=this.ctx,i=n.currentTime,r=n.createGain(),s={lock:[780,.09,.13],ready:[1210,.22,.11],warn:[945,.14,.23],hit:[110,.45,.8],gun:[350,.09,1.3],boom:[210,1.8,1.6],launch:[730,.87,.79],flare:[1800,.25,.44]}[t];if(!s)return;let[o,l,h]=s,c;if(["ready","lock","warn"].includes(t))c=n.createOscillator(),c.frequency.value=o,c.connect(r);else{c=n.createBufferSource(),c.buffer=this.buf;let u=n.createBiquadFilter();u.type="lowpass",u.frequency.setValueAtTime(o,i),u.frequency.exponentialRampToValueAtTime(70,i+l),c.connect(u),u.connect(r)}r.gain.setValueAtTime(1e-4,i),r.gain.linearRampToValueAtTime(h*(e?.35:1),i+.009),r.gain.exponentialRampToValueAtTime(1e-4,i+l),r.connect(this.out),c.start(i),c.stop(i+l+.02)}run(t,e,n){if(!this.ctx)return;let i=this.ctx.currentTime;if(this.out.gain.setTargetAtTime(n?.54:0,i,.045),!n)return;let r=t.a.rpm,s=t.a.speed/265;this.nodes.forEach(({f:o,g:l,o:h},c)=>{o.frequency.setTargetAtTime([100+r*(e?475:216),450+1650*s,230,2200,2400][c],i,.22),l.gain.setTargetAtTime([.49+r*.41,s*.096,.049+r*.038,.017,.01][c],i,.15),c>=2&&h.frequency.setTargetAtTime([0,0,45+49*r,361+446*r,378+450*r][c],i,.18)}),t.shots.some(o=>o.a===t.b&&o.rocket&&!o.decoy)&&(!this.warn||i>this.warn)&&(this.event("warn"),this.warn=i+.46)}};var ot="#83ffab",Bi="#ffd45c",Vn="#75f7ff",zi="#ff4b3b";function ki(a){let t=a.getContext("2d");function e(o,l,h,c,u,p=1.5){t.beginPath(),t.moveTo(o,l),t.lineTo(h,c),t.strokeStyle=u,t.lineWidth=p,t.stroke()}function n(o,l,h,c,u=1.5){t.beginPath(),t.arc(o,l,h,0,2*pt),u?(t.lineWidth=u,t.strokeStyle=c,t.stroke()):(t.fillStyle=c,t.fill())}function i(o,l,h,c="#fff",u=16,p="center",f="Fly"){t.font=u+"px "+f,t.fillStyle=c,t.textAlign=p,t.textBaseline="middle",t.fillText(o,l,h)}function r(o,l,h,c){t.fillStyle="#021729b8",t.beginPath(),t.roundRect(o,l,h,c,4),t.fill()}function s(o,l,h){let c=t.createRadialGradient(o,l,0,o,l,h);c.addColorStop(0,"#ffffe9"),c.addColorStop(.24,"#ffb32ead"),c.addColorStop(1,"#ff520000"),t.fillStyle=c,t.fillRect(o-h,l-h,h*2,h*2)}return(o,l,h,c,u,p,f)=>{let d=innerWidth,m=innerHeight,_=Math.min(1.7,devicePixelRatio||1);(a.width!==Math.round(d*_)||a.height!==Math.round(m*_))&&(a.width=Math.round(d*_),a.height=Math.round(m*_)),t.setTransform(_,0,0,_,0,0),t.clearRect(0,0,d,m);let g=o.a,x=o.b,y=d<650,M=d/2,S=y?14:16,{project:w,cockpit:v,external:E,haze:U,cam:k,rot:I}=c;function A(C){return{x:C.x*d,y:C.y*m,d:C.d}}let V=C=>A(w(C)),$=(C,z)=>A(v(C,z)),tt=V(x.p),rt=V(g.p.clone().addScaledVector(At(g.q),Math.max(300,o.dist))),K=rt.y,Lt=rt.x,nt=C=>C.d>0&&C.x>=0&&C.x<d&&C.y>=0&&C.y<m,Ut=Math.round(g.speed*1.944),Dt=Math.round(g.p.y*3.28084),Ae=At(g.q),T=(Math.atan2(Ae.x,-Ae.z)/Yt+360)%360,H=Math.atan2(G(1,0,0).applyQuaternion(g.q).y,G(0,1,0).applyQuaternion(g.q).y);U>.01&&(t.fillStyle="rgba(232,244,249,"+U*.91+")",t.fillRect(0,0,d,m));let D=V(k.clone().addScaledVector(G(.754,.592,-.283),1e4));D.d>0&&Math.abs(D.x-M)<d&&(t.save(),t.globalAlpha=.22,s(D.x,D.y,d*.45),t.restore());for(let C of o.shots)if(C.rocket||C.tracer){let z=V(C.p),N=V(C.p.clone().addScaledVector(C.v,C.rocket?-.028:-.012));if(nt(z)&&N.d>0){if(!E&&C.a===g&&z.d<28)continue;e(z.x,z.y,N.x,N.y,C.rocket?"#fff9eeaa":"#fe6604aa",C.rocket?3:2.6),e(z.x,z.y,N.x,N.y,"#fffed8",1.25),C.rocket&&s(z.x,z.y,5)}}for(let C of o.effects)if(C.kind==="flare"){let z=V(C.p);nt(z)&&s(z.x,z.y,W(3800/z.d,2,14)*et(C.life*1.7))}if(!E){let C=function(N,q,at,P){let Z=$(N,q),ut=$(N+at,q),Ct=$(N,q+at*1.777);!nt(Z)||ut.d<=0||Ct.d<=0||(t.save(),t.transform((ut.x-Z.x)/100,(ut.y-Z.y)/100,(Ct.x-Z.x)/100,(Ct.y-Z.y)/100,Z.x,Z.y),t.beginPath(),t.rect(-48,-48,96,96),t.clip(),t.shadowColor="#69ff93",t.shadowBlur=2,P(),t.restore())},z=function(){n(0,0,41,ot,1),n(0,0,21,ot,.6);for(let at=0;at<8;at++)t.rotate(pt/4),e(0,37,0,42,ot,1);let N=xe(g,x.p),q=38/Math.max(1500,o.dist);g.los&&!x.dead&&n(N.x*q,N.z*q,3,ot,0),t.rotate(o.time*1.8),e(0,0,0,40,ot,1)};if(!g.type){let N=$(.5,.419),q=$(.428,.419),at=$(.5,.282),P=$(.5,.574);if(nt(N)&&q.d>0&&at.d>0&&P.d>0){t.save(),t.transform(N.x-q.x,N.y-q.y,(P.x-at.x)*.5,(P.y-at.y)*.5,N.x,N.y);let Z=t.createLinearGradient(0,-1,0,1);Z.addColorStop(0,"#1cd68e0b"),Z.addColorStop(.9,"#16e75a37"),t.fillStyle=Z,t.beginPath(),t.ellipse(0,0,.98,1.01,0,0,2*pt),t.fill(),t.restore()}}if(C(g.type?.328:.499,g.type?.81:.846,g.type?.099:.09,()=>{t.save(),t.rotate(-H);for(let N=-5;N<=5;N++){let q=N*13+Ae.y*65;e(-29,q,29,q,ot,N===0?2:.65)}t.restore(),e(-16,0,-4,0,ot),e(4,0,16,0,ot),n(0,0,2,ot),i(Ut,-27,-34,ot,12),i(Dt,24,-34,ot,12),i(Math.round(T)+"\xB0",0,36,ot,12)}),C(g.type?.669:.681,g.type?.81:.881,g.type?.098:.048,z),!g.type)for(let[N,q,at]of[[.301,.884,Ut*.012],[.368,.878,Dt*48e-5],[.371,.765,g.g*.51],[.617,.878,g.rpm*4.8]])C(N,q,.049,()=>{let P=at-2.2;e(0,0,Math.sin(P)*31,-Math.cos(P)*31,"#f3ebc8",2)})}if(h.clean)return;t.save(),t.shadowColor="#00151eee",t.shadowBlur=3;let Q=tt.d<0,St=o.dist>999?(o.dist/1e3).toFixed(1)+" KM":Math.round(o.dist)+" M";if(!x.dead&&g.los&&h.mark&&!p){let C=g.lock?g.ready>=1?ot:Bi:"#fff";if(nt(tt)&&tt.y>26&&tt.y<m-24&&tt.x>17&&tt.x<d-17){let z=tt.x,N=tt.y,q=W(8.5*d/o.dist,y?9:10,43);if(g.lock)t.save(),t.translate(z,N),t.rotate(pt/4),t.lineWidth=1.5,t.strokeStyle=C,t.strokeRect(-q*.74,-q*.74,1.48*q,1.48*q),t.restore(),g.ready&&(t.strokeStyle=ot,t.lineWidth=2,t.beginPath(),t.arc(z,N,q+4,-pt/2,-pt/2+g.ready*pt*2),t.stroke());else for(let at of[-1,1])e(z+at*q,N-5,z+at*q,N+5,C),e(z+at*q,N-5,z+at*(q-4),N-5,C),e(z+at*q,N+5,z+at*(q-4),N+5,C);i(St,z,N-q-13,C,13)}else{let z=Q?-1:1,N=Math.atan2((tt.y-m/2)*z,(tt.x-M)*z),q=Math.min((m*.4-18)/Math.abs(Math.sin(N)),(d*.46-18)/Math.abs(Math.cos(N))),at=M+Math.cos(N)*q,P=m*.5+Math.sin(N)*q;t.save(),t.translate(at,P),t.rotate(N),e(-8,-7,4,0,C,3),e(4,0,-8,7,C,3),t.restore(),i(St,W(at,35,d-35),P+16,C,14)}}if(nt(rt)&&!g.dead){t.save(),t.translate(Lt,K);let C=W(Math.min(d,m)*.019,8,21);t.shadowColor="#143410",t.shadowBlur=1.6,n(0,0,C,ot,1.3),n(0,0,1.6,ot,0);for(let z=0;z<4;z++)t.rotate(pt*.5),e(C-2,0,C+6,0,ot,1);if(!E&&Math.abs(l.yaw)<.6){let z=Math.min(m*.074,d*.054)*l.zoom;t.globalAlpha=.86,i(Ut,-z,0,ot,12),i(Dt,z,0,ot,12),t.rotate(-H);for(let N of[-1,1])e(16*N,0,z*.7*N,0,ot,.9)}if(t.restore(),g.lock&&g.los&&o.dist<1200&&h.lead&&tt.d>0){let z=x.p.clone().addScaledVector(x.v.clone().sub(g.v),o.dist/990);z.y+=4.905*(o.dist/990)**2;let N=V(z);nt(N)&&(e(tt.x,tt.y,N.x,N.y,"#92ffcf69",1),n(N.x,N.y,5,ot,1.4))}}g.flash>0&&nt(rt)&&(t.save(),t.globalAlpha=.47,s(Lt-m*.049,K+m*.065,m*.095),t.restore());let ft=Math.max(0,360-Math.floor(o.time)),ht=o.cfg.mode===2?"FREE":Math.floor(ft/60)+":"+String(ft%60).padStart(2,"0"),Rt=y?27:30;r(d-92,Rt-16,80,32),i(ht,d-52,Rt,"white",18),h.fps&&i(u+" FPS",d-51,Rt+28,Vn,14);let Kt=o.cfg.rules?"GUNS":g.msl?o.armed?g.ready>=1?"READY":g.ready?"ACQ":"SEARCH":"HOLD":"EMPTY",vt=y?M-152:M-200,ct=f?y?68:34:m-27,gt=[Ut+" KT",Dt+" FT",Math.round(g.power*100)+"%","G "+g.rounds,...o.cfg.rules?[]:["M "+g.msl,"F "+g.flares,Kt]],bt=y?Math.min(d-18,345):f?367:446;f&&!y&&d<1090&&(ct=69),vt=M-bt/2,r(vt,ct-14,bt,28);let Vt=o.cfg.rules?[1,1.1,1,1]:[1.07,1.26,.91,.94,.66,.66,1.08],Ht=Vt.reduce((C,z)=>C+z);gt.forEach((C,z)=>{let N=bt*Vt[z]/Ht;i(C,vt+N/2,ct,C==="READY"?ot:z>3?Vn:"white",S),vt+=N}),!f&&!y&&i(g.g.toFixed(1)+" G    /    "+String(Math.round(T)%360).padStart(3,"0")+"\xB0",17,m-24,"white",16,"left"),l.zoom>1.02&&i(l.zoom.toFixed(1)+"\xD7",d-17,y?102:m-24,Vn,16,"right");let Fe=o.shots.find(C=>C.rocket&&C.a===x&&!C.decoy),ce=Fe?"\u26A0  MISSILE   /   FLARE":g.p.y-o.ground(g.p.x,g.p.z)<96?"PULL UP":g.speed<102?"STALL":o.time<o.until?o.message:"";if(p&&(ce="REPLAY    /    "+p),ce){let C=Math.max(98,m*.177);r(M-110,C-14,220,28),i(ce,M,C,Fe?zi:Bi,16)}g.damage&&!g.dead&&i(g.engine?"ENGINE FIRE":g.wing?"WING DAMAGE":"TAIL DAMAGE",M,m*.76,zi,17),t.restore()}}var B=a=>document.getElementById(a),lo=ki(B("hud")),co=new Je,je=new Ke,ho={air:0,mode:0,entry:0,rules:0,level:1,auto:!1,open:!1,expert:!1,sound:!0,chase:!1,clean:!1,touch:"Auto",look:1,follow:10,mark:!0,lead:!0,invert:!1,returnOrbit:!0,fps:!1,motion:.65,quality:0,profiles:{}},Ue={x:0,y:0,z:0,pitch:0,yaw:0,tilt:0,fov:90,distance:36,height:7,offset:0,lens:68,roll:1},Wi={};try{Wi=JSON.parse(localStorage.topGunfight||"{}")}catch{}var O={...ho,...Wi},De=()=>{let a=L?.cfg.entry===2,t=O.air+"_"+(innerWidth<innerHeight?"v":"h")+(a?"_high":"");return O.profiles[t]??(O.profiles[t]={...Ue,...a?{height:42,distance:82,roll:.1,lens:76}:{}})};function Zn(){try{localStorage.topGunfight=JSON.stringify(O)}catch{}}var X="menu",on="",L,b,Me,tn,Jn=!1,Hn=!1,Le=60,Gn=1,$e=0,It=[],ye=0,oe=1,Wn=[0,0],Xn=0,qn=0,ln="";var en=!1,we={},Ne={},le={},ae=null,nn=!1,Se=null,ee=()=>performance.now();function Xi(){document.fullscreenElement||document.documentElement.requestFullscreen?.().catch(()=>{})}var sn={air:["F-14B Tomcat","F/A-18F Super Hornet"],mode:["Quick duel","Three rounds","Free flight"],rules:["Guns + missiles","Guns only"],entry:["Coastal merge","Hotel pass","Above clouds","Pursuit"]};function Tt(){for(let[a,t]of Object.entries(sn))B(a).querySelector("span").textContent=t[O[a]];B("sound").textContent="Sound "+(O.sound?"on":"off"),B("load").textContent=Jn?"READY":en?"Loading\u2026":"Preparing flight\u2026",Hn=O.touch==="On"||O.touch==="Auto"&&(matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0),B("touch").hidden=!Hn||X!=="fly"||O.clean,B("bar").hidden=(X!=="fly"||O.clean)&&X!=="replay",B("bar").classList.toggle("replaying",X==="replay"),B("flare").hidden=B("missile").hidden=!!O.rules,B("menu").hidden=X!=="menu"&&!(X==="modal"&&ln==="menu"),B("modal").hidden=!["modal","end"].includes(X),B("world").hidden=B("hud").hidden=!B("menu").hidden,b&&(B("cam").textContent=b.chase?"PILOT":"CHASE"),Zn()}for(let[a,t]of Object.entries(sn))B(a).onclick=()=>{O[a]=(O[a]+1)%t.length,Tt()};B("sound").onclick=()=>{O.sound=!O.sound,Tt()};function Ee(){we={},Ne={},le={},ae=null,nn=!1;for(let a of["left","right"])B(a).querySelector("i").style.transform="";B("gun").classList.remove("down")}function be(a=!0){if(Xi(),O.sound)try{je.start()}catch{}if(!Jn){en=!0,Tt();return}en=!1,a&&(Wn=[0,0],oe=1),It=[],qn=-1,$e=0,b=new Ie,b.chase=O.chase,L=new qe({...O,entry:O.mode===1?(O.entry+oe-1)%4:O.entry,round:oe},Me.ground),L.cfg.entry===2&&(b.chase=!0),L.cfg.entry===1&&!O.auto&&!b.chase&&(b.yaw=.41,b.pitch=.48,b.heading=Mt(b.pitch,-b.yaw,0),b.override=.35,b.zy=b.yaw,b.zp=b.pitch,b.entryLook=!0),X="fly",Ee(),Tt(),tn=ee(),document.activeElement?.blur(),ne()}B("fly").onclick=()=>be();function cn(a){if(X==="replay"){a==="pause"?(L=an,b=rn,ne(),Yn(!1)):a==="cam"&&(b.swap(),B("cam").textContent=b.chase?"PILOT":"CHASE");return}if(X==="fly"){if(a==="pause"){Jt("pause");return}if(a==="view"){Jt("view");return}(a==="lock"||a==="center"||a==="reset"||a==="eye")&&(b.entryLook=!1),a==="lock"&&(L.toggle(),b.track=!0,b.override=0,L.a.lock||b.center()),a==="missile"&&L.launch(L.a),a==="flare"&&L.flare(L.a),a==="eye"&&(L.a.lock?b.track?b.center():(b.track=!0,b.override=0):(L.toggle(),b.track=!0)),(a==="center"||a==="reset")&&b.center(a==="reset"),a==="cam"&&(b.swap(),O.chase=b.chase,Tt()),a==="clean"&&(O.clean=!O.clean,Tt())}}for(let a of["lock","cam","eye","pause","missile","flare"])B(a).onclick=()=>cn(a);B("fs").onclick=()=>{document.fullscreenElement?document.exitFullscreen():Xi()};B("manual").onclick=()=>Jt("help");B("prefs").onclick=()=>Jt("prefs");function Qe(a,t,e=!1){return'<button data-do="'+t+'" class="'+(e?"hot":"")+'">'+a+"</button>"}function uo(a,t,e){let n=O[t];return"<label>"+a+(e?'<select data-key="'+t+'">'+e.map((i,r)=>"<option "+(r===n||i===n?"selected":"")+">"+i+"</option>").join("")+"</select>":'<input type="checkbox" data-key="'+t+'" '+(n?"checked":"")+">")+"</label>"}function fo(a,t,e,n,i=1){let r=t in Ue?De()[t]:O[t];return"<label>"+a+" <output>"+r+'</output><input type="range" min="'+e+'" max="'+n+'" step="'+i+'" value="'+r+'" data-key="'+t+'"></label>'}function Kn(){if(X==="end"){$n();return}X=ln||"menu",on="",Se=null,Ee(),Tt(),tn=ee(),document.activeElement?.blur()}function $n(){X="menu",L=null,b=null,It=[],rn=an=null,O.clean=!1,Ee(),Tt()}function Yn(a=!0){a&&L.outcome!=="Draw"&&Wn[L.outcome==="Victory"?0:1]++,X="end",on="end",Ee(),B("modal").classList.remove("view");let t=O.mode===1;B("card").innerHTML="<h1>"+L.outcome+"</h1><p>"+(L.cause||"Time limit")+" \xB7 "+Math.floor(L.time)+" seconds \xB7 "+L.hits+" hits"+(t?"<br>Round "+oe+" of 3 &nbsp; "+Wn.join(" \u2013 "):"")+"</p>"+Qe(t&&oe<3?"Next round":"Fly again","again",1)+(It.length?Qe("Replay last "+Math.min(20,Math.ceil(L.time))+" seconds","replay"):"")+Qe("Flight setup","home"),Tt(),Se=null}function Jt(a){X!=="modal"&&(ln=X),X="modal",on=a,Ee(),Se=null;let t=uo,e=fo,n=Qe,i="";a==="pause"&&(i="<h1>Paused</h1><p>"+sn.air[O.air]+" \xB7 "+sn.mode[O.mode]+"</p>"+n("Resume","resume",1)+n("Adjust view","view")+n("Controls","help")+n("Settings","prefs")+n("Restart flight","restart")+n("Flight setup","home")),a==="help"&&(i="<h1>Flight controls</h1><table><tr><th>Action</th><th>Controller</th><th>Keyboard</th></tr>"+[["Pitch / roll","Left stick","W S / A D"],["Throttle + / \u2013","RT / LT","R / F"],["Rudder","D-pad L / R","Q / E"],["Cannon","A","Space"],["Missile","B","M"],["Flares","LB","X"],["Lock target","X","T"],["Follow / hold view","RB","H"],["Camera","Y","C"],["Look","Right stick","Drag"],["Zoom","Hold R3 + \u2191 \u2193","Wheel"],["Recenter","Tap R3","V"],["Reset zoom","Double R3","Z"],["View setup","View","Tab"],["Pause","Menu","P / Esc"]].map(r=>"<tr>"+r.map(s=>"<td>"+s+"</td>").join("")+"</tr>").join("")+"</table><p>Pull back to climb. Bank and pull to turn. A visual lock follows the opponent with your head. Point the jet at the target until READY appears to fire a missile.</p><p>Touch: drag the left stick to fly and the right to look. Hold the right center, then slide up or down to zoom. Tap twice to reset. Slide THR for power.</p>"+n("Done","back",1)),a==="prefs"&&(i="<h1>Settings</h1>"+t("Sound","sound")+t("Touch controls","touch",["Auto","On","Off"])+t("Opponent","level",["Rookie","Veteran","Ace"])+t("Start locked","auto")+t("Missiles before merge","open")+t("Expert flight","expert")+t("Invert pitch","invert")+t("Target marker","mark")+t("Cannon lead cue","lead")+t("Show FPS","fps")+t("Rendering","quality",["Adaptive","Performance","High detail"])+e("Look sensitivity","look",.4,2.4,.1)+e("Tracking speed","follow",4,18)+e("Head motion","motion",0,1,.05)+n("Done","back",1)),a==="view"&&(i="<h1>"+(b.chase?"Chase view":"Pilot view")+"</h1>"+n(b.chase?"Switch to cockpit":"Switch to chase","swap")+(b.chase?e("Distance","distance",18,90)+e("Height","height",0,50)+e("Offset","offset",-9,9)+e("Field of view","lens",40,100)+e("Roll follow","roll",0,1,.05)+t("Return orbit","returnOrbit"):e("Field of view","fov",55,115)+e("Seat height","y",-10,11)+e("Fore / aft","z",-13,13)+e("Lean","x",-11,11)+e("Pitch","pitch",-24,24)+e("Yaw","yaw",-45,45)+e("Head tilt","tilt",-25,25))+n("Save preset","save")+n("Recall preset","recall")+n("Reset view","reset")+n("Resume","resume",1)),B("card").innerHTML=i,B("card").scrollTop=0,Tt(),B("modal").classList.toggle("view",a==="view"),L&&a==="view"&&ne()}B("card").oninput=a=>{let t=a.target,e=t.dataset.key;if(!e)return;let n=t.type==="checkbox"?t.checked:t.type==="select-one"?e==="touch"?t.value:t.selectedIndex:+t.value;if(e in Ue?De()[e]=n:O[e]=n,t.type==="range"&&(t.previousElementSibling.textContent=n),e==="sound"&&O.sound)try{je.start()}catch{}L&&(L.cfg.level=O.level,L.cfg.expert=O.expert,ne()),Zn()};function Qn(){X==="end"?$n():ln==="fly"&&on!=="pause"?Jt("pause"):Kn()}B("card").onclick=a=>{let t=a.target.dataset.do;if(t)if(t==="back")Qn();else if(t==="resume")Kn();else if(t==="home")$n();else if(t==="restart")be();else if(t==="again")O.mode===1&&oe<3?(oe++,be(!1)):be();else if(t==="swap")b.swap(),O.chase=b.chase,Jt("view");else if(["reset","save","recall"].includes(t)){let e="saved"+O.air+b.chase+(innerWidth<innerHeight?"v":"h");t==="save"?(O[e]={...De()},a.target.textContent="Preset saved",Zn()):(Object.assign(De(),t==="reset"?Ue:O[e]||Ue),b.center(!0),Jt("view"))}else t==="replay"?(X="replay",Xn=0,ye=0,Tt(),B("bar").hidden=!1,B("bar").classList.add("replaying")):Jt(t)};function po(a){let t=Array.from(document.querySelectorAll((X==="menu"?"#hangar":"#card")+" :is(button,input,select)")).filter(n=>!n.disabled);if(a==="back"){X!=="menu"&&Qn();return}if(a==="continue"){X==="menu"?be():X==="modal"&&Kn();return}let e=t.indexOf(Se);if(e===-1&&(e=X==="menu"?t.indexOf(B("fly")):0),a==="enter"){t[e]?.click();return}if(["plus","minus"].includes(a)&&["range","select-one"].includes(t[e]?.type)){let n=t[e];n.type==="range"?a==="plus"?n.stepUp():n.stepDown():n.selectedIndex=W(n.selectedIndex+(a==="plus"?1:-1),0,n.length-1),n.dispatchEvent(new Event("input",{bubbles:!0}));return}["prev","next","minus","plus"].includes(a)&&(Se=t[(e+(["next","plus"].includes(a)?1:-1)+t.length)%t.length],Se.focus())}var Vi={KeyC:"cam",KeyT:"lock",KeyH:"eye",KeyM:"missile",KeyX:"flare",KeyV:"center",KeyZ:"reset",KeyP:"pause",Escape:"pause",Tab:"view",KeyU:"clean"};addEventListener("keydown",a=>{if(X==="menu"||X==="modal"||X==="end"){a.code==="Escape"&&X!=="menu"&&Qn();return}a.preventDefault(),we[a.code]=!0,!a.repeat&&Vi[a.code]&&cn(Vi[a.code])});addEventListener("keyup",a=>we[a.code]=!1);function hn(a,t,e,n){let i=null;a.onpointerdown=r=>{i===null&&(i=r.pointerId,a.setPointerCapture(i),t(r))},a.onpointermove=r=>{r.pointerId===i&&e(r)},a.onlostpointercapture=a.onpointercancel=a.onpointerup=r=>{i===r.pointerId&&(i=null,n(r))}}for(let a of["left","right"]){let s=function(o){let l=2*(o.clientX-i.left)/i.width-1,h=2*(o.clientY-i.top)/i.height-1,c=Math.max(1,Math.hypot(l,h));l/=c,h/=c,!n&&(Math.abs(l)+Math.abs(h)>.14||ee()-e>250)&&(n=ee()-e>250?"zoom":"look"),a==="left"?Ne={x:l,y:h}:le=n==="zoom"?{z:-h}:n?{x:l,y:h}:{},t.querySelector("i").style.transform="translate("+l*87+"%,"+h*87+"%)"},t=B(a),e,n,i,r=-1e4;hn(t,o=>{i=t.getBoundingClientRect(),e=ee(),n=null,s(o)},s,()=>{t.querySelector("i").style.transform="",a==="left"?Ne={}:(!n&&ee()-e<250&&(cn(ee()-r<380?"reset":"center"),r=ee()),le={},t.querySelector("span").textContent="LOOK")}),a==="right"&&setInterval(()=>{le.z!=null&&(t.querySelector("span").textContent="ZOOM")},100)}hn(B("gun"),()=>{nn=!0,B("gun").classList.add("down")},()=>{},()=>{nn=!1,B("gun").classList.remove("down")});function Hi(a){let t=B("power").getBoundingClientRect();L.a.power=et(1-(a.clientY-t.top)/t.height)*1.15}hn(B("power"),Hi,Hi,()=>{});hn(B("world"),a=>ae=[a.clientX,a.clientY],a=>{if(!ae||!b||X!=="fly")return;b.entryLook=!1;let t=(a.clientX-ae[0])*.004*O.look/b.zoom,e=(a.clientY-ae[1])*.004*O.look/b.zoom;b.chase?(b.orbitX+=t,b.orbitY=W(b.orbitY+e,-1.4,1.4)):(b.override||(b.zy=b.yaw,b.zp=b.pitch),b.zy+=t,b.zp=W(b.zp-e,-1.55,1.55)),b.override=1,ae=[a.clientX,a.clientY]},()=>ae=null);addEventListener("wheel",a=>{b&&X==="fly"&&(b.desired=W(b.desired*Math.exp(-a.deltaY*.0019),1,4))},{passive:!0});function qi(){Ee(),X==="fly"&&Jt("pause")}addEventListener("blur",qi);document.addEventListener("visibilitychange",()=>{document.hidden&&qi()});addEventListener("resize",()=>{Tt(),L&&ne()});function ne(){if(!Me||!L)return;let a=O.quality===1?.59:O.quality===2?1.27:Gn;!Me.gpu&&!O.quality&&(a=Math.min(a,Math.sqrt(525e3/(innerWidth*innerHeight))));let t=Me.render(L,b,{...O,...De()},innerWidth,innerHeight,a);lo(L,b,O,t,Math.round(Le),X==="replay"?Math.max(1,Math.round(It.at(-1)[0].time-L.time))+" S":null,Hn),B("lock").classList.toggle("on",L.a.lock),B("lock").textContent=L.a.lock?"UNLOCK":"LOCK",B("eye").classList.toggle("on",L.a.lock&&b.track),B("missile").classList.toggle("ready",L.a.ready>=1),B("power").querySelector("i").style.height=100*L.a.power/1.15+"%"}function Gi(a){return{...a,p:a.p.clone(),q:a.q.clone(),v:a.v.clone()}}function mo(){if(L.time-qn<1/24-1e-6)return;qn=L.time;let a=Gi(L.a),t=Gi(L.b),e=n=>({...n,p:n.p.clone(),v:n.v.clone(),a:n.a===L.a?a:t});for(It.push([{...L,a,b:t,shots:L.shots.map(e),effects:L.effects.map(e)},{...b,heading:b.heading.clone()}]);It.length>480||It[0][0].time<L.time-20;)It.shift()}var rn,an,go=0,Ot=a=>we[a]?1:0;function Yi(a){let t=(a-tn)*.001||.016,e=W(t,0,.17);tn=a;let n;try{n=Array.from(navigator.getGamepads?.()||[]).find(Boolean)}catch{}let i=X==="fly"||X==="replay",r=co.poll(n,a,!i);X==="menu"&&(B("padState").textContent=n?"CONTROLLER CONNECTED":"SOLO");for(let s of r.events)i?cn(s):po(s);if(X==="fly"){let s={roll:W((Ne.x||0)+(r.roll||0)+Ot("KeyD")-Ot("KeyA")+Ot("ArrowRight")-Ot("ArrowLeft")),pitch:W((Ne.y||0)+(r.pitch||0)+Ot("KeyS")-Ot("KeyW")+Ot("ArrowDown")-Ot("ArrowUp"))*(O.invert?-1:1),yaw:W((r.yaw||0)+Ot("KeyE")-Ot("KeyQ")),throttle:(r.throttle||0)+Ot("KeyR")-Ot("KeyF"),fire:nn||i&&r.fire||we.Space,lookX:(r.lookX||0)+(le.x||0),lookY:(r.lookY||0)+(le.y||0),zoom:(r.zoom||0)+(le.z||0)};for(we.ShiftLeft&&(L.a.power=1.15),$e+=e;$e>=1/120;)L.step(1/120,s),$e-=1/120;if(b.entryLook){if(L.a.lock||b.chase||s.lookX||s.lookY||s.zoom||s.roll||s.pitch||s.fire)b.entryLook=!1,!L.a.lock&&!s.lookX&&!s.lookY&&b.center();else if(L.time>.37){let o=et(1-(L.time-.37)/1.16);o=o*o*(3-2*o),b.zy=.41*o,b.zp=.48*o,o||(b.entryLook=!1)}}b.step(L,s,O,e);for(let[o,l]of L.events)O.sound&&je.event(o,l);L.events.length=0,mo(),ne(),Le=Le*.94+.06/Math.max(.004,t),++go%16===0&&(Gn=W(Gn+(Le<44?-.085:Le>56?.04:0),Me.gpu?.68:.49,Math.min(1.36,devicePixelRatio))),L.outcome&&(an=L,rn=b,Yn())}else if(X==="replay"){for(Xn+=e;ye<It.length&&It[ye][0].time-It[0][0].time<Xn-.03;)ye++;if(ye>=It.length)L=an,b=rn,ne(),Yn(!1);else{let s=It[ye];L=s[0];let o=b.chase;b=Object.assign(new Ie,s[1]),b.chase=o,ne()}}je.run(L,b?.chase,X==="fly"&&O.sound),requestAnimationFrame(Yi)}Tt();requestAnimationFrame(Yi);Oi(B("world")).then(a=>{Me=a,Jn=!0,Tt(),en&&be()}).catch(a=>{throw B("load").textContent="Flight unavailable \xB7 reload",a});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
