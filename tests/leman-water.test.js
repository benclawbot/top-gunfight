import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import { swissLocal } from '../src/switzerland.js'
import { decodeLemanMask, lemanMaskInfo as info, LEMAN_WATER_GLSL, makeLemanWater } from '../src/leman-water.js'
import { createSwissAtmosphere } from '../src/swiss-atmosphere.js'
const mask=decodeLemanMask()
const [x,z,w,h]=info.bounds
function sample(lat,lon){
  const p=swissLocal(lat,lon,372)
  const a=Math.floor((p.x-x)/w*info.width),b=Math.floor((p.z-z)/h*info.height)
  return a<0||b<0||a>=info.width||b>=info.height?0:mask[b*info.width+a]
}
test('shoreline mask spans both countries and preserves land',()=>{
  assert.equal(mask.length,info.width*info.height)
  let sum=0;for(const n of mask)sum+=n
  assert.ok(Math.abs(sum/255*w*h/mask.length/1e6-580.16)<.1)
  for(const [lat,lon] of [[46.42,6.55],[46.38,6.45],[46.45,6.62],[46.39,6.31],[46.41,6.7]])assert.equal(sample(lat,lon),255)
  for(const [lat,lon] of [[46.37,6.48],[46.52,6.63],[46.20,6.15],[46.52,6.24],[46.366,6.481]])assert.equal(sample(lat,lon),0)
  assert.ok(mask.some(v=>v>10&&v<245))
})
test('one red-channel texture, mipmapped and fixed to geographic world coordinates',()=>{
  const {texture,uniforms}=makeLemanWater()
  assert.equal(texture.format,THREE.RedFormat)
  assert.equal(texture.flipY,false)
  assert.equal(texture.generateMipmaps,true)
  assert.deepEqual(uniforms.lemanBounds.value.toArray(),info.bounds)
  assert.match(LEMAN_WATER_GLSL,/ws\.xz-lemanBounds\.xy/)
  assert.match(LEMAN_WATER_GLSL,/return mix\(base,water,cover\)/)
  const waves=uniforms.lemanSlopes.value
  assert.equal(waves.wrapS,THREE.RepeatWrapping)
  assert.equal(waves.generateMipmaps,true)
  assert.equal(waves.image.data.length,256*256*2)
  waves.dispose()
  texture.dispose()
})
test('real terrain material chains overlay, lake and shared cloud lighting; no geometry edits',()=>{
  const original=THREE.TextureLoader.prototype.load;THREE.TextureLoader.prototype.load=()=>new THREE.Texture()
  try{
    const scene=new THREE.Scene(),renderer={capabilities:{logarithmicDepthBuffer:true}},atm=createSwissAtmosphere(scene,renderer)
    const material=new THREE.MeshBasicMaterial(),mesh=new THREE.Mesh(new THREE.PlaneGeometry(),material)
    let before=false;material.onBeforeCompile=()=>before=true
    const vertex=mesh.geometry.attributes.position.array.slice()
    atm.shadeModel(mesh)
    const shader={...THREE.ShaderLib.basic,uniforms:{}}
    material.onBeforeCompile(shader,renderer)
    assert.ok(before)
    const a=shader.fragmentShader.indexOf('outgoingLight=lemanWaterColor('),b=shader.fragmentShader.indexOf('outgoingLight*=weatherGroundShade(')
    assert.ok(a>0&&b>a)
    assert.equal(shader.uniforms.lemanMask.value.image.data.length,info.width*info.height)
    assert.deepEqual(mesh.geometry.attributes.position.array,vertex)
    const camera=new THREE.PerspectiveCamera(70,1,1,250000);camera.updateMatrixWorld()
    atm.update(camera,12)
    assert.equal(shader.uniforms.lemanTime.value,12)
    atm.dispose();mesh.geometry.dispose();material.dispose()
  }finally{THREE.TextureLoader.prototype.load=original}
})
