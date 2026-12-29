import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {installStructuralScenery} from '../src/structural-scenery.js'
import {sceneryLayerSettled,sceneryLayerFailures} from '../src/scenery-readiness.js'
test('only empty decorative containers get a traversal sentinel; drawable and external nodes preserve metadata',()=>{
 let plug;installStructuralScenery({registerPlugin(p){plug=p}})
 const leaf={geometricError:.1,internal:{hasContent:true,hasRenderableContent:true},children:[]}
 const external={geometricError:.2,internal:{hasContent:true,hasUnrenderableContent:true},children:[]}
 const empty={geometricError:0,internal:{hasContent:false},children:[leaf]}
 const trulyEmpty={geometricError:0,internal:{hasContent:false},children:[]}
 const shape={box:[0,0,0,10,0,0,0,10,0,0,0,10]};empty.boundingVolume=shape
 for(const n of [leaf,external,empty,trulyEmpty])plug.preprocessNode(n)
 assert(empty.geometricError>1e6);assert.equal(empty.boundingVolume,shape)
 assert.equal(leaf.geometricError,.1);assert.equal(external.geometricError,.2);assert.equal(trulyEmpty.geometricError,0)
})
test('a settled-but-failed decorative layer must not open the initial visual gate',()=>{
 assert.equal(sceneryLayerSettled({root:{},stats:{failed:1}}),false)
 assert.equal(sceneryLayerSettled({root:{},stats:{failed:0}}),true)
 assert.equal(sceneryLayerFailures({root:null,rootLoadingState:-1,stats:{failed:0}}),1)
 const view=readFileSync(new URL('../src/switzerland-view.js',import.meta.url),'utf8')
 const main=readFileSync(new URL('../src/main.js',import.meta.url),'utf8')
 assert.match(view,/if\(url===BUILDINGS_URL\)installStructuralScenery\(tiles\)/)
 assert.match(view,/detailFailures/)
 assert.match(main,/Decorative scenery failed to load/)
})
