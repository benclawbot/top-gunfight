import * as THREE from 'three'
import {TilesRenderer} from '3d-tiles-renderer/three'
import {installStructuralScenery} from '../src/structural-scenery.js'
import {sceneryDetailProfile} from '../src/scenery-detail-profile.js'
import assert from 'node:assert/strict'
globalThis.window={location:{href:'https://fixture.invalid/'}}
globalThis.requestAnimationFrame=fn=>setTimeout(()=>fn(performance.now()),0)
globalThis.cancelAnimationFrame=clearTimeout
const wait=()=>new Promise(r=>setTimeout(r,3))
const camera=new THREE.PerspectiveCamera(60,1,.1,1000)
camera.position.set(25,20,45);camera.lookAt(0,0,0);camera.updateMatrixWorld(true)
const bounds={sphere:[0,0,0,9]}
globalThis.ProgressEvent??=class {constructor(type,args){this.type=type;Object.assign(this,args)}}
// An ordinary fictional house-shaped box encoded as actual GLB / B3DM.
function fixtureB3dm(){
 const a=new THREE.BoxGeometry(6,5,4).toNonIndexed().attributes.position.array
 const data=Buffer.from(a.buffer,a.byteOffset,a.byteLength)
 const gltf={asset:{version:'2.0'},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0}],meshes:[{primitives:[{attributes:{POSITION:0}}]}],buffers:[{byteLength:data.length}],bufferViews:[{buffer:0,byteOffset:0,byteLength:data.length,target:34962}],accessors:[{bufferView:0,componentType:5126,count:a.length/3,type:'VEC3',min:[-3,-2.5,-2],max:[3,2.5,2]}]}
 let json=Buffer.from(JSON.stringify(gltf));json=Buffer.concat([json,Buffer.alloc((4-json.length%4)%4,32)])
 const header=Buffer.alloc(12),j=Buffer.alloc(8),bin=Buffer.alloc(8)
 header.write('glTF',0);header.writeUInt32LE(2,4);header.writeUInt32LE(12+8+json.length+8+data.length,8)
 j.writeUInt32LE(json.length,0);j.write('JSON',4);bin.writeUInt32LE(data.length,0);bin.writeUInt32LE(0x004e4942,4)
 const glb=Buffer.concat([header,j,json,bin,data]);let ft=Buffer.from('{"BATCH_LENGTH":0}')
 ft=Buffer.concat([ft,Buffer.alloc((8-(28+ft.length)%8)%8,32)])
 const b=Buffer.alloc(28);b.write('b3dm');b.writeUInt32LE(1,4);b.writeUInt32LE(28+ft.length+glb.length,8);b.writeUInt32LE(ft.length,12)
 return Buffer.concat([b,ft,glb])
}
const model=fixtureB3dm()
function manifest(refine='ADD',error=.025,depth=2){
 let root={boundingVolume:bounds,geometricError:0,content:{uri:'house.b3dm'}}
 for(let i=0;i<depth;i++)root={boundingVolume:bounds,geometricError:error,refine,children:[root]}
 return {asset:{version:'1.0'},geometricError:error,root}
}
async function exercise(candidate,{fail=false,empty=false,offscreen=false,depth=2,profile={errorTarget:6,maxDepth:16}}={}){
 const stats={load:0,fail:0,requests:0,visible:0},root=manifest('ADD',.025,depth)
 if(empty)root.root.children=[]
 const tiles=new TilesRenderer('https://fixture.invalid/tileset.json')
 tiles.errorTarget=profile.errorTarget;tiles.maxDepth=profile.maxDepth
 tiles.registerPlugin({name:'FIXTURE_ART_ONLY',fetchData(u){
  if(u.endsWith('tileset.json'))return Promise.resolve(new Response(JSON.stringify(root),{headers:{'content-type':'application/json'}}))
  if(u.endsWith('house.b3dm')){stats.requests++;return Promise.resolve(new Response(model,{status:fail?503:200}))}
 }})
 if(candidate)installStructuralScenery(tiles)
 tiles.addEventListener('load-model',()=>stats.load++)
 tiles.addEventListener('load-error',()=>stats.fail++)
 const cam=camera.clone()
 if(offscreen){cam.lookAt(0,500,45);cam.updateMatrixWorld(true)}
 tiles.setCamera(cam);tiles.setResolution(cam,500,800)
 for(let i=0;i<110;i++){
  tiles.update();await wait()
 }
 stats.visible=tiles.visibleTiles.size
 tiles.dispose();return stats
}
const old=await exercise(false),now=await exercise(true),empty=await exercise(true,{empty:true}),offscreen=await exercise(true,{offscreen:true})
console.log({old,now,empty,offscreen})
assert.equal(old.requests,0);assert.equal(old.visible,0)
assert.equal(now.load,1);assert.equal(now.visible,1)
assert.equal(empty.requests,0);assert.equal(offscreen.requests,0)

const deepMobile=await exercise(true,{depth:20,profile:sceneryDetailProfile(true).building}),deepDesktop=await exercise(true,{depth:20,profile:sceneryDetailProfile(false).building})
console.log({deepMobile,deepDesktop})
assert.equal(deepMobile.visible,0);assert.equal(deepDesktop.visible,1);assert.equal(deepDesktop.load,1)
