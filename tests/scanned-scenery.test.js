import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {SIZE,LAYERS,createScannedScenery,detailWeight} from '../src/scanned-scenery.js'
import {dressScenery} from '../src/swiss-scenery.js'
import * as THREE from 'three'
const settled=async obj=>{for(let i=0;i<200&&!obj.ready();i++)await new Promise(r=>setTimeout(r,10));assert.ok(obj.ready())}
test('all four scanned layers decode, enable atomically and stay mipmapped',async()=>{
 const obj=createScannedScenery(async url=>({ok:true,arrayBuffer:async()=>{const b=readFileSync('public/'+url);return b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)}}))
 assert.equal(obj.uniforms.scannedStrength.value,0);await settled(obj)
 assert.equal(obj.uniforms.scannedStrength.value,1)
 assert.equal(obj.uniforms.scannedSurfaces.value.image.data.byteLength,SIZE*SIZE*LAYERS*4)
 assert.ok(obj.uniforms.scannedSurfaces.value.generateMipmaps);obj.dispose()
})
test('failed or incomplete texture fetch falls back without changing base colors',async()=>{
 const obj=createScannedScenery(async ()=>({ok:false}));await settled(obj)
 assert.equal(obj.uniforms.scannedStrength.value,0);obj.dispose()
})
test('detail weight smooth and far zero',()=>{
 assert.equal(detailWeight(0,.32,1.7),1);assert.equal(detailWeight(1.7,.32,1.7),0)
 assert.ok(detailWeight(.8,.32,1.7)>detailWeight(1.2,.32,1.7))
})
test('base facade does not compile optional scan shader unless explicitly enabled',()=>{
 for(const enabled of [false,true]){
  const mesh=new THREE.Mesh(new THREE.BoxGeometry(),new THREE.MeshBasicMaterial())
  const scanned=enabled?{uniforms:{scannedStrength:{value:1}}}:null
  dressScenery({registerPlugin(p){p.processTileModel(mesh)}},false,scanned)
  const shader={...THREE.ShaderLib.basic,uniforms:{}};mesh.material.onBeforeCompile(shader)
  assert.equal(shader.fragmentShader.includes('uniform highp sampler2DArray scannedSurfaces'),enabled)
 }
})
