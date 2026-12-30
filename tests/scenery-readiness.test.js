import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createSceneryGate,visualBusy,sceneryLayerSettled,beginVisualFence} from '../src/scenery-readiness.js'
import {sceneryRanges,sceneryFade,sceneryDistanceGLSL,dressScenery} from '../src/swiss-scenery.js'
import * as THREE from 'three'
import {readFileSync} from 'node:fs'
const ready={covered:true,terrainSettled:true,detailsSettled:true,photosSettled:true,frameRendered:true,signature:'complete'}
test('never reveal floating/incomplete scenery on timeout or first tile',()=>{
 const gate=createSceneryGate({settleMs:650,timeoutMs:60000})
 gate.reset(0)
 for(const field of ['covered','terrainSettled','detailsSettled','photosSettled','frameRendered']){
  assert.equal(gate.update(61000,{...ready,[field]:false}).settled,false)
  assert.equal(gate.update(61000,{...ready,[field]:false}).timedOut,true)
 }
 assert.equal(gate.update(62000,ready).settled,false)
 assert.equal(gate.update(62649,ready).settled,false)
 assert.equal(gate.update(62650,ready).settled,true)
})
test('stability resets on a changed tile set and on a new preparation',()=>{
 const gate=createSceneryGate({settleMs:650});gate.reset(0)
 gate.update(0,{...ready,signature:'A'})
 assert.equal(gate.update(650,{...ready,signature:'B'}).settled,false)
 assert.equal(gate.update(1299,{...ready,signature:'B'}).settled,false)
 assert.equal(gate.update(1300,{...ready,signature:'B'}).settled,true)
 gate.reset(2000);assert.equal(gate.update(2000,ready).settled,false)
})
test('empty resolved valleys are valid, but unresolved or busy layers are not',()=>{
 assert.equal(sceneryLayerSettled(null),true)
 assert.equal(sceneryLayerSettled({root:null,stats:{}}),false)
 assert.equal(sceneryLayerSettled({root:{},stats:{downloading:1}}),false)
 assert.equal(sceneryLayerSettled({root:{},stats:{queued:0,downloading:0,parsing:0}}),true)
 assert.equal(visualBusy({stats:{queued:7,downloading:2,parsing:1}}),10)
})
test('nonblocking graphics fence waits on the completed display frame and disposes once',()=>{
 const calls=[];let state=11
 const gl={SYNC_GPU_COMMANDS_COMPLETE:1,WAIT_FAILED:12,ALREADY_SIGNALED:13,CONDITION_SATISFIED:14,
 fenceSync(...a){calls.push(['fence',...a]);return{}},flush(){calls.push(['flush'])},
 clientWaitSync(_sync,flags,timeout){calls.push(['poll',flags,timeout]);return state},
 deleteSync(){calls.push(['delete'])}}
 const f=beginVisualFence({getContext:()=>gl})
 assert.equal(f.poll(),false);state=14;assert.equal(f.poll(),true)
 assert.ok(calls.filter(x=>x[0]==='poll').every(x=>x[2]===0))
 f.dispose();f.dispose();assert.equal(calls.filter(x=>x[0]==='delete').length,1)
})
test('stable distance fade preserves close detail, gradually disappears before cutoff',()=>{
 for(const forest of [false,true]){
  const [start,end]=forest?sceneryRanges.vegetation:sceneryRanges.building
  assert.equal(sceneryFade(start-1,forest),1);assert.equal(sceneryFade((start+end)/2,forest),.5);assert.equal(sceneryFade(end,forest),0)
  assert.match(sceneryDistanceGLSL(forest),/discard;/)
  const mesh=new THREE.Mesh(new THREE.BoxGeometry(),new THREE.MeshBasicMaterial())
  dressScenery({registerPlugin(plugin){plugin.processTileModel(mesh)}},forest)
  const shader={...THREE.ShaderLib.basic};mesh.material.onBeforeCompile(shader)
  assert.match(shader.fragmentShader,/length\(worldPoint-cameraPosition\)/)
  assert.equal(mesh.material.transparent,false);assert.equal(mesh.material.depthWrite,true)
 }
})
test('preparation renders behind the existing hangar, no clock/input bypass remains',()=>{
 const src=readFileSync(new URL('../src/main.js',import.meta.url),'utf8'),html=readFileSync(new URL('../dist/index.html',import.meta.url),'utf8'),css=readFileSync(new URL('../dist/flight.css',import.meta.url),'utf8')
 assert.match(src,/if\(s\.preparing\)\{[\s\S]*?flightModels\.render\(s,g,v,innerWidth,innerHeight\)[\s\S]*?notePreparationDraw/)
 assert.match(src,/sceneryFence=beginVisualFence\(swiss.renderer\)/)
 assert.match(src,/\$\('skipTiles'\)\.onclick=\(\)=>home\(\)/)
 assert.doesNotMatch(src,/s\.waitUntil|skipTiles'\)\.onclick=enterSwissFlight/)
 assert.match(html,/id="skipTiles">Cancel/)
 assert.doesNotMatch(html,/Flight preparation|Fly now|id="approach"/i)
 assert.match(src,/menu'\).hidden=!warming/)
 assert.match(css,/#menu\.warming/)
})

test('rolling photo image uploads and fades actually settle before the preparation gate',async()=>{
 const {groundPhotos}=await import('../src/swiss-imagery.js')
 const {swissLocal}=await import('../src/switzerland.js')
 const previous={document:globalThis.document,fetch:globalThis.fetch,bitmap:globalThis.createImageBitmap}
 const originalNow=Object.getOwnPropertyDescriptor(performance,'now')
 let now=1000
 Object.defineProperty(performance,'now',{value:()=>now,configurable:true})
 try{
  const pixels=new Uint8ClampedArray(256*256*4)
  globalThis.document={createElement:()=>({getContext:()=>({drawImage(){},getImageData(){return{data:pixels}}})})}
  globalThis.fetch=async()=>({ok:true,blob:async()=>({})})
  globalThis.createImageBitmap=async()=>({close(){}})
  const terrain=new THREE.EventDispatcher(),photo=groundPhotos(terrain,'https://example.invalid/{z}/{x}/{y}',true)
  const p=swissLocal(46.42,6.55,900),eye=new THREE.Vector3().copy(p),dir=new THREE.Vector3(0,0,1)
  photo.update(eye,dir,350)
  assert.ok(photo.status().pending>0)
  assert.equal(photo.status().settled,false)
  for(let i=0;i<180;i++)await Promise.resolve()
  now=1300;photo.update(eye,dir,350)
  assert.ok(photo.status().resident>0);assert.ok(photo.status().fading>0);assert.equal(photo.status().settled,false)
  for(let i=0;i<180;i++)await Promise.resolve()
  now=2200;photo.update(eye,dir,350)
  assert.equal(photo.status().pending,0);assert.equal(photo.status().uploading,0)
  assert.equal(photo.status().fading,0);assert.equal(photo.status().settled,true)
  photo.dispose()
 }finally{
  for(const [key,value] of Object.entries({document:previous.document,fetch:previous.fetch,createImageBitmap:previous.bitmap})){if(value===undefined)delete globalThis[key];else globalThis[key]=value}
  if(originalNow)Object.defineProperty(performance,'now',originalNow);else delete performance.now
 }
})

test('launch on stable local terrain despite background queues, never on timeout alone',()=>{
 const gate=createSceneryGate()
 const sample={...ready,terrainSettled:false,photosSettled:false,detailsSettled:false,
  localGround:true,terrainTiles:8,detailTiles:3,cockpitSettled:true,aerial:{resident:6}}
 gate.reset(0)
 assert.equal(gate.update(7200,sample).settled,false)
 assert.equal(gate.update(8000,{...sample,signature:'new detail'}).settled,true)
 for(const field of ['covered','localGround','frameRendered','terrainTiles']){
  assert.equal(gate.update(62000,{...sample,[field]:false}).settled,false)
 }
 gate.reset(0)
 const stalled={...sample,detailTiles:0,aerial:{resident:0},cockpitSettled:false}
 assert.equal(gate.update(17000,stalled).settled,false)
 assert.equal(gate.update(18000,stalled).settled,true)
 gate.reset(18001)
 assert.equal(gate.update(18002,stalled).settled,false)
})
