import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Duel,field,forward,qrot,FREE,CONTINUOUS,MISSION,SWISS_FREE} from '../src/sim.js'
import {AIRFRAMES,MISSIONS} from '../src/missions.js'
import {Controller} from '../src/pad.js'
import {SWISS_AIRFIELDS,swissLocal,swissAltitude} from '../src/switzerland.js'
import {flightConfig} from '../src/setup.js'

const island=field(new Int16Array(Uint8Array.from(readFileSync('dist/height.bin')).buffer))
const dt=1/120
function run(s,seconds,u={}){
 for(let i=0;i<seconds*120;i++)s.step(dt,u)
}
function launch(m,id,difficulty){
 const cfg=flightConfig({mode:MISSION,airframeId:id,missionId:m.id,missionDifficulty:difficulty,entry:3,rules:1})
 const f=m.airfield
 const elevation=f?swissLocal(f.lat,f.lon,f.elevation+50).y:0
 return new Duel(cfg,f?()=>elevation:island)
}
for(const m of MISSIONS)test(m.title+' • launch, objective, recovery on each allowed aircraft and difficulty',()=>{
 for(const id of m.aircraft)for(const difficulty of [1,2,3]){
  const s=launch(m,id,difficulty),a=s.a,tag=m.id+' '+id+' '+difficulty
  const start=a.p.clone(),heading=a.q.clone()
  assert.equal(s.cfg.entry,0)
  assert.equal(s.cfg.rules,0)
  assert.equal(s.mission.id,m.id)
  assert.equal(a.modelId,id)
  assert.equal(s.bogeys.length,m.bogeys[difficulty-1])
  assert.ok(a.msl>0&&a.flares>0&&a.gear)
  const escort=s.escort?.p.clone()
  run(s,5)
  assert.ok(!a.dead&&a.p.y>start.y+20,tag+' launch at '+a.p.y+' from '+start.y)
  assert.equal(s.outcome,null,tag)
  if(m.role==='escort')assert.ok(escort.distanceTo(s.objective.p)>100)
  if(s.bogeys.length>1){
   const target=s.b
   a.lock=true;a.ready=1;s.launch(a);s.nextTarget()
   assert.notEqual(s.b,target)
   assert.equal(s.shots.at(-1).targetPlane,target)
  }
  // Stage the intercept independently of pilot skill and position the
  // strike aircraft on a repeatable straight final for an actual release.
  for(const enemy of s.bogeys)s.hurt(enemy,110,'Missile')
  s.step(dt)
  if(!s.objective.defend){
   assert.equal(s.outcome,null,tag)
   assert.equal(s.phase,'combat')
   const t=s.objective.p
   a.p.set(t.x,s.ground(t.x,t.z)+700,t.z+2200)
   a.q=qrot(0,0,0);a.speed=185;a.v=forward(a.q).multiplyScalar(a.speed)
   assert.ok(s.dropBomb(a));run(s,14)
   assert.ok(s.objective.destroyed,tag+' '+s.message)
  }
  assert.equal(s.phase,'recovery',tag)
  assert.equal(s.outcome,null,tag)
  a.q=heading;a.p.copy(s.recovery)
  a.p.y=(m.recovery==='carrier'?s.recovery.y:s.ground(a.p.x,a.p.z))+4
  a.speed=80;a.v=forward(a.q).multiplyScalar(a.speed)
  a.gear=false;assert.equal(s.canRecover(),false)
  s.toggleGear();s.step(dt)
  assert.equal(s.outcome,'Mission complete',tag)
 }
})

test('all Swiss free starts are open ended with the selected aircraft, never a remembered sortie',()=>{
 for(const [fieldId,f] of Object.entries(SWISS_AIRFIELDS))for(const airframeId of Object.keys(AIRFRAMES)){
  const cfg=flightConfig({mode:SWISS_FREE,airframeId,fieldId,missionId:'deck-shield',entry:2,rules:0})
  const point=swissLocal(f.lat,f.lon,0)
  const s=new Duel(cfg,()=>f.elevation)
  assert.equal(s.mission,undefined);assert.equal(s.a.modelId,airframeId)
  assert.ok(Math.hypot(s.a.p.x-point.x,s.a.p.z-point.z)<1)
  run(s,6);run(s,1,{roll:.4,pitch:.2})
  assert.ok(!s.a.dead&&Math.abs(s.a.rr)>.05)
  s.hurt(s.a,110,'Terrain');run(s,2.1)
  assert.equal(s.life,1);assert.equal(s.a.modelId,airframeId)
  assert.ok(Math.hypot(s.a.p.x-point.x,s.a.p.z-point.z)<100)
  assert.equal(s.outcome,null)
 }
})
test('saved missions stay out of every island mode',()=>{
 for(const mode of [FREE,CONTINUOUS,1,0]){
  const cfg=flightConfig({mode,missionId:'rhone-watch',airframeId:'rafale-c',rules:1,entry:0})
  const s=new Duel(cfg,island)
  assert.equal(s.mission,undefined);assert.equal(s.cfg.switzerland,false);assert.equal(s.a.msl,0)
 }
})
test('a strike can recover with hostile aircraft still airborne and fails when both stores miss',()=>{
 const m=MISSIONS.find(m=>m.id==='deep-strike')
 const s=launch(m,'su-57',1)
 s.objective.destroyed=true;s.step(dt)
 assert.equal(s.phase,'recovery');assert.equal(s.missionRemaining,1)
 const miss=launch(m,'su-57',1)
 miss.a.bombs=0;miss.step(dt);assert.equal(miss.outcome,'Mission failed')
})
test('mixed racks expend the selected models in order',()=>{
 const s=launch(MISSIONS[0],'fa-18f',1)
 for(const id of ['aim-7','aim-7','aim-9','aim-9']){
  s.a.ready=1;s.a.lock=true;s.a.cool=0;s.launch(s.a)
  assert.equal(s.shots.at(-1).storeId,id)
 }
 assert.deepEqual(s.a.stores,{'aim-7':0,'aim-9':0})
})


test('Swiss HUD reports approximate airfield altitudes across the whole map',()=>{
 for(const f of Object.values(SWISS_AIRFIELDS)){
  const p=swissLocal(f.lat,f.lon,f.elevation+50)
  assert.ok(Math.abs(swissAltitude(p)-f.elevation)<8,f.id)
 }
})
test('the standard gamepad has independent ground store, gear and contact controls',()=>{
 const controller=new Controller()
 const input={axes:[0,0,0,0],buttons:Array.from({length:17},(_,i)=>({pressed:[10,12,13].includes(i)}))}
 assert.deepEqual(controller.poll(input,0).events,['bomb','gear','nextTarget'])
 assert.deepEqual(controller.poll(input,20).events,[])
})

test('Léman Escort allows a runway departure before the first breach',()=>{
 const mission=MISSIONS.find(m=>m.id==='lake-geneva-escort')
 for(const difficulty of [1,2,3]){
  const flight=launch(mission,'fa-18f',difficulty)
  run(flight,45)
  assert.equal(flight.outcome,null,flight.cause)
  assert.ok(flight.bogeys.every(b=>b.p.distanceTo(flight.objective.p)>flight.objective.radius))
 }
})
