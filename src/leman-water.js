// A shared, geographically registered surface for the whole cross-border lake.
// This is a visual treatment only; terrain meshes, heights and input remain unchanged.
import * as THREE from 'three'
import { lemanMaskInfo, lemanMaskRLE } from './leman-mask-data.js'
export {lemanMaskInfo}

export function decodeLemanMask(){
  const bytes=atob(lemanMaskRLE)
  const {width,height}=lemanMaskInfo
  const data=new Uint8Array(width*height)
  let offset=0
  for(let i=0;i<bytes.length;i+=3){
    const count=bytes.charCodeAt(i)+256*bytes.charCodeAt(i+1)
    if(!count||offset+count>data.length)throw Error('Invalid Léman shoreline mask')
    data.fill(bytes.charCodeAt(i+2),offset,offset+count);offset+=count
  }
  if(offset!==data.length)throw Error('Incomplete Léman shoreline mask')
  return data
}
export function makeLemanWater(){
  const {width,height,bounds}=lemanMaskInfo
  const texture=new THREE.DataTexture(decodeLemanMask(),width,height,THREE.RedFormat)
  texture.colorSpace=THREE.NoColorSpace
  texture.flipY=false
  texture.minFilter=THREE.LinearMipmapLinearFilter
  texture.magFilter=THREE.LinearFilter
  texture.generateMipmaps=true
  texture.needsUpdate=true
  // Periodic central differences give two correlated slopes. Mipmaps
  // integrate subpixel chop instead of letting highlights flicker at speed.
  const size=256, heights=new Float32Array(size*size)
  let seed=517
  for(let i=0;i<heights.length;i++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    heights[i]=seed/4294967296
  }
  const at=(x,y)=>heights[(x&255)+256*(y&255)]
  const slopes=new Uint8Array(size*size*2)
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const i=2*(x+size*y)
    slopes[i]=Math.round(127.5*(1+at(x+1,y)-at(x-1,y)))
    slopes[i+1]=Math.round(127.5*(1+at(x,y+1)-at(x,y-1)))
  }
  const waves=new THREE.DataTexture(slopes,size,size,THREE.RGFormat)
  waves.wrapS=waves.wrapT=THREE.RepeatWrapping
  waves.magFilter=THREE.LinearFilter
  waves.minFilter=THREE.LinearMipmapLinearFilter
  waves.generateMipmaps=waves.needsUpdate=true
  return {texture,waves,uniforms:{lemanSlopes:{value:waves},lemanMask:{value:texture},lemanBounds:{value:new THREE.Vector4(...bounds)},lemanTime:{value:0}}}
}
// Uniform lake treatment is applied after satellite color and underlying surface lighting.
// No per-tile color or normal enters deep water; feathering preserves the true shoreline.
export const LEMAN_WATER_GLSL=`
uniform sampler2D lemanMask,lemanSlopes,lemanSky;
vec2 lakeSlope(vec2 p){
  return texture(lemanSlopes,p/256.).rg*2.-1.;
}
uniform vec4 lemanBounds;
uniform float lemanTime;
vec3 lemanWaterColor(vec3 base,vec3 ws,vec3 eye){
  vec2 dx=dFdx(ws.xz),dy=dFdy(ws.xz);
  vec2 uv=(ws.xz-lemanBounds.xy)/lemanBounds.zw;
  if(any(lessThanEqual(uv,vec2(0.)))||any(greaterThanEqual(uv,vec2(1.))))return base;
  float edge=texture(lemanMask,uv).r;
  if(edge<=.005)return base;
  float cover=smoothstep(.02,.86,edge);
  vec3 V=normalize(eye-ws);
  vec3 up=normalize(vec3(ws.x,6371000.,ws.z));
  mat2 wind=mat2(.8,-.6,.6,.8);
  vec2 p=wind*ws.xz;
  float t=lemanTime;
  vec2 gust=lakeSlope(p/vec2(145.,330.)+vec2(.021*t,0.));
  vec2 q=p+gust*12.;
  vec2 s=lakeSlope(q/vec2(19.,54.)-vec2(.22*t,0.))*.085;
  s+=lakeSlope(q/vec2(4.1,13.)-vec2(.71*t,.04*t))*.14;
  s+=lakeSlope(wind*q/vec2(1.25,2.85)-vec2(1.27*t,.31*t))*.145;
  s+=lakeSlope(q/vec2(.32,.83)-vec2(2.3*t,-.24*t))*.11;
  // Lake surface: directional, low-amplitude long waves beneath the
  // existing mipmapped micro ripples. The registered shore stays untouched.
  float phaseA=dot(p,vec2(.39,.10))-.91*t;
  float phaseB=dot(p,vec2(.79,-.31))-1.41*t;
  vec2 px=wind*dx,py=wind*dy;
  float filterA=1.-smoothstep(.55,2.8,abs(dot(px,vec2(.39,.10)))+abs(dot(py,vec2(.39,.10))));
  float filterB=1.-smoothstep(.55,2.8,abs(dot(px,vec2(.79,-.31)))+abs(dot(py,vec2(.79,-.31))));
  s+=vec2(.12,.03)*sin(phaseA)*filterA;
  s+=vec2(.076,-.03)*sin(phaseB)*filterB;
  s=(s*vec2(1.,.64)*(1.+.56*gust.x))*wind;
  vec3 N=normalize(up+vec3(s.x,0.,s.y));
  vec3 R=reflect(-V,N);
  float facing=clamp(dot(N,V),0.,1.);
  float fresnel=.021+.78*pow(1.-facing,5.);
  vec3 sky=visualSkyBase(R,lemanSky,ws.y);
  vec3 reflected=mix(vec3(.045,.103,.132)*mix(.10,1.,skyDay()),sky*sky,smoothstep(-.06,.14,dot(R,up)));
  float shallow=1.-smoothstep(.52,.995,textureLod(lemanMask,uv,3.2).r);
  vec3 body=mix(vec3(.006,.059,.088),vec3(.028,.22,.205),shallow);
  body*= (1.+.25*gust.y+.7*s.x)*mix(.065,1.,skyDay());
  body=mix(body,vec3(dot(body,vec3(.22,.65,.13))),.13);
  float sun=clamp(dot(R,normalize(visualSun)),0.,1.);
  float sparkle=pow(sun,950.)*3.8+pow(sun,90.)*.19;
  vec3 water=mix(body,reflected,fresnel)+vec3(1.,.91,.73)*sparkle*sunDirect();
  return mix(base,water,cover);
}
`
