import {test} from 'node:test'
import assert from 'node:assert/strict'
import { TilesRenderer } from '3d-tiles-renderer/three'
import { PriorityQueue } from '3d-tiles-renderer/core'
import { createSwissStreaming, FrameLaunchQueue } from '../src/swiss-streaming.js'

// Native scheduling hooks on the actual installed package. Keep timing
// injectable to make concurrency, priorities and cancel semantics reproducible.
let handles=new Map(),rafId=0
globalThis.requestAnimationFrame=fn=>{handles.set(++rafId,fn);return rafId}
globalThis.cancelAnimationFrame=id=>handles.delete(id)
const tick=async()=>{for(let i=0;i<20;i++)await Promise.resolve();const list=[...handles.values()];handles.clear();for(const cb of list)cb(0)
 // Promise resolve/reject wrappers and native queue completion chains.
 for(let i=0;i<20;i++)await Promise.resolve()
}
const mkTile=(renderer,index,{visible=true,used=true,error=20,distance=500,parent=null}={})=>({
 parent,content:{uri:'test'+index},index,priority:0,internal:{renderer,hasUnrenderableContent:false,depthFromRenderedParent:1},
 traversal:{used,inFrustum:visible,error,distanceFromCamera:distance},
})
function setup(mobile=false){
 const ctl=createSwissStreaming({mobile,clock:()=>0}),terrain=new TilesRenderer('https://example.org/terrain.json'),b=new TilesRenderer('https://example.org/buildings.json'),ve=new TilesRenderer('https://example.org/trees.json'),imagery={downloadQueue:null},plugin={processQueue:null}
 ctl.bindTiles(terrain,'terrain');ctl.bindTiles(b,'building');ctl.bindTiles(ve,'vegetation');ctl.bindImagery(imagery,plugin)
 return {ctl,terrain,b,ve,imagery,plugin}
}
test('one per-frame launch despite immediate completions; preserve priority and cancellation',async()=>{
 const q=new FrameLaunchQueue({maxJobs:4,starts:1,priority:(a,b)=>a-b})
 let order=[]
 const all=[1,2,3,4,5].map(n=>q.add(n,x=>{order.push(x);return x}))
 const canceled=assert.rejects(all[4],{name:'AbortError'});q.remove(5)
 for(let i=0;i<4;i++){
  q.beginFrame(i,1);await tick()
  assert.equal(order.length,i+1)
  q.tryRunJobs();await tick();assert.equal(order.length,i+1)
 }
 assert.deepEqual(order,[4,3,2,1]);assert.deepEqual(await Promise.all(all.slice(0,4)),[1,2,3,4]);await canceled
})
test('separate visual channels own actual tiles renderer caches/queues; no default global mutation',()=>{
 const {ctl,terrain,b,ve,imagery,plugin}=setup()
 assert.notEqual(terrain.lruCache,b.lruCache)
 assert.equal(terrain.lruCache,ve.lruCache)
 assert.equal(terrain.lruCache,ctl.cache)
 assert.equal(ctl.cache.maxBytesSize+b.lruCache.maxBytesSize,304*2**20)
 assert.equal(ctl.cache.maxSize+b.lruCache.maxSize,1900)
 assert.equal(terrain.downloadQueue.maxJobsPerOrigin,8)
 assert.equal(b.downloadQueue.maxJobsPerOrigin,2)
 assert.equal(ve.downloadQueue.maxJobsPerOrigin,1)
 assert.equal(imagery.downloadQueue.maxJobsPerOrigin,8)
 assert.notEqual(b.downloadQueue,ve.downloadQueue)
 assert.notEqual(terrain.downloadQueue,b.downloadQueue)
 assert.notEqual(plugin.processQueue,terrain.parseQueue)
 assert.equal(terrain.parseQueue.maxJobs,2)
 assert.equal(b.parseQueue.maxJobs,1)
 assert.equal(ctl.dracoWorkers,2)
 // Built-in Fade plugin uses the real material manager, registration only
 // concerns detail meshes; no terrain shader/transparency changes.
 assert.ok(b.plugins.find(p=>p.name==='FADE_TILES_PLUGIN'))
 assert.ok(ve.plugins.find(p=>p.name==='FADE_TILES_PLUGIN'))
 assert.ok(!terrain.plugins.some(p=>p.name==='FADE_TILES_PLUGIN'))
 const m=setup(true)
 assert.equal(m.ctl.cache.maxBytesSize,174*2**20)
 assert.equal(m.terrain.lruCache,m.b.lruCache);assert.equal(m.b.lruCache,m.ve.lruCache)
 assert.equal(m.b.downloadQueue,m.ve.downloadQueue);assert.equal(m.b.parseQueue,m.ve.parseQueue)
 assert.equal(m.ctl.dracoWorkers,1)
 assert.equal(m.terrain.parseQueue.maxJobs,1)
 assert.equal(m.terrain.downloadQueue.maxJobsPerOrigin,5)
 assert.notEqual(m.ctl.cache,ctl.cache)
})
test('partial decode backlog stays bounded, prioritization re-evaluates visible work',async()=>{
 const {ctl,terrain,b,plugin}=setup()
 let finish=[],order=[]
 const all=[]
 for(let n=0;n<6;n++)all.push(terrain.parseQueue.add(mkTile(terrain,n,{visible:n===5,error:n===5?100:20}),tile=>new Promise(r=>{order.push(tile.index);finish.push(r)})))
 ctl.beginFrame(16.7);await tick();assert.deepEqual(order,[5])
 ctl.beginFrame(33.4);await tick();assert.equal(order.length,2)
 ctl.beginFrame(50.1);await tick();assert.equal(order.length,2)
 finish.shift()();await tick();assert.equal(order.length,3)
 ctl.setActive(false)
 finish.splice(0).forEach(r=>r());await tick()
 assert.equal(order.length,3);assert.equal(ctl.status().active,false)
 ctl.setActive(true);ctl.beginFrame(70);await tick();assert.equal(order.length,4)
 ctl.beginFrame(90);await tick();assert.equal(order.length,5)
 finish.splice(0).forEach(r=>r());await tick()
 ctl.beginFrame(110);await tick();finish.splice(0).forEach(r=>r());await tick()
 await Promise.all(all);assert.equal(order.length,6)
})
test('slow frame feedback throttles detail but never lowers near terrain/imagery quality',async()=>{
 const {ctl,terrain,b,plugin}=setup()
 let t=0,d=0,im=0,frames=0
 const all=[]
 for(let n=0;n<100;n++){
  all.push(terrain.parseQueue.add(mkTile(terrain,n),()=>t++))
  all.push(b.parseQueue.add(mkTile(b,n),()=>d++))
  all.push(plugin.processQueue.add({tile:mkTile(terrain,n)},()=>im++))
 }
 for(let n=1;n<=28;n++){ctl.beginFrame(n*44);await tick()}
 assert.ok(ctl.status().pressured)
 assert.equal(t,28);assert.equal(im,28);assert.ok(d<18&&d>=8,JSON.stringify(ctl.status()))
 // Recovery: pressure releases rather than sticking at low LOD forever.
 for(let n=1;n<=40;n++){ctl.beginFrame(28*44+n*16);await tick()}
 assert.equal(ctl.status().pressured,false)
 assert.equal(t,68);assert.equal(im,68)
 const before=d,extra=5
 for(let n=1;n<=extra;n++){ctl.beginFrame(28*44+40*16+n*16);await tick()}
 assert.equal(d,before+extra)
 for(let n=1;n<=100;n++){ctl.beginFrame(2000+n*16);await tick()}
 await Promise.all(all)
 assert.equal(t,100);assert.equal(im,100);assert.equal(d,100)
})

test('native detail LOD fade preserves existing shader hook/opaque depth and has measured 240ms progression',async()=>{
 const THREE=await import('three')
 const {b,terrain,ctl}=setup()
 const fade=b.getPluginByName('FADE_TILES_PLUGIN')
 assert.ok(fade);assert.equal(fade.fadeDuration,240);assert.equal(fade.maximumFadeOutTiles,24)
 let now=1000
 const original=Object.getOwnPropertyDescriptor(performance,'now')
 Object.defineProperty(performance,'now',{value:()=>now,configurable:true})
 try{
  let hookCalls=0
  const mat=new THREE.MeshStandardMaterial({transparent:false,depthTest:true,depthWrite:true})
  mat.onBeforeCompile=shader=>{hookCalls++;shader.uniforms.originalVisualHook={value:42}}
  const geo=new THREE.BoxGeometry(1,1,1)
  const scene=new THREE.Group().add(new THREE.Mesh(geo,mat))
  const fake=mkTile(b,123);fake.traversal.wasSetActive=true;fake.traversal.wasInFrustum=true
  fake.engineData={scene};
  fade.prepareTileScene(scene)
  fade._updateAfter() // initialize the actual library's visual frame timer
  fade.setTileVisible(fake,true)
  let prev=-1
  for(const age of [16,60,120,180,239]){
    now=1000+age;fade._updateAfter()
    const sh={uniforms:{},vertexShader:THREE.ShaderLib.standard.vertexShader,fragmentShader:THREE.ShaderLib.standard.fragmentShader}
    mat.onBeforeCompile(sh)
    assert.equal(sh.uniforms.originalVisualHook.value,42)
    assert.ok(sh.fragmentShader.includes('discard;')&&sh.fragmentShader.includes('bayerDither4x4'))
    assert.equal(mat.transparent,false);assert.equal(mat.depthWrite,true);assert.equal(mat.depthTest,true)
    assert.ok(sh.uniforms.fadeIn.value>prev);assert.ok(Math.abs(sh.uniforms.fadeIn.value-age/240)<1e-6)
    assert.equal(mat.defines.FEATURE_FADE,1)
    prev=sh.uniforms.fadeIn.value
  }
  now=1240.1;fade._updateAfter();assert.equal(fade.fadingTiles,0);assert.equal(mat.defines.FEATURE_FADE,0)
  assert.equal(hookCalls,5);assert.equal(terrain.getPluginByName('FADE_TILES_PLUGIN'),null)
  geo.dispose();mat.dispose()
 }finally{
  if(original)Object.defineProperty(performance,'now',original)
  else delete performance.now
  ctl.setActive(false)
 }
})

test('V23 native material and fade durations remain configurable without duplicate fades',()=>{
 const ctl=createSwissStreaming({clock:()=>0})
 const houses=new TilesRenderer('https://example.invalid/buildings.json')
 const trees=new TilesRenderer('https://example.invalid/vegetation.json')
 ctl.bindTiles(houses,'detail',800);ctl.bindTiles(trees,'detail',1250)
 assert.equal(houses.getPluginByName('FADE_TILES_PLUGIN').fadeDuration,800)
 assert.equal(trees.getPluginByName('FADE_TILES_PLUGIN').fadeDuration,1250)
 assert.equal(houses.plugins.filter(p=>p.name==='FADE_TILES_PLUGIN').length,1)
 assert.equal(houses.getPluginByName('FADE_TILES_PLUGIN').maximumFadeOutTiles,24)
 assert.equal(houses.maxTilesProcessed,70)
})

test('desktop building cache remains usable while a saturated foliage/terrain cache refuses more entries',()=>{
 const {ctl,b,ve}=setup()
 const prev=ve.lruCache.maxSize
 ve.lruCache.maxSize=1
 const fake={}
 assert.equal(ve.lruCache.add(fake,()=>{}),true)
 assert.equal(ve.lruCache.isFull(),true)
 assert.equal(ve.lruCache.add({},()=>{}),false)
 assert.equal(b.lruCache.isFull(),false)
 assert.equal(b.lruCache.add({},()=>{}),true)
 ve.lruCache.maxSize=prev
 assert.equal(ctl.status().cacheTiles,2)
})
test('desktop both decorative backlogs make progress without exceeding one decode admission per frame',async()=>{
 const {ctl,b,ve}=setup()
 let order=[],pending=[]
 for(let n=0;n<10;n++){
  pending.push(b.parseQueue.add(mkTile(b,n),()=>order.push('building')))
  pending.push(ve.parseQueue.add(mkTile(ve,n),()=>order.push('vegetation')))
 }
 for(let i=1;i<=20;i++){
  let previous=order.length;ctl.beginFrame(16.67*i);await tick()
  assert.equal(order.length-previous,1,'combined detail decode admission cap')
 }
 await Promise.all(pending)
 assert.equal(order.filter(x=>x==='building').length,10)
 assert.equal(order.filter(x=>x==='vegetation').length,10)
 assert(order.slice(0,4).includes('building')&&order.slice(0,4).includes('vegetation'))
})

test('each granted scenery decode starts before the next RAF can revoke it',async()=>{
 const {ctl,b,ve}=setup()
 const started=[]
 for(const tiles of [b,ve])tiles.parseQueue.add(mkTile(tiles,0),()=>started.push(tiles))
 for(let frame=1;frame<=2;frame++){
  ctl.beginFrame(frame*16)
  // Drain only microtasks. Deferred RAF callbacks can run after the next game loop.
  for(let i=0;i<12;i++)await Promise.resolve()
  assert.equal(started.length,frame)
 }
 assert.ok(started.includes(b))
 assert.ok(started.includes(ve))
 await tick()
})
