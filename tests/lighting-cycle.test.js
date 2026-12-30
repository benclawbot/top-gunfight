import test from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import {solarTime,solarClock,DAY_LENGTH_SECONDS,createSwissLightRig} from '../src/lighting-cycle.js'

test('a full day lasts 3600 seconds, with sunset and dawn on opposite horizons',()=>{
 const start=solarTime(0),next=solarTime(DAY_LENGTH_SECONDS)
 assert.deepEqual(start,next)
 assert.equal(solarClock(0),'15:00')
 assert.equal(solarClock(450),'18:00')
 assert.equal(solarClock(1350),'00:00')
 assert.equal(solarClock(2250),'06:00')
 const night=solarTime(1350),dawn=solarTime(2250),evening=solarTime(450)
 assert.ok(night.direction[1]<0&&night.direct===0)
 assert.ok(dawn.direction[0]<0&&evening.direction[0]>0)
 assert.ok(Math.abs(Math.hypot(...start.direction)-1)<1e-10)
})
test('the Swiss sun tracks the clock and enables local shadows during daylight',()=>{
 const scene=new THREE.Scene()
 scene.fog=new THREE.FogExp2()
 const renderer={shadowMap:{}}
 const rig=createSwissLightRig(scene,renderer)
 const actor={p:new THREE.Vector3(100,800,50),q:new THREE.Quaternion()}
 const day=solarTime(0)
 rig.update(day,actor,400,2)
 const direction=rig.sun.position.clone().sub(rig.sun.target.position).normalize()
 assert.ok(direction.distanceTo(new THREE.Vector3(...day.direction))<1e-8)
 assert.equal(rig.sun.castShadow,true)
 assert.equal(renderer.shadowMap.enabled,true)
 const dayEnvironment=scene.environmentIntensity
 rig.update(solarTime(1350),actor,400,2)
 assert.equal(rig.sun.castShadow,false)
 assert.equal(rig.sun.intensity,0)
 assert.ok(scene.environmentIntensity<dayEnvironment)
 rig.dispose()
 assert.equal(scene.children.length,0)
})
