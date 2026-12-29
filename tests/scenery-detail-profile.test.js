import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {sceneryDetailProfile} from '../src/scenery-detail-profile.js'
test('mobile may traverse the existing scenery hierarchy, preserving coarse pixel error',()=>{
 const m=sceneryDetailProfile(true),d=sceneryDetailProfile(false)
 assert.equal(m.building.maxDepth,16)
 assert.equal(d.building.maxDepth,24)
 assert.equal(d.building.errorTarget,2.35)
 assert.equal(m.vegetation.maxDepth,d.vegetation.maxDepth)
 assert.equal(m.building.errorTarget,6)
 assert.ok(m.vegetation.errorTarget>d.vegetation.errorTarget)
})
test('both existing cosmetic model layers are registered on both display profiles',()=>{
 const view=readFileSync(new URL('../src/switzerland-view.js',import.meta.url),'utf8')
 assert.match(view,/buildings=loadGltfTiles\(BUILDINGS_URL,detailProfile\.building\.errorTarget,detailProfile\.building\.maxDepth\)/)
 assert.match(view,/vegetation=loadGltfTiles\(VEGETATION_URL,detailProfile\.vegetation\.errorTarget,detailProfile\.vegetation\.maxDepth\)/)
})
