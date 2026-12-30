import test from 'node:test'
import assert from 'node:assert/strict'
import {BoxGeometry,Group,Mesh,MeshBasicMaterial,Quaternion,Vector3} from 'three'
import {Gaze} from '../src/view.js'
import {Controller} from '../src/pad.js'
import {Duel,FREE,qrot,forward,vec} from '../src/sim.js'
import {undersideAccessory} from '../src/visual-accessory.js'
const pad=(press=false,ry=0)=>({buttons:Array.from({length:17},(_,i)=>({pressed:i===11&&press,value:+(i===11&&press)})),axes:[0,0,0,ry]})
test('fixed chase orbit survives stick release, view swap and cockpit recenter; explicit long reset returns defaults',()=>{
 const g=new Gaze(),s={a:{lock:false},b:{}},prefs={look:1,follow:10,returnOrbit:true};g.chase=true
 for(let i=0;i<60;i++)g.step(s,{lookX:.5,lookY:.25},prefs,1/60)
 const [x,y]=[g.orbitX,g.orbitY];assert.ok(x>1&&y>.4)
 for(let i=0;i<1200;i++)g.step(s,{},prefs,1/60)
 assert.deepEqual([g.orbitX,g.orbitY],[x,y]);g.swap();g.center(false,true);g.swap()
 assert.deepEqual([g.orbitX,g.orbitY],[x,y]);g.center(true);assert.deepEqual([g.orbitX,g.orbitY,g.desired],[0,0,1])
})
test('R3 long hold resets once; zoom gesture never resets',()=>{
 const c=new Controller();assert.deepEqual(c.poll(pad(true),0).events,[]);assert.deepEqual(c.poll(pad(true),649).events,[])
 assert.deepEqual(c.poll(pad(true),650).events,['reset']);assert.deepEqual(c.poll(pad(true),1200).events,[]);assert.deepEqual(c.poll(pad(),1250).events,[])
 c.poll(pad(true),2000);assert.ok(c.poll(pad(true,-1),2300).zoom>0);assert.deepEqual(c.poll(pad(true),2900).events,[]);assert.deepEqual(c.poll(pad(),3000).events,[])
})
test('arcade inverted free flight holds orientation after controls released; low-speed descent does not force rotation',()=>{
 for(const speed of [50,200]){
  const s=new Duel({mode:FREE},()=>0),a=s.a;s.initialAssist=false;a.p.y=5000;a.q=qrot(0,0,Math.PI);a.v=forward(a.q).multiplyScalar(speed);a.speed=speed
  const q=a.q.clone();for(let i=0;i<180;i++)s.step(1/120,{})
  assert.ok(q.angleTo(a.q)<1e-5,`uncommanded rotation at ${speed}`);assert.ok(Number.isFinite(a.p.y))
  if(speed===50)assert.ok(a.p.y<5000)
 }
})
test('purely decorative contact is derived from displayed mesh; invisible and absent surfaces do not float',()=>{
 const model=new Group(),mesh=new Mesh(new BoxGeometry(8,.4,4),new MeshBasicMaterial());mesh.position.y=1.4;model.add(mesh)
 const decoration=new Group().add(new Mesh(new BoxGeometry(.5,.6,1),new MeshBasicMaterial()))
 const p=undersideAccessory(model,decoration,2,0);assert.ok(p);assert.ok(Math.abs(p.y-(1.2-.3-.035))<1e-5)
 assert.equal(undersideAccessory(model,decoration,30,0),null);assert.equal(undersideAccessory(null,decoration,2,0),null)
 const hidden=new Group().add(new Mesh(new BoxGeometry(8,.4,4),new MeshBasicMaterial()));hidden.children[0].visible=false
 assert.equal(undersideAccessory(hidden,decoration,2,0),null)
})
import {sceneMist} from '../src/scene-mist.js'
import {chooseVoice,FlightVoice} from '../src/flight-voice.js'
test('decorative mist has a fixed pool, uses scene depth, expires and hides on fallback renderer',()=>{
 const scene=new Group(),update=sceneMist(scene,3),points=scene.children[0],effects=Array.from({length:12},(_,i)=>({kind:'smoke',p:vec(i,1,2),max:1,life:.5,size:2}))
 update(effects,true);assert.equal(scene.children.length,1);assert.equal(points.geometry.drawRange.count,3);assert.ok(points.visible&&points.material.depthTest&&!points.material.depthWrite);assert.equal(points.geometry.attributes.position.array[0],11)
 update([],true);assert.equal(points.geometry.drawRange.count,0);update(effects,false);assert.equal(points.visible,false)
})
test('voice uses only local device voices, prefers enhanced voices and never repeats or speaks while muted',()=>{
 const voiced=[],v=[{name:'Cloud Natural',lang:'en-US',localService:false},{name:'Basic',lang:'en-US',localService:true,default:true},{name:'Enhanced',lang:'en-GB',localService:true}]
 assert.equal(chooseVoice(v).name,'Enhanced');assert.equal(chooseVoice([v[0]]),null)
 const voice=new FlightVoice({getVoices:()=>v,cancel(){},speak(s){voiced.push(s)}},class{constructor(text){this.text=text}})
 assert.equal(voice.say('ready',false,0),false);assert.equal(voice.say('ready',true,0),true);assert.equal(voice.say('ready',true,200),false);assert.equal(voice.say('complete',true,300),true);assert.equal(voiced.length,2)
 assert.equal(voiced[0].voice.name,'Enhanced')
})

import {selectionResolution} from '../src/scenery-detail-profile.js'
test('widened decorative selection camera preserves the actual screen pixel scale in portrait and landscape',()=>{
 for(const aspect of [.48,1.77,2.1])for(const fov of [38,68,98]){
  const broad=Math.min(130,1.25*fov),[w,h]=selectionResolution(640,aspect,fov,broad)
  assert.ok(Math.abs(w/h-aspect)<1e-10)
  assert.ok(Math.abs(h/Math.tan(broad*Math.PI/360)-640/Math.tan(fov*Math.PI/360))<1e-8)
 }
})
