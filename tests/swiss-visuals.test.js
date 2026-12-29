import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import {SWISS_AIRFIELDS,swissLocal,swissTilePoint} from '../src/switzerland.js'
import {dressScenery} from '../src/swiss-scenery.js'
import {groundPhotos} from '../src/swiss-imagery.js'

test('world-to-XYZ registration stays within a pixel at all Swiss starts',()=>{
 for(const field of Object.values(SWISS_AIRFIELDS)){
  for(const h of [field.elevation,field.elevation+2400]){
   const p=swissLocal(field.lat,field.lon,h)
   const [x,y]=swissTilePoint(p,17)
   const lon=x/131072*360-180
   const lat=Math.atan(Math.sinh(Math.PI*(1-y/65536)))*180/Math.PI
   assert.ok(Math.abs(lat-field.lat)<1e-6)
   assert.ok(Math.abs(lon-field.lon)<1e-6)
  }
 }
})

test('building and vegetation tile materials use different world-space shading',()=>{
 for(const forest of [true,false]){
  const mesh=new THREE.Mesh(new THREE.BoxGeometry(),new THREE.MeshStandardMaterial())
  dressScenery({registerPlugin(plugin){plugin.processTileModel(mesh)}},forest)
  const shader={...THREE.ShaderLib.basic}
  mesh.material.onBeforeCompile(shader)
  assert.ok(shader.vertexShader.includes('worldPoint=cameraPosition'))
  assert.ok(shader.fragmentShader.includes(forest?'vec3 leaf':'vec3 shingles'))
  assert.equal(mesh.material.fog,true)
 }
})

test('photo selection follows altitude, limits concurrent requests and aborts on exit',()=>{
 const saved=globalThis.document,oldFetch=globalThis.fetch
 try{
  const calls=[]
  globalThis.document={createElement:()=>({getContext:()=>({})})}
  globalThis.fetch=(url,{signal})=>{
   calls.push({url,signal})
   return new Promise((_,reject)=>signal.addEventListener('abort',()=>reject(Error('cancelled'))))
  }
  for(const [alt,zoom] of [[150,17],[1200,16],[2700,15]]){
   calls.length=0
   const terrain=new THREE.EventDispatcher()
   const photos=groundPhotos(terrain,'https://example.invalid/{z}/{x}/{y}',false)
   const point=swissLocal(46.22,7.32,500+alt)
   photos.update(new THREE.Vector3().copy(point),new THREE.Vector3(0,0,1),alt)
   assert.ok(calls.length>0&&calls.length<=6)
   assert.ok(calls.some(c=>c.url.includes('/'+zoom+'/')))
   assert.equal(calls.some(c=>c.url.includes('/18/')),alt===150)
   assert.ok(calls.some(c=>c.url.includes('/13/')))
   if(alt===2700)assert.ok(calls.some(c=>c.url.includes('/14/')))
   photos.dispose()
   assert.ok(calls.every(c=>c.signal.aborted))
  }
 }finally{
  if(!saved)delete globalThis.document
  else globalThis.document=saved
  globalThis.fetch=oldFetch
 }
})
