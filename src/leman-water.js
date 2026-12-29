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
  return {texture,uniforms:{lemanMask:{value:texture},lemanBounds:{value:new THREE.Vector4(...bounds)},lemanTime:{value:0}}}
}
// Uniform lake treatment is applied after satellite color and underlying surface lighting.
// No per-tile color or normal enters deep water; feathering preserves the true shoreline.
export const LEMAN_WATER_GLSL=`
uniform sampler2D lemanMask;
uniform vec4 lemanBounds;
uniform float lemanTime;
vec3 lemanWaterColor(vec3 base,vec3 ws,vec3 eye){
  vec2 uv=(ws.xz-lemanBounds.xy)/lemanBounds.zw;
  if(any(lessThanEqual(uv,vec2(0.)))||any(greaterThanEqual(uv,vec2(1.))))return base;
  float edge=texture(lemanMask,uv).r;
  if(edge<=.005)return base;
  float cover=smoothstep(.02,.86,edge);
  float shore=1.-smoothstep(.58,.99,edge);
  vec3 viewDir=normalize(eye-ws);
  float fresnel=.035+.78*pow(1.-clamp(viewDir.y,0.,1.),4.);
  // Analytic low-amplitude ripples use metre-scale coordinates and fade with distance.
  vec2 p=ws.xz;
  float phase1=dot(p,vec2(.103,.071))+lemanTime*1.14;
  float phase2=dot(p,vec2(-.047,.139))-lemanTime*.74;
  float waves=(sin(phase1)+.55*sin(phase2))*.012
    *(1.-smoothstep(1200.,6500.,length(eye-ws)));
  float broad=sin(dot(p,vec2(.0016,.0021)))*sin(dot(p,vec2(-.0011,.0031)));
  vec3 deep=vec3(.023,.080,.126)*(1.+.045*broad+waves);
  vec3 shallows=vec3(.035,.144,.162);
  vec3 reflectedSky=vec3(.095,.205,.315);
  vec3 water=mix(mix(deep,shallows,shore*.7),reflectedSky,fresnel);
  return mix(base,water,cover);
}
`
