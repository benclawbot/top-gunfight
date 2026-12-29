import * as THREE from 'three'
import {FOLIAGE_SIZE,FOLIAGE_RGBA} from './foliage-pattern-data.js'

let patternTexture=null
export function getFoliagePattern(){
 if(patternTexture)return patternTexture
 const decoded=atob(FOLIAGE_RGBA),bytes=new Uint8Array(decoded.length)
 for(let i=0;i<bytes.length;i++)bytes[i]=decoded.charCodeAt(i)
 const texture=new THREE.DataTexture(bytes,FOLIAGE_SIZE,FOLIAGE_SIZE,THREE.RGBAFormat,THREE.UnsignedByteType)
 texture.name='CC0 scanned canopy and bark detail'
 texture.wrapS=texture.wrapT=THREE.RepeatWrapping
 texture.magFilter=THREE.LinearFilter;texture.minFilter=THREE.LinearMipmapLinearFilter
 texture.generateMipmaps=true;texture.needsUpdate=true
 patternTexture=texture
 return texture
}

export function isBarkMaterial(source){
 return /(?:^|[^a-z])(?:bark|trunk|wood|branch|stem)(?:[^a-z]|$)/i.test(source?.name||'')
}

export const FOLIAGE_VARYING='varying vec3 foliageNormal;\n'
export const FOLIAGE_GLSL=FOLIAGE_VARYING+`
 uniform sampler2D foliagePattern;
 uniform float foliageBark;
 // The original world-space leaf material was lit directly by its triangle
 // normal. Soften that geometric contrast and use a continuous surface
 // pattern independent of the individual triangle's coordinate orientation.
 float foliageHash(vec2 p) {
  vec3 h=fract(p.xyx*vec3(.1031,.103,.0973));
  h+=dot(h,h.yzx+33.33);
  return fract((h.x+h.y)*h.z);
 }
 float foliageCell(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(foliageHash(i),foliageHash(i+vec2(1.,0.)),f.x),
             mix(foliageHash(i+vec2(0.,1.)),foliageHash(i+vec2(1.)),f.x),f.y);
 }
 vec3 foliageColor(vec3 wPos, vec3 interpNormal){
  vec3 dx=dFdx(wPos),dy=dFdy(wPos);
  vec3 face=normalize(cross(dx,dy));
  // Use existing interpolated mesh normals if present, but do not alter
  // geometry. A flat or missing normal never dominates the broad light.
  vec3 n=length(interpNormal)>.1?normalize(interpNormal):face;
  vec3 smoothN=normalize(vec3(.10,.92,-.12)+n*.72);
  float light=.52+.67*smoothstep(-.4,.96,dot(smoothN,normalize(vec3(.754,.592,-.283))));
  light*=mix(.83,1.06,smoothstep(-.65,.75,n.y));
  float footprint=max(length(dx),length(dy));
  float nearTexture=1.-smoothstep(.65,2.4,footprint);
  vec2 projected=vec2(wPos.x+.57*wPos.z,wPos.y*.84+.47*wPos.z);
  float broad=foliageCell(wPos.xz/12.0);
  float canopy=foliageCell(wPos.xz/3.8+vec2(wPos.y*.17,-wPos.y*.08));
  vec3 leaf=mix(vec3(.019,.047,.015),vec3(.079,.149,.039),clamp(.66*broad+.34*canopy,0.,1.));
  leaf*=.8+.38*canopy;
  // Tri-planar lookup avoids stretching leaf clusters down vertical surfaces.
  // The same single shared mip chain is used for all three axes. Nothing is
  // sampled once the cluster detail is below the observable pixel footprint.
  vec3 uv=wPos/2.6;
  vec3 ux=dFdx(uv),uy=dFdy(uv);
  if(nearTexture>.0001){
   vec3 weight=abs(n);weight*=weight;weight/=max(dot(weight,vec3(1.)),.0001);
   vec3 pattern=textureGrad(foliagePattern,uv.yz,ux.yz,uy.yz).rgb*weight.x
    +textureGrad(foliagePattern,uv.xz,ux.xz,uy.xz).rgb*weight.y
    +textureGrad(foliagePattern,uv.xy,ux.xy,uy.xy).rgb*weight.z;
   // The atlas stores linear RGB derived from real leaf scans, not a green
   // synthetic pattern. Mix out fine detail at a stable pixel footprint.
   leaf=mix(leaf,pattern*(.65+.48*broad)*(.84+.25*canopy),nearTexture);
  }
  // Bark is applied only when the source material explicitly labels wood.
  vec2 buv=vec2(projected.x*.76,projected.y*.18);
  vec2 bx=dFdx(buv),by=dFdy(buv);
  if(foliageBark>.5){
   float bark=textureGrad(foliagePattern,buv,bx,by).a;
   leaf=mix(vec3(.052,.033,.019),vec3(.141,.091,.052),bark);
  }
  return leaf*light*vec3(.96,1.0,.91);
 }
`
