import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import {getFoliagePattern,isBarkMaterial} from '../src/foliage-material.js'
import {dressScenery} from '../src/swiss-scenery.js'
test('CC0-derived local foliage atlas is shared, repeatable and mipmapped',()=>{
 const t=getFoliagePattern()
 assert.equal(t,getFoliagePattern());assert.equal(t.image.data.length,256*256*4)
 assert.ok(t.generateMipmaps);assert.equal(t.minFilter,THREE.LinearMipmapLinearFilter)
 assert.equal(t.wrapS,THREE.RepeatWrapping);assert.equal(t.wrapT,THREE.RepeatWrapping)
 const values=new Set();for(let i=0;i<t.image.data.length;i+=4)values.add(t.image.data[i])
 assert.ok(values.size>40)
 const alpha=new Set();for(let i=3;i<t.image.data.length;i+=4)alpha.add(t.image.data[i]);assert.ok(alpha.size>200)
})
test('canopy and explicit bark use shared texture without changing any mesh coordinates or draw topology',()=>{
 const geo=new THREE.IcosahedronGeometry(2,1)
 const pos=geo.attributes.position.array.slice()
 const oldNormal=geo.attributes.normal.array.slice()
 const leaves=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({name:'canopy'}))
 const wood=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({name:'tree bark'}))
 dressScenery({registerPlugin(p){p.processTileModel(new THREE.Group().add(leaves,wood))}},true,null)
 for(const [mesh,bark] of [[leaves,0],[wood,1]]){
  const sh={uniforms:{},vertexShader:THREE.ShaderLib.basic.vertexShader,fragmentShader:THREE.ShaderLib.basic.fragmentShader}
  mesh.material.onBeforeCompile(sh)
  assert.equal(sh.uniforms.foliageBark.value,bark);assert.equal(sh.uniforms.foliagePattern.value,getFoliagePattern())
  assert.match(sh.fragmentShader,/foliageColor\(worldPoint,foliageNormal\)/)
  assert.match(sh.fragmentShader,/textureGrad\(foliagePattern,uv.yz,ux.yz,uy.yz\).rgb/)
  assert.match(sh.fragmentShader,/textureGrad\(foliagePattern,buv,bx,by\).a/)
  assert.match(sh.vertexShader,/foliageNormal=\(normalMatrix\*foliageObjectNormal\)/)
  assert.equal(mesh.geometry,geo)
  assert.deepEqual(mesh.geometry.attributes.position.array,pos)
  assert.deepEqual(mesh.geometry.attributes.normal.array,oldNormal)
 }
 assert.ok(isBarkMaterial({name:'branch'}));assert.equal(isBarkMaterial({name:'canopy'}),false)
})
test('baseline foliage comparator uses the former shader; building and terrain material paths do not opt in',()=>{
 for(const [forest,baseline] of [[true,true],[false,false]]){
  const m=new THREE.Mesh(new THREE.BoxGeometry(),new THREE.MeshBasicMaterial())
  dressScenery({registerPlugin(p){p.processTileModel(m)}},forest,null,{baselineFoliage:baseline})
  const shader={uniforms:{},vertexShader:THREE.ShaderLib.basic.vertexShader,fragmentShader:THREE.ShaderLib.basic.fragmentShader}
  m.material.onBeforeCompile(shader)
  assert.equal(shader.uniforms.foliagePattern,undefined)
  assert.doesNotMatch(shader.fragmentShader,/foliageColor\(/)
 }
})

test('instanced foliage honors rotated nonuniform scale without mutating instance transforms',()=>{
 const m=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(2,1),new THREE.MeshBasicMaterial({name:'canopy'}),2)
 const mat=new THREE.Matrix4().compose(new THREE.Vector3(1,2,3),new THREE.Quaternion().setFromEuler(new THREE.Euler(.31,.8,.22)),new THREE.Vector3(.8,1.8,1.22))
 m.setMatrixAt(0,mat)
 m.setMatrixAt(1,new THREE.Matrix4().makeTranslation(-3,4,1))
 const prior=m.instanceMatrix.array.slice()
 dressScenery({registerPlugin(p){p.processTileModel(m)}},true,null)
 const sh={uniforms:{},vertexShader:THREE.ShaderLib.basic.vertexShader,fragmentShader:THREE.ShaderLib.basic.fragmentShader}
 m.material.onBeforeCompile(sh)
 assert.match(sh.vertexShader,/#ifdef USE_INSTANCING/)
 assert.match(sh.vertexShader,/foliageObjectNormal=fim\*foliageObjectNormal/)
 assert.match(sh.vertexShader,/dot\(fim\[1\],fim\[1\]\)/)
 assert.deepEqual(m.instanceMatrix.array,prior)
})
