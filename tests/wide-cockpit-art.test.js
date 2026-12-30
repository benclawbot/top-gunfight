import test from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import {statSync} from 'node:fs'
import {wideCockpitProfiles,sourcePanelUV,makeWideCockpitGeometry} from '../src/wide-cockpit-art.js'
import {alpinePanelPoint} from '../src/alpine-cabin-shell.js'
import {alpineCockpit} from '../src/alpine-cockpit.js'

test('wide artwork contains registered decorative displays and expands panel coverage',()=>{
 for(const p of wideCockpitProfiles){
  assert.ok(statSync('dist/'+p.url).size>10000)
  for(let i=0;i<p.oldDisplays.length;i++){
   const old=p.oldDisplays[i],n=p.newDisplays[i]
   const mapped=[...sourcePanelUV(p,n[0],n[1]),...sourcePanelUV(p,n[2],n[3])]
   mapped.forEach((v,j)=>assert.ok(Math.abs(v-old[j])<.003))
  }
  const g=makeWideCockpitGeometry(p)
  const {position,uv}=g.attributes
  let min=Infinity,max=-Infinity
  for(let i=0;i<position.count;i++){
   const expected=alpinePanelPoint(...sourcePanelUV(p,uv.getX(i),1-uv.getY(i)))
   assert.ok(expected.distanceTo(new THREE.Vector3().fromBufferAttribute(position,i))<1e-6)
   min=Math.min(min,position.getX(i));max=Math.max(max,position.getX(i))
  }
  assert.ok(min<alpinePanelPoint(0,.5).x && max>alpinePanelPoint(1,.5).x)
  g.dispose()
 }
})
const turn=()=>new Promise(resolve=>setImmediate(resolve))
const source={panelTexture:()=>({data:new Uint8Array(16).fill(255),w:2,h:2})}
const actor={type:1,p:new THREE.Vector3(),q:new THREE.Quaternion()}
test('artwork readiness waits for both textures and uses the wide panel',async()=>{
 const pending=[]
 const scene=new THREE.Scene()
 const update=alpineCockpit(scene,source,{loadAsync:()=>new Promise((resolve,reject)=>pending.push({resolve,reject}))})
 await turn()
 assert.equal(update.preparationReady(),false)
 pending[0].reject(new Error('offline'));await turn()
 assert.equal(update.preparationReady(),false)
 const texture=new THREE.Texture()
 pending[1].resolve(texture);await turn()
 assert.equal(update.preparationReady(),false)
 for(const item of pending.slice(2))item.resolve(new THREE.Texture())
 await turn()
 const cabin=scene.getObjectByName('alpine-opaque-lower-cabin')
 assert.equal(cabin.material.uniforms.hasPilot.value,1)
 assert.equal(cabin.material.uniforms.hasConsole.value,1)
 assert.equal(update.preparationReady(),true)
 update(actor,false,x=>x,{aspect:1.6,fov:60})
 const panel=scene.children.find(m=>m.material.map===texture)
 assert.ok(panel);assert.equal(panel.geometry.attributes.position.count,81*35)
 actor.type=0
 update(actor,false,x=>x)
 assert.equal(panel.geometry.attributes.position.count,41*23)
 actor.type=1
 update(actor,true,x=>x)
 assert.ok(scene.children.every(m=>!m.visible))
 update.dispose()
 assert.equal(scene.children.length,0)
})
test('late textures are disposed when the visual scene is shut down',async()=>{
 const pending=[]
 const update=alpineCockpit(new THREE.Scene(),source,{loadAsync:()=>new Promise(resolve=>pending.push(resolve))})
 await turn();update.dispose()
 let released=0
 for(const resolve of pending){const t=new THREE.Texture();t.addEventListener('dispose',()=>released++);resolve(t)}
 await turn();assert.equal(released,pending.length)
})

test('Swiss aircraft select the correct deck, grip and complete lower surround',async()=>{
 const scene=new THREE.Scene()
 const update=alpineCockpit(scene,source,{loadAsync:async url=>Object.assign(new THREE.Texture(),{name:url})})
 await turn()
 const cabin=scene.getObjectByName('alpine-opaque-lower-cabin')
 const panel=scene.children.find(m=>m!==cabin)
 const layouts={'f-15':'analogue-wide','fa-18f':'modern-wide','f-22':'f22','rafale-c':'rafale','mirage-2000d':'mirage','su-35':'su35','su-35s':'su35','su-57':'su57'}
 for(const [modelId,name] of Object.entries(layouts)){
  update({...actor,modelId},false,x=>x)
  scene.updateMatrixWorld()
  assert.equal(panel.material.map.name.split('?')[0],'cockpits/'+name+'.webp')
  assert.equal(cabin.material.uniforms.sideStick.value,Number(['f22','rafale'].includes(name)))
  assert.equal(cabin.material.uniforms.hasRear.value,1)
  for(let i=0;i<360;i+=3){
   const yaw=i*Math.PI/180
   const ray=new THREE.Raycaster(panel.position,new THREE.Vector3(Math.sin(yaw),-.75,Math.cos(yaw)).normalize())
   assert.ok(ray.intersectObjects([panel,cabin],false).length,modelId+' yaw '+i)
  }
 }
 update.dispose()
})
