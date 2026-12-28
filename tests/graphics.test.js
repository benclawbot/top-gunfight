import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Duel,FREE,WAKE_SAMPLES,wingWake,qrot,cloudbank} from '../src/sim.js'
import {makeWeather,NX,NY,NZ,VARIANTS} from '../src/weather.js'

test('the 3D cloud textures have air, lit edges, optically dense cores and projected shadows',()=>{
 const {pixels,shade,size}=makeWeather(),stride=2*NX*NY*NZ
 assert.equal(pixels.length,stride*VARIANTS)
 assert.equal(shade.length,size*size)
 for(let v=0;v<VARIANTS;v++){
  let core=0,light=0,air=0
  for(let i=v*stride;i<(v+1)*stride;i+=2){
   if(pixels[i]===0)air++
   if(pixels[i]>150&&pixels[i+1]<64)core++
   if(pixels[i]>25&&pixels[i+1]>150)light++
  }
  assert.ok(core>500&&light>200&&air>5000)
 }
 assert.ok(shade.some(v=>v>176)&&shade.some(v=>v===0))
 const cloud=cloudbank.at(-1),x=cloud.pos.x-cloud.pos.y*.754/.592,z=cloud.pos.z+cloud.pos.y*.283/.592
 const k=Math.round(size*(.5+x/40000))+size*Math.round(size*(.5+z/40000))
 assert.ok(shade[k]>65)
})
test('wingtip wakes follow bank and wing sweep and release their history in level flight',()=>{
 for(let air=0;air<2;air++){
  const s=new Duel({mode:FREE,air})
  const width=()=>{let q=wingWake(s.a,s.time);return q.left.distanceTo(q.right)}
  s.a.sweep=0
  const spread=width()
  s.a.sweep=1
  assert.ok(air===0?width()<spread:Math.abs(width()-spread)<.01)
  s.a.q=qrot(0,0,.7)
  const {left,right,strength}=wingWake(s.a,0)
  assert.ok(right.y>left.y);assert.equal(strength,0)
  for(let n=0;n<150;n++)s.step(1/120,{pitch:1})
  const trail=s.a.wake
  assert.equal(trail.length,WAKE_SAMPLES)
  assert.ok(trail[0].strength>.5&&trail[0].t>trail.at(-1).t)
  const last=trail[0].left.clone()
  for(let n=0;n<220;n++)s.step(1/120)
  assert.equal(s.a.wake,null);assert.deepEqual(trail[0].left,last)
 }
})
