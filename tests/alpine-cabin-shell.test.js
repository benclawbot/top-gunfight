import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import {alpinePanelPoint,lowerCabinPoint,makeLowerCabinShell,portraitCabinLowering} from '../src/alpine-cabin-shell.js'
import {alpineCockpit} from '../src/alpine-cockpit.js'
const deg=Math.PI/180
function panelMesh(){
 const geo=new THREE.PlaneGeometry(1,1,40,22)
 for(let i=0;i<geo.attributes.position.count;i++){
  const p=alpinePanelPoint(geo.attributes.uv.getX(i),1-geo.attributes.uv.getY(i))
  geo.attributes.position.setXYZ(i,p.x,p.y,p.z)
 }
 geo.computeBoundingSphere()
 return new THREE.Mesh(geo,new THREE.MeshBasicMaterial({side:THREE.DoubleSide}))
}
function camera(aspect,fov,pitch=0,yaw=0,roll=0,position=[0,0,0]){
 const span=THREE.MathUtils.clamp(aspect,1.02,2.25)
 const real=2*Math.atan(Math.tan(fov*deg/2)/span)/deg
 const cam=new THREE.PerspectiveCamera(real,aspect,.08,250000)
 cam.position.fromArray(position);cam.rotation.set(pitch*deg,yaw*deg,roll*deg,'YXZ')
 cam.updateProjectionMatrix();cam.updateMatrixWorld()
 return cam
}
test('lower shell overlaps the original panel trim with no loss of panel geometry',()=>{
 for(let i=0;i<=40;i++){
  const a=lowerCabinPoint(i/40,0),b=alpinePanelPoint(i/40,.997)
  assert.ok(a.distanceTo(b)<1e-8)
 }
 const shell=makeLowerCabinShell()
 assert.equal(shell.material.depthWrite,false)
 assert.equal(shell.material.depthTest,false)
 assert.equal(shell.material.transparent,true)
 assert.equal(shell.material.blending,THREE.NoBlending)
 assert.equal(shell.renderOrder,9999)
 shell.geometry.dispose();shell.material.dispose()
})
test('bottom rays hit the cabin in portrait, wide FOV, landscape and adjusted lower viewpoints',()=>{
 const shell=makeLowerCabinShell(),panel=panelMesh()
 shell.updateMatrixWorld();panel.updateMatrixWorld()
 const ray=new THREE.Raycaster();ray.near=.08
 const cases=[
  ['portrait',camera(925/2048,90)],['portrait max FOV',camera(925/2048,115)],
  ['landscape',camera(16/9,90)],['landscape max FOV',camera(16/9,115,-24,0,0,[0,.11,.13])],
  ['lean left',camera(925/2048,115,-24,45,0,[.11,.11,.13])],
  ['lean right',camera(925/2048,115,-24,-45,0,[-.11,.11,.13])],
 ]
 for(const [name,cam] of cases){
  for(let i=0;i<=20;i++){
   ray.setFromCamera(new THREE.Vector2(-.98+i*.098,-.98),cam)
   assert.ok(ray.intersectObject(shell).length||ray.intersectObject(panel).length,name+' '+i)
  }
 }
 // Straight-ahead windshield sky must remain open.
 const cam=camera(925/2048,90)
 ray.setFromCamera(new THREE.Vector2(0,.8),cam)
 assert.equal(ray.intersectObject(shell).length,0)
 shell.geometry.dispose();shell.material.dispose();panel.geometry.dispose();panel.material.dispose()
})
test('real cockpit adapter keeps both original texture choices, projection and external view behavior',()=>{
 const scene=new THREE.Scene(),calls=[]
 const source={panelTexture(type){calls.push(type);return{data:new Uint8Array(16).fill(255),w:2,h:2}}}
 const update=alpineCockpit(scene,source)
 const a={type:0,p:new THREE.Vector3(10,20,30),q:new THREE.Quaternion()}
 const shell=scene.getObjectByName('alpine-opaque-lower-cabin')
 const panel=scene.children.find(m=>m!==shell)
 assert.equal(shell.visible,false);assert.equal(panel.visible,false)
 const pos=update(a,false,x=>x)
 assert.equal(shell.visible,true);assert.equal(panel.visible,true)
 assert.deepEqual(shell.position.toArray(),panel.position.toArray())
 const original=alpinePanelPoint(.5,.7).add(panel.position)
 assert.ok(pos(.5,.7).distanceTo(original)<1e-9)
 assert.equal(shell.material.uniforms.panelMap.value,panel.material.map)
 update(a,false,x=>x);assert.deepEqual(calls,[0])
 a.type=1;update(a,false,x=>x);assert.deepEqual(calls,[0,1])
 assert.equal(shell.material.uniforms.panelMap.value,panel.material.map)
 update(a,true,x=>x);assert.equal(shell.visible,false);assert.equal(panel.visible,false)
 update.dispose();assert.equal(scene.children.length,0)
})


test('portrait framing lowers the photographed cockpit edge just below the display',()=>{
 const cam=camera(925/2048,90)
 const old=alpinePanelPoint(.5,1).clone().project(cam)
 const lower=portraitCabinLowering(cam.aspect,cam.fov)
 assert.ok(lower>.31&&lower<.34)
 const shifted=alpinePanelPoint(.5,1).add(new THREE.Vector3(0,-lower,0)).project(cam)
 assert.ok(Math.abs((1-shifted.y)*.5-1.02)<.0001)
 assert.ok((old.y-shifted.y)*.5>.23)
 assert.equal(portraitCabinLowering(16/9,90),0)
 assert.equal(portraitCabinLowering(.95,90),0)
 // Bounds avoid unbounded movement on extreme zooms.
 assert.ok(portraitCabinLowering(.45,135)<=.48)
})
test('responsive mount moves panel and shell together, preserving the camera and exterior framing',()=>{
 const scene=new THREE.Scene();const update=alpineCockpit(scene,{panelTexture:()=>({data:new Uint8Array(16),w:2,h:2})})
 const actor={type:0,p:new THREE.Vector3(2,4,8),q:new THREE.Quaternion()}
 const cam=camera(925/2048,90),cameraPos=cam.position.clone()
 const panel=scene.children.find(m=>m.name!=='alpine-opaque-lower-cabin'),shell=scene.getObjectByName('alpine-opaque-lower-cabin')
 update(actor,false,x=>x);const old=panel.position.clone()
 update(actor,false,x=>x,cam)
 assert.ok(Math.abs(panel.position.y-(old.y-portraitCabinLowering(cam.aspect,cam.fov)))<1e-8)
 assert.deepEqual(shell.position.toArray(),panel.position.toArray())
 assert.deepEqual(cam.position.toArray(),cameraPos.toArray())
 update(actor,false,x=>x,camera(16/9,90));assert.ok(panel.position.distanceTo(old)<1e-8)
 update(actor,true,x=>x,cam);assert.equal(panel.visible,false);assert.equal(shell.visible,false)
 update.dispose()
})

test('side consoles stay below the horizon and cover the downward side view',()=>{
 const shell=makeLowerCabinShell()
 shell.updateMatrixWorld()
 for(const sign of [-1,1]){
  for(const yaw of [60,75,90,105,120]){
   const d=new THREE.Vector3(Math.sin(sign*yaw*deg),0,-Math.cos(yaw*deg))
   const ray=new THREE.Raycaster(new THREE.Vector3(),d)
   assert.equal(ray.intersectObject(shell).length,0)
   d.y=-.52;d.normalize()
   assert.ok(ray.intersectObject(shell).length>0)
  }
 }
 shell.geometry.dispose();shell.material.dispose()
})
