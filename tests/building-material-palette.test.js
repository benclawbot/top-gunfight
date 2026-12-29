import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as THREE from 'three'
import {createBuildingPalette,BUILDING_PALETTE_SIZE,BUILDING_PALETTE_LAYERS,BUILDING_PALETTE_URL} from '../src/building-material-palette.js'
import {createScannedScenery} from '../src/scanned-scenery.js'
import {dressScenery} from '../src/swiss-scenery.js'
const wait=async fn=>{for(let i=0;i<300&&!fn();i++)await new Promise(r=>setTimeout(r,5));assert.ok(fn())}
function fixtureFetch(url){
 const bytes=readFileSync('public/'+url)
 return Promise.resolve({ok:true,arrayBuffer:async()=>bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength)})
}
test('six source-colored architectural layers decode from one local bake, then enable together',async()=>{
 const requests=[]
 const pack=createBuildingPalette(url=>{requests.push(url);return fixtureFetch(url)})
 assert.equal(pack.uniforms.buildingPaletteReady.value,0)
 await wait(pack.ready)
 assert.deepEqual(requests,[BUILDING_PALETTE_URL]);assert.equal(pack.uniforms.buildingPaletteReady.value,1)
 const t=pack.uniforms.buildingPalette.value
 assert.equal(t.image.data.length,BUILDING_PALETTE_LAYERS*BUILDING_PALETTE_SIZE**2*4)
 assert.equal(t.colorSpace,THREE.SRGBColorSpace);assert.ok(t.generateMipmaps)
 assert.equal(t.minFilter,THREE.LinearMipmapLinearFilter)
 // Albedo color is genuine RGB data, not one grayscale or flat fill.
 assert.ok(t.image.data.some((c,i)=>i%4===0&&c!==t.image.data[i+1]))
 pack.dispose()
})
test('combined scenery readiness waits for the local building bake and fails back independently',async()=>{
 let release
 const paletteGate=new Promise(r=>{release=r})
 const pack=createScannedScenery(url=>url===BUILDING_PALETTE_URL?paletteGate.then(()=>({ok:false})):fixtureFetch(url))
 await wait(()=>pack.uniforms.scannedStrength.value===1)
 assert.equal(pack.ready(),false)
 release();await wait(pack.ready)
 assert.equal(pack.uniforms.scannedStrength.value,1)
 assert.equal(pack.buildingPalette.uniforms.buildingPaletteReady.value,0)
 pack.dispose()
})
test('the new shared texture applies only to existing architectural materials; no geometry change',async()=>{
 const scanned=createScannedScenery(fixtureFetch);await wait(scanned.ready)
 for(const isTree of [false,true]){
  const m=new THREE.Mesh(new THREE.BoxGeometry(),new THREE.MeshBasicMaterial())
  const before=m.geometry.attributes.position.array.slice()
  dressScenery({registerPlugin(p){p.processTileModel(m)}},isTree,scanned)
  const shader={uniforms:{},vertexShader:THREE.ShaderLib.basic.vertexShader,fragmentShader:THREE.ShaderLib.basic.fragmentShader}
  m.material.onBeforeCompile(shader)
  assert.equal(!!shader.uniforms.buildingPalette,!isTree)
  assert.equal(shader.fragmentShader.includes('scanFacadePalette'),!isTree)
  assert.deepEqual(m.geometry.attributes.position.array,before)
 }
 scanned.dispose()
})
