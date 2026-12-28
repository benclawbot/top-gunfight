import {test} from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {Duel,vec,forward,qrot,rad,field,lineVisible,cloudbank,local} from '../src/sim.js'
import {Gaze} from '../src/view.js'
import {Controller} from '../src/pad.js'
const terrain=field(new Int16Array(Uint8Array.from(fs.readFileSync('dist/height.bin')).buffer))
function simulate(s,seconds,input={}){for(let i=0;i<Math.round(120*seconds)&&!s.outcome;i++)s.step(1/120,input)}
function gamepad(pressed={},axes=[0,0,0,0]){return {buttons:Array.from({length:17},(_,i)=>({pressed:(pressed[i]||0)>.5,value:pressed[i]||0})),axes}}
const aimPrefs={look:1,follow:10,returnOrbit:true}
function gaze(s,g,time,input={}){for(let i=0;i<time*60;i++)g.step(s,input,aimPrefs,1/60)}
test('A repeats cannon fire while B, LB, X, Y and RB fire one event per press',()=>{
 const p=new Controller(),buttons=gamepad({0:1,1:1,2:1,3:1,4:1,5:1})
 assert.deepEqual(p.poll(buttons,40).events,['missile','lock','cam','flare','eye'])
 const held=p.poll(buttons,120);assert.ok(held.fire);assert.deepEqual(held.events,[])
 assert.equal(p.poll(gamepad(),148).fire,false)
})
test('RT and LT act as proportional changes and throttle holds after release',()=>{
 const p=new Controller(),s=new Duel({mode:2})
 simulate(s,.5,p.poll(gamepad({7:.6}),0));assert.ok(Math.abs(s.a.power-.955)<1e-6)
 let v=s.a.power;simulate(s,.5,p.poll(gamepad(),500));assert.equal(s.a.power,v)
 simulate(s,1,p.poll(gamepad({6:1}),1000));assert.ok(Math.abs(s.a.power-.405)<1e-6)
})
test('right stick look, hold R3 to zoom, rest, tap and double tap are distinct',()=>{
 const p=new Controller(),s=new Duel(),g=new Gaze()
 gaze(s,g,.4,p.poll(gamepad({},[0,0,.7,-.5]),0));assert.ok(g.yaw>.48&&g.pitch>.22)
 let zoom=p.poll(gamepad({11:1},[0,0,.6,-1]),50);assert.equal(zoom.lookX,undefined)
 gaze(s,g,.85,zoom);assert.ok(g.zoom>3.1)
 let release=p.poll(gamepad({},[0,0,0,-1]),250);assert.equal(release.lookY,undefined);assert.deepEqual(release.events,[])
 p.poll(gamepad(),300);p.poll(gamepad({11:1}),350);assert.deepEqual(p.poll(gamepad(),450).events,['center'])
 p.poll(gamepad({11:1}),490);assert.deepEqual(p.poll(gamepad(),560).events,['reset'])
 g.center(true);gaze(s,g,1);assert.ok(g.zoom<1.005&&Math.abs(g.yaw)<.002)
})
test('head lock follows a moving fighter past the wing, returns to the pilot sight without steering the jet',()=>{
 let s=new Duel({auto:true}),g=new Gaze(),a=s.a,b=s.b
 b.p.copy(a.p).add(vec(800,150,300))
 let initial=a.q.clone()
 gaze(s,g,1.4)
 assert.ok(initial.angleTo(a.q)<1e-5)
 assert.ok(forward(g.heading).angleTo(local(a,b.p))<.003)
 for(let i=0;i<120;i++){
  a.q=qrot(0,-1.92*i/120,-.93)
  g.step(s,{},aimPrefs,1/60)
 }
 b.p.copy(a.p).addScaledVector(forward(a.q),750)
 gaze(s,g,1.2)
 assert.ok(Math.abs(g.yaw)+Math.abs(g.pitch)<.002)
 assert.ok(forward(g.heading).angleTo(vec(0,0,-1))<.001)
})
test('manual head override yields back to tracking, zoom stays on and cockpit and chase have independent zoom',()=>{
 let s=new Duel({auto:true}),g=new Gaze()
 s.b.p.copy(s.a.p).add(vec(1050,0,-1050))
 gaze(s,g,1);gaze(s,g,.2,{lookX:-1});assert.ok(g.yaw<.43)
 gaze(s,g,.4,{zoom:1});gaze(s,g,1.6);assert.ok(Math.abs(g.yaw-Math.PI/4)<.001)
 assert.ok(g.zoom>1.8);g.swap();assert.ok(g.chase&&g.zoom===1);g.swap();assert.ok(!g.chase&&g.zoom>1.8)
})
test('visual lock off the nose cannot fire a missile',()=>{
 let s=new Duel({mode:2,auto:true})
 s.b.p.copy(s.a.p).add(vec(900,0,250));simulate(s,1);assert.ok(s.a.lock);s.launch(s.a)
 assert.equal(s.a.msl,2);assert.equal(s.a.ready,0);assert.equal(s.shots.length,0)
})
test('pursuit permits B after acquisition and enforces a cooldown',()=>{
 let s=new Duel({entry:3,round:1});s.toggle();simulate(s,.8);assert.equal(s.a.ready,1)
 s.launch(s.a);assert.equal(s.a.msl,1);s.launch(s.a);assert.equal(s.shots.length,1)
 simulate(s,1.45);assert.ok(s.hits>0);assert.ok(s.b.damage>0)
})
test('target and attacker can use flares and a diverted missile misses',()=>{
 for(let pilot of [true,false]){
 let s=new Duel({mode:2}),a=pilot?s.a:s.b,b=pilot?s.b:s.a
 b.p.copy(a.p).add(vec(0,0,600));b.lock=true;b.ready=1;s.launch(b)
 s.seed=()=>.3;s.flare(a);s.flare(a)
 assert.equal(s.decoys,1);assert.equal(a.flares,5);assert.ok(s.shots[0].decoy)
 simulate(s,3);assert.equal(s.shots.length,0);assert.equal(a.damage,0)
 }})
test('an undiverted missile can end a duel',()=>{
 let s=new Duel({mode:2});s.a.lock=true;s.b.p.copy(s.a.p).add(vec(0,0,-640));simulate(s,.8);s.launch(s.a)
 s.seed=()=>.98;s.flare(s.b);assert.equal(s.decoys,0);simulate(s,7)
 assert.ok(s.hits>0);assert.ok(s.b.dead);assert.equal(s.outcome,'Victory')
})
test('guns-only duel has no missile or flare stores and a cannon burst can win',()=>{
 let s=new Duel({entry:3,round:1,rules:1},terrain)
 assert.equal(s.a.msl+s.a.flares+s.b.msl+s.b.flares,0)
 simulate(s,4,{fire:true});assert.equal(s.outcome,'Victory');assert.equal(s.cause,'Cannon');assert.ok(s.gunHits>=6)
})
test('terrain and clouds mask contacts. A sustained obstruction breaks tracking',()=>{
 const ridge=(x,z)=>Math.abs(z-500)<95?1950:0
 let s=new Duel({auto:true},ridge);assert.ok(!lineVisible(s.a.p,s.b.p,ridge))
 simulate(s,1.2);assert.ok(!s.a.lock&&!s.a.los)
 let p=cloudbank[0].pos
 assert.equal(lineVisible(p.clone().add(vec(-1300,0,0)),p.clone().add(vec(1300,0,0)),()=>0),false)
})
test('the AI fires against an unpiloted player and is passive in free flight',()=>{
 let s=new Duel({round:1},terrain);simulate(s,60);assert.equal(s.outcome,'Aircraft lost');assert.ok(s.b.rounds<650||s.b.msl<2)
 let f=new Duel({mode:2},terrain);simulate(f,8);assert.equal(f.b.rounds,650);assert.equal(f.b.msl,2)
})
test('all eight entry and aircraft combinations start above ground with a playable camera',()=>{
 for(let air=0;air<2;air++)for(let entry=0;entry<4;entry++){
 let s=new Duel({entry,air,auto:true},terrain),g=new Gaze();simulate(s,1);gaze(s,g,1)
 assert.ok(!s.a.dead&&!s.b.dead);assert.ok(Number.isFinite(g.yaw+g.pitch+s.a.p.y))
 }
})
test('flight and weapons use the same fixed rate independently of the camera',()=>{
 let a=new Duel({entry:0}),b=new Duel({entry:0}),g=new Gaze()
 for(let n=0;n<600;n++){
 let u={roll:n<100?.7:0,pitch:.45,throttle:.1,fire:n%12<3}
 a.step(1/120,u);b.step(1/120,u)
 if(n%45===0)g.swap()
 g.step(a,{lookX:.8,lookY:.22,zoom:.8},aimPrefs,1/120)}
 assert.deepEqual(a.a,b.a);assert.deepEqual(a.b,b.b)
})
