import test from 'node:test'
import assert from 'node:assert/strict'
import {AIRFRAMES,MISSIONS,STORES,availableAircraft,difficultyFor,loadoutFor,missionById} from '../src/missions.js'
import {SWISS_MISSIONS} from '../src/switzerland.js'

test('the mission catalog uses supplied aircraft assets and has valid aircraft references',()=>{
 assert.equal(MISSIONS.length,25)
 assert.equal(SWISS_MISSIONS.length,20)
 for(const mission of MISSIONS){
  assert.ok(mission.aircraft.length)
  assert.ok(mission.loadout.length)
  for(const id of mission.aircraft)assert.ok(AIRFRAMES[id],`${mission.id} references ${id}`)
 }
 assert.equal(availableAircraft(missionById('deck-shield'))[0].carrier,true)
})

test('Swiss missions use named airfields, real runway designators and role-matched loadouts',()=>{
 assert.equal(new Set(SWISS_MISSIONS.map(m=>m.id)).size,20)
 for(const mission of SWISS_MISSIONS){
  assert.ok(mission.airfield.id.startsWith('LS')||mission.airfield.id==='LSTS')
  assert.match(mission.airfield.runway,/^\d{2}\/\d{2}$/)
  assert.ok(mission.airfield.length>=800)
  assert.ok(mission.target.lat>=45.7&&mission.target.lat<=47.9)
  assert.ok(mission.target.lon>=5.8&&mission.target.lon<=10.6)
  assert.equal(loadoutFor(mission.id,mission.aircraft[0]).valid,true,mission.id)
 }
})

test('air defense, precision and stand-off loadouts select compatible supplied stores',()=>{
 const deck=loadoutFor('deck-shield','fa-18f')
 assert.equal(deck.valid,true)
 assert.deepEqual(deck.selected.map(x=>x.role),['air-to-air-medium','air-to-air-short','flares','cannon'])
 assert.equal(deck.selected[2].count,6)
 assert.equal(deck.selected[3].rounds,480)
 assert.equal(loadoutFor('precision-return','mirage-2000d').selected[0].store.id,'gbu-12')
 assert.equal(loadoutFor('deep-strike','su-35s').selected[0].store.id,'kh-29')
 assert.ok(STORES.every(store=>store.model==='missile__bomb_collection_-_fighter_jets_-_free.glb'&&store.node))
})

test('an unavailable compatible store fails closed instead of substituting a wrong role',()=>{
 const result=loadoutFor('precision-return','mirage-2000d',[
  {id:'dumb',name:'Unguided bomb',role:'unguided-bomb'},
  {id:'sidewinder',name:'AIM-9',role:'air-to-air-short'}
 ])
 assert.equal(result.valid,false)
 assert.ok(result.missing.includes('guided-bomb'))
 assert.equal(loadoutFor('deck-shield','mirage-2000d',[]).valid,false)
})

test('difficulty increases threat count, coordination and timing pressure in bounded steps',()=>{
 const rookie=difficultyFor('deck-shield',1),ace=difficultyFor('deck-shield',3)
 assert.equal(rookie.bogeys,1)
 assert.equal(ace.bogeys,3)
 assert.ok(ace.accuracy>rookie.accuracy)
 assert.ok(ace.coordination>rookie.coordination)
 assert.ok(ace.reactionDelay<rookie.reactionDelay)
 assert.equal(difficultyFor('not-a-mission',20).level,3)
})
