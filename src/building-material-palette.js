import * as THREE from 'three'
export const BUILDING_PALETTE_SIZE=256,BUILDING_PALETTE_LAYERS=6
export const BUILDING_PALETTE_URL='scenery/building-palette.rgba.gz'

// Local texture pack, not a geographical data source. One fetch is sufficient
// for every plaster, stone, brick, timber and roof decorative material.
export function createBuildingPalette(fetcher=globalThis.fetch){
 const n=BUILDING_PALETTE_SIZE,d=BUILDING_PALETTE_LAYERS
 const bytes=new Uint8Array(n*n*d*4).fill(128)
 const texture=new THREE.DataArrayTexture(bytes,n,n,d)
 texture.name='Original-color CC0 architectural scan palette'
 texture.colorSpace=THREE.SRGBColorSpace
 texture.wrapS=texture.wrapT=THREE.RepeatWrapping
 texture.magFilter=THREE.LinearFilter;texture.minFilter=THREE.LinearMipmapLinearFilter
 texture.generateMipmaps=true;texture.needsUpdate=true
 const uniforms={buildingPalette:{value:texture},buildingPaletteReady:{value:0}}
 const controller=new AbortController()
 let settled=false,disposed=false
 const timeout=setTimeout(()=>{controller.abort();settled=true},8000)
 ;(async()=>{
  try{
   const r=await fetcher(BUILDING_PALETTE_URL,{signal:controller.signal})
   if(!r.ok)throw Error('building palette unavailable')
   let data=await r.arrayBuffer()
   if(data.byteLength!==bytes.length)data=await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
   if(data.byteLength!==bytes.length)throw Error('building palette wrong size')
   if(disposed||settled)return
   bytes.set(new Uint8Array(data));texture.needsUpdate=true;uniforms.buildingPaletteReady.value=1
  }catch{}finally{clearTimeout(timeout);settled=true}
 })()
 return {uniforms,ready:()=>settled,dispose(){disposed=true;clearTimeout(timeout);controller.abort();texture.dispose()}}
}

export const BUILDING_PALETTE_GLSL=`
 uniform highp sampler2DArray buildingPalette;
 uniform float buildingPaletteReady;

 float wallMaterialSelector(vec2 p){
  // A broad illustrative material palette, not classification of real
  // buildings. Continuous variation avoids per-triangle color bands.
  return clamp(3.99*(.5+.25*sin(p.x*.023+p.y*.019)+.24*cos(p.x*.011-p.y*.031)),0.,3.99);
 }
 vec3 architectureSample(vec2 uv,vec2 dx,vec2 dy,float material){
  float scale=material<.5?2.4:material<1.5?2.:material<2.5?2.4:material<3.5?1.7:material<4.5?2.2:2.6;
  vec4 t=textureGrad(buildingPalette,vec3(uv/scale,material),dx/scale,dy/scale);
  // Keep photographed material structure while grading the decorative
  // palette towards distinct chalk/lime, limestone, weathered timber,
  // brick, slate-blue and warm terracotta finishes.
  vec3 graded=t.rgb;
  if(material<.5)graded=mix(graded,vec3(.59,.52,.42)*(.72+.65*sqrt(dot(graded,vec3(.2126,.7152,.0722)))),.62);
  else if(material<1.5)graded*=vec3(1.10,1.055,1.00);
  else if(material<2.5)graded*=vec3(1.06,.97,.92);
  else if(material<3.5)graded*=vec3(.98,.56,.35);
  else if(material<4.5)graded*=vec3(.49,.65,.90);
  else graded*=vec3(.97,.49,.26);
  return graded*clamp(.76+.48*t.a,.79,1.21);
 }
 vec3 scanFacadePalette(vec3 base,vec2 uv,vec2 p,float footprint,float roof){
  float fade=buildingPaletteReady*(1.-smoothstep(.7,3.0,footprint));
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  if(fade<.0001||roof>.999)return base;
  float selector=wallMaterialSelector(p),layer=floor(selector),blend=smoothstep(.79,.99,fract(selector));
  vec3 chosen=architectureSample(uv,dx,dy,layer);
  if(blend>.001&&layer<3.)chosen=mix(chosen,architectureSample(uv,dx,dy,layer+1.),blend);
  // Keep a portion of the coherent base paint palette, but expose the
  // original albedo colors and material-specific shapes at near distances.
  float warmth=.92+.17*sin(p.x*.012-p.y*.011);
  vec3 photocolor=chosen*vec3(warmth,1.,1.03)*1.18;
  // Keep the broad decorative walls lively in daylight without turning the
  // photographed stone/wood detail into a flat chalk-white overlay.
  return mix(base,mix(base*.78,photocolor,.85),fade);
 }
 vec3 scanRoofPalette(vec3 base,vec2 uv,vec2 p,float footprint,float faceY,float roof){
  float fade=buildingPaletteReady*(1.-smoothstep(.64,2.8,footprint));
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  // Keep the original flat-roof treatment at long range and on true flat roofs;
  // decorative slate or terracotta are assigned to sloping roof surfaces.
  fade*=1.-smoothstep(.965,.995,faceY);
  if(fade<.0001||roof<.001)return base;
  float style=smoothstep(.42,.63,.5+.26*sin(p.x*.019-p.y*.016)+.21*cos(p.x*.011+p.y*.023));
  vec3 color;
  if(style>.04&&style<.96)color=mix(architectureSample(uv,dx,dy,4.),architectureSample(uv,dx,dy,5.),style);
  else color=architectureSample(uv,dx,dy,style<.5?4.:5.);
  return mix(base,mix(base*.7,color,.89),fade);
 }
`
