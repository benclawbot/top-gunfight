import * as THREE from 'three'
import {createBuildingPalette} from './building-material-palette.js'
export const SIZE=512, LAYERS=4
// Keep the unchanged V29 material as a zero-request A/B and fallback path.
export function useScannedScenery(search=''){
 return new URLSearchParams(search).get('scenery')!=='baseline'
}
// A single compact, shared local visual-detail atlas (not geographic imagery).
// Four mipmapped layers: gravel, rock, weathered plaster, terracotta.
export function createScannedScenery(fetcher=globalThis.fetch){
 const buildingPalette=createBuildingPalette(fetcher)
 const count=SIZE*SIZE*LAYERS*4
 const bytes=new Uint8Array(count).fill(128)
 const texture=new THREE.DataArrayTexture(bytes,SIZE,SIZE,LAYERS)
 texture.wrapS=texture.wrapT=THREE.RepeatWrapping
 texture.magFilter=THREE.LinearFilter;texture.minFilter=THREE.LinearMipmapLinearFilter
 texture.generateMipmaps=true;texture.needsUpdate=true
 const uniforms={scannedSurfaces:{value:texture},scannedStrength:{value:0}}
 let settled=false,disposed=false
 const controller=new AbortController()
 const timeout=setTimeout(()=>{controller.abort();settled=true},8000)
 const layerBytes=SIZE*SIZE*4
 const load=async i=>{
  const r=await fetcher('scenery/scanned-'+i+'.rgba.gz',{signal:controller.signal})
  if(!r.ok)throw Error('scenery detail unavailable')
  let data=await r.arrayBuffer()
  if(data.byteLength!==layerBytes){const stream=new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'));data=await new Response(stream).arrayBuffer()}
  if(data.byteLength!==layerBytes)throw Error('scenery detail wrong size')
  return new Uint8Array(data)
 }
 Promise.all(Array.from({length:LAYERS},(_,i)=>load(i))).then(layers=>{
  if(disposed||settled)return
  for(let i=0;i<LAYERS;i++)bytes.set(layers[i],i*layerBytes)
  texture.needsUpdate=true;uniforms.scannedStrength.value=1
 }).catch(()=>{}).finally(()=>{clearTimeout(timeout);settled=true})
 return {uniforms,buildingPalette,ready:()=>settled&&buildingPalette.ready(),dispose(){disposed=true;clearTimeout(timeout);controller.abort();texture.dispose();buildingPalette.dispose()}}
}
export function detailWeight(footprint,inner,outer){return 1-THREE.MathUtils.smoothstep(footprint,inner,outer)}
// Inherit the base colour and only introduce independently sampled finer detail
// as its projected footprint becomes resolvable. Mote-inspired visual method;
// no splat geometry, WebGPU, geospatial, simulation or physics dependency.
export const SCANNED_GLSL=`
 uniform highp sampler2DArray scannedSurfaces;
 uniform float scannedStrength;
 float scanWeight(float footprint,float nearFootprint,float farFootprint){
  return scannedStrength*(1.-smoothstep(nearFootprint,farFootprint,footprint));
 }
 float scanDetail(vec2 uv,float layer,float weight){
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  if(weight<=.0001)return 1.;
  vec3 s=textureGrad(scannedSurfaces,vec3(uv,layer),dx,dy).rgb;
  float tone=.48+1.04*s.r;
  float relief=clamp(1.+dot(s.gb-.5,vec2(.24,-.31)),.78,1.22);
  return mix(1.,tone*relief,weight);
 }
 vec3 scannedGround(vec3 base, vec3 world){
  vec3 dX=dFdx(world),dY=dFdy(world);
  float footprint=max(length(dX),length(dY));
  float weight=scanWeight(footprint,.32,1.7);
  vec3 face=normalize(cross(dX,dY));
  // Broad photo colour is authoritative; small rock microdetail is illustrative.
  float slope=1.-abs(face.y);
  float gravel=scanDetail(world.xz/1.5,0.,weight*.82);
  float rock=scanDetail(world.xz/7.,1.,weight*.9);
  return base*mix(gravel,rock,smoothstep(.15,.62,slope));
 }
`
