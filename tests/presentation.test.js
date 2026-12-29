import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import {AIRFRAMES} from '../src/missions.js'
import {gearState} from '../src/models.js'
import {exits,exhaust} from '../src/exhaust.js'
import {prepareJet} from '../src/lighting.js'
import {alpineCockpit} from '../src/alpine-cockpit.js'

test('all aircraft have an engine rig and throttle drives the plumes',()=>{
 const scene=new THREE.Scene(),update=exhaust(scene),rig=scene.children[0]
 assert.deepEqual(Object.keys(exits).sort(),Object.keys(AIRFRAMES).sort())
 for(const modelId of Object.keys(AIRFRAMES)){
  const plane={modelId,p:new THREE.Vector3(4,5,6),q:new THREE.Quaternion(),fuel:10,rpm:.83}
  update(plane,1,true)
  assert.ok(rig.position.equals(plane.p))
  assert.equal(rig.children.filter(engine=>engine.visible).length,modelId==='mirage-2000d'?1:2)
  assert.equal(rig.children[0].children[2].visible,false)
  plane.rpm=1.15
  update(plane,2,true)
  assert.ok(rig.children[0].children[2].visible)
  update(plane,2,false)
  assert.equal(rig.visible,false)
  update({...plane,fuel:0},2,true)
  assert.equal(rig.visible,false)
 }
})

test('gear selection handles named switches and the Eagle numeric wheel meshes separately',()=>{
 const model=new THREE.Group()
 for(const name of ['landingOn','landingOff','Object_75','Object_26','Object_4']){
  const n=new THREE.Group();n.name=name;model.add(n)
 }
 const visible=()=>model.children.map(n=>n.visible)
 gearState(model,false)
 assert.deepEqual(visible(),[false,true,true,true,true])
 gearState(model,false,true)
 assert.deepEqual(visible(),[false,true,false,false,true])
 gearState(model,true,true)
 assert.deepEqual(visible(),[true,false,true,true,true])
})

test('aircraft materials remain independent of the original asset',()=>{
 const original=new THREE.MeshStandardMaterial({roughness:1})
 const model=prepareJet(new THREE.Mesh(new THREE.BoxGeometry(),original))
 assert.notEqual(model.material,original)
 assert.equal(original.roughness,1)
 assert.ok(model.material.roughness<1)
})

test('Swiss panel coordinates follow aircraft attitude and match the mesh',()=>{
 const scene=new THREE.Scene(),update=alpineCockpit(scene,{panelTexture:()=>({w:1,h:1,data:new Uint8Array(4)})})
 const actor={p:new THREE.Vector3(1200,3000,-1000),q:new THREE.Quaternion().setFromEuler(new THREE.Euler(.1,.51,-1)),type:1}
 const project=update(actor,false,p=>p)
 const panel=scene.children.find(mesh=>mesh.material.isMeshBasicMaterial)
 scene.updateMatrixWorld()
 const {position,uv}=panel.geometry.attributes
 for(const i of [0,80,501,911]){
  const p=new THREE.Vector3().fromBufferAttribute(position,i).applyMatrix4(panel.matrixWorld)
  assert.ok(p.distanceTo(project(uv.getX(i),1-uv.getY(i)))<1e-5)
 }
 update(actor,true,p=>p)
 assert.equal(panel.visible,false)
})
