import {BAKED_SWISS_GLSL,BAKED_SWISS_COLOR} from './baked-swiss-visual.js'
import * as THREE from 'three'
import {SCANNED_GLSL} from './scanned-scenery.js'
import {swissTilePoint} from './switzerland.js'

// Use a rolling window of actual orthophotos independent of the DEM's LOD.
// Sparse updates upload only the changed layers. Each slot is tagged with its
// absolute XYZ address, so stale network responses cannot texture another town.
export function groundPhotos(terrain,url,mobile,scanned,baked=null){
 const side=mobile?5:8, close=mobile?0:6, count=side*side*3+close*close
 const bytes=256*256*4
 const pixels=new Uint8Array(count*bytes)
 const tiles=new THREE.DataArrayTexture(pixels,256,256,count)
 tiles.colorSpace=THREE.SRGBColorSpace
 tiles.minFilter=THREE.LinearMipmapLinearFilter
 tiles.magFilter=THREE.LinearFilter
 tiles.generateMipmaps=true
 tiles.anisotropy=mobile?2:8
 const table=new Float32Array(count*4)
 const addresses=new THREE.DataTexture(table,count,1,THREE.RGBAFormat,THREE.FloatType)
 addresses.needsUpdate=tiles.needsUpdate=true
 const uniforms={
  swissImages:{value:tiles}, addresses:{value:addresses},
  innerScale:{value:1},photoTime:{value:0}, originXYZ:{value:new THREE.Vector3()},
  tileOrigin:{value:new THREE.Vector2()},tileU:{value:new THREE.Vector3()},tileV:{value:new THREE.Vector3()}
 }
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=256
 const ctx=canvas.getContext('2d',{willReadFrequently:true})
 const pending=new Map(),failed=new Map(),changes=new Set()
 const mod=(n,width)=>((n%width)+width)%width
 let wanted=new Map(),queued=[],lastUpload=-1,lastRequest=-1
 let paused=false,low=false
 async function load({key,x,y,z,slot}){
  const controller=new AbortController()
  pending.set(key,controller)
  let bitmap
  try{
   const path=url.replace('{z}',z).replace('{x}',x).replace('{y}',y)
   const res=await fetch(path,{signal:controller.signal,cache:'force-cache',mode:'cors'})
   if(!res.ok)throw Error('Tile unavailable')
   bitmap=await createImageBitmap(await res.blob())
   if(wanted.get(slot)!==key||paused)return
   ctx.drawImage(bitmap,0,0,256,256)
   pixels.set(ctx.getImageData(0,0,256,256).data,slot*bytes)
   table.set([x,y,performance.now()*.001,1],slot*4)
   changes.add(slot)
  }catch{
   if(!controller.signal.aborted)failed.set(key,performance.now()+30000)
  }finally{
   bitmap?.close()
   pending.delete(key)
   pump()
  }
 }
 function pump(){
  while(!paused&&queued.length&&pending.size<(mobile?3:6)){
   const next=queued.shift()
   if(!pending.has(next.key))load(next)
  }
 }
 function update(position,forward,agl){
  paused=false
  const now=performance.now()*.001
  uniforms.photoTime.value=now
  if(changes.size&&now-lastUpload>.24){
   for(const slot of changes)tiles.addLayerUpdate(slot)
   changes.clear()
   addresses.needsUpdate=tiles.needsUpdate=true
   lastUpload=now
  }
  if(now-lastRequest<.24)return
  lastRequest=now
  for(const [k,expiry] of failed)if(expiry<now*1000)failed.delete(k)
  if(agl<630)low=true
  if(agl>890)low=false
  uniforms.innerScale.value=agl>1850?4:low?.5:1
  const [u,v]=swissTilePoint(position)
  uniforms.originXYZ.value.copy(position)
  uniforms.tileOrigin.value.set(u,v)
  // The local derivative also accounts for high mountains and map convergence.
  for(const axis of ['x','y','z']){
   const p=position.clone()
   p[axis]+=10
   const [x,y]=swissTilePoint(p)
   uniforms.tileU.value[axis]=(x-u)/10
   uniforms.tileV.value[axis]=(y-v)/10
  }
  const dir=new THREE.Vector2(-forward.x,-forward.z).normalize()
  wanted=new Map();queued=[]
  // A forward regional layer fills the gap between the nearby orthophoto
  // and the coarse imagery attached to distant elevation meshes.
  for(let layer=0;layer<4;layer++){
   if(layer===2&&(!close||agl>=540))continue
   const span=layer===2?close:side
   const z=layer===3?13:layer===2?18:layer===1?(agl>1850?14:low?17:16):15,scale=2**(16-z)
   const lead=mobile?1.1:layer===3?2.8:2.25
   const cx=Math.floor(u/scale+dir.x*lead),cy=Math.floor(v/scale+dir.y*lead)
   const r=Math.floor(span/2)
   for(let i=-r;i<span-r;i++)for(let j=-r;j<span-r;j++){
    const x=cx+i,y=cy+j,key=z+'/'+x+'/'+y
    const n=2**z
    if((x+1)/n<185.9/360||x/n>190.5/360||(y+1)/n<.348||y/n>.358)continue
    const slot=mod(x,span)+span*mod(y,span)+(layer===3?2*side*side+close*close:layer*side*side)
    wanted.set(slot,key)
    if((table[4*slot]===x&&table[4*slot+1]===y)||pending.has(key)||failed.has(key))continue
    const priority=Math.hypot(i,j)+(layer===2?.3:layer===1&&agl<950?0:.9)
    queued.push({key,x,y,z,slot,priority})
   }
  }
  const active=new Set(wanted.values())
  for(const [key,controller] of pending)if(!active.has(key))controller.abort()
  queued.sort((a,b)=>a.priority-b.priority)
  pump()
 }
 const seen=new WeakSet()
 terrain.addEventListener('load-model',({scene})=>scene.traverse(node=>{
  if(!node.isMesh)return
  for(const material of [node.material].flat()){
   if(seen.has(material))continue
   seen.add(material)
   const previous=material.onBeforeCompile
   material.onBeforeCompile=function(shader,renderer){
    previous.call(this,shader,renderer)
    Object.assign(shader.uniforms,uniforms,scanned?.uniforms??{},baked?.uniforms??{})
    shader.vertexShader='varying vec3 photoPosition;\n'+shader.vertexShader.replace(
     '#include <project_vertex>', '#include <project_vertex>\n photoPosition=(modelMatrix*vec4(transformed,1.)).xyz;')
    shader.fragmentShader=(scanned?SCANNED_GLSL:'')+(baked?BAKED_SWISS_GLSL:'')+`
      uniform highp sampler2DArray swissImages;
      uniform sampler2D addresses;
      uniform vec3 originXYZ,tileU,tileV;
      uniform vec2 tileOrigin;
      uniform float photoTime,innerScale;
      varying vec3 photoPosition;
      vec3 ortho(vec3 base,vec2 offset,float scale,float layer,float amount){
       vec2 start=tileOrigin/scale;
       vec2 t=fract(start)+offset/scale;
       vec2 tile=floor(start)+floor(t);
       float span=layer==2.?6.:${side}.;
       vec2 slot=mod(tile,span);
       float index=dot(slot,vec2(1.,span))+(layer==3.?${2*side*side+close*close}.:layer*${side*side}.);
       vec4 tag=texelFetch(addresses,ivec2(int(index),0),0);
       vec2 dx=dFdx(t),dy=dFdy(t);
       if(amount<.001||tag.w<.5||any(notEqual(tag.xy,tile)))return base;
       vec3 photo=textureGrad(swissImages,vec3(fract(t),index),dx*.72,dy*.72).rgb;
       return mix(base,photo,amount*smoothstep(0.,.75,photoTime-tag.z));
      }
      `+shader.fragmentShader.replace('#include <alphamap_fragment>',`
       vec3 rel=photoPosition-originXYZ;
       float meters=length(rel.xz);
       vec2 uvPhoto=vec2(dot(rel,tileU),dot(rel,tileV));
       vec3 regional=ortho(diffuseColor.rgb,uvPhoto,8.,3.,1.-smoothstep(13500.,21600.,meters));
       vec3 middle=ortho(regional,uvPhoto,4.,1.,step(3.,innerScale)*(1.-smoothstep(6900.,10500.,meters)));
       vec3 rgbPhoto=ortho(middle,uvPhoto,2.,0.,1.-smoothstep(3650.,5400.,meters));
       diffuseColor.rgb=ortho(rgbPhoto,uvPhoto,innerScale,1.,(1.-step(3.,innerScale))*(1.-smoothstep(1420.,2370.,meters/innerScale)));
       ${baked?BAKED_SWISS_COLOR:''}
       ${scanned?'diffuseColor.rgb=scannedGround(diffuseColor.rgb,photoPosition);':''}
       ${mobile?'':'diffuseColor.rgb=ortho(diffuseColor.rgb,uvPhoto,.25,2.,1.-smoothstep(270.,510.,meters));'}
       #include <alphamap_fragment>`)
   }
   material.needsUpdate=true
  }
 }))
 function status(){
  let resident=0,unavailable=0,fading=0
  const now=performance.now()*.001
  for(const [slot,key] of wanted){
   const [,x,y]=key.split('/').map(Number)
   if(table[slot*4+3]===1&&table[slot*4]===x&&table[slot*4+1]===y){resident++;if(now-table[slot*4+2]<.75)fading++}
   else if(failed.has(key))unavailable++
  }
  return {wanted:wanted.size,resident,unavailable,fading,pending:pending.size,queued:queued.length,uploading:changes.size,
   settled: wanted.size===resident+unavailable&&!pending.size&&!queued.length&&!changes.size&&!fading}
 }
 return {update,status,retry(){failed.clear();lastRequest=-1},pause(){paused=true;queued=[];for(const controller of pending.values())controller.abort()},
  dispose(){this.pause();tiles.dispose();addresses.dispose()}}
}

