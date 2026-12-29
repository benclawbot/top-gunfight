import assert from 'node:assert/strict'
import test from 'node:test'
import fs from 'node:fs'
import {makeFlightReadout} from '../src/flight-readout.js'
import {instruments} from '../src/hud.js'
import {Quaternion, Vector3} from 'three'

const html=fs.readFileSync(new URL('../dist/index.html',import.meta.url),'utf8')
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1])
const doc=()=>({nodes:new Map(),getElementById(id){
  if(!ids.includes(id))return null
  if(!this.nodes.has(id)){
    let val='';this.nodes.set(id,{hidden:true,writes:0,get textContent(){return val},set textContent(v){val=v;this.writes++}})
  }
  return this.nodes.get(id)
}})
test('one flight interface and unique bindings regardless of map',()=>{
  assert.equal(new Set(ids).size,ids.length)
  for(const id of ['flightChrome','bar','sessionChip','terrainAttribution','flightLedger','hudSpeed','hudAlt'])assert.ok(ids.includes(id),id)
  const view=fs.readFileSync(new URL('../src/view.js',import.meta.url),'utf8'),swiss=fs.readFileSync(new URL('../src/switzerland-view.js',import.meta.url),'utf8')
  assert.match(view,/usesPanelAtlas:!external&&!pr.originalCockpit/)
  assert.doesNotMatch(swiss,/usesPanelAtlas:\s*true/)
})
test('flight readouts retain correct units, signs and heading; unchanged frames cause no DOM writes',()=>{
  const d=doc(),paint=makeFlightReadout(d),sample={speed:467,alt:6812,power:84,heading:5,load:1.15,session:'FREE',perf:'',zoom:1,state:'FREE'}
  paint(sample)
  const e=id=>d.nodes.get(id)
  assert.equal(e('hudSpeed').textContent,'467');assert.equal(e('hudAlt').textContent,'6812');assert.equal(e('hudPower').textContent,'84')
  assert.equal(e('hudHeading').textContent,'005°');assert.equal(e('hudLoad').textContent,'1.1');assert.equal(e('sessionText').textContent,'FREE')
  assert.ok(e('hudZoom').hidden&&e('hudPerformance').hidden)
  paint(sample); assert.ok([...d.nodes.values()].every(n=>n.writes===1))
  paint({...sample,session:'SWISS FREE',zoom:1.5,perf:'60 FPS · test',alt:-15})
  assert.equal(e('hudAlt').textContent,'-15');assert.equal(e('hudZoom').textContent,'1.5×');assert.equal(e('hudPerformance').hidden,false)
  assert.equal(e('sessionText').textContent,'SWISS FREE')
  paint(sample); assert.ok(e('hudZoom').hidden&&e('hudPerformance').hidden)
})
test('model cockpits and chase never paint the fallback decoration, including portrait, but the actual atlas still registers',()=>{
  const w=globalThis.innerWidth,h=globalThis.innerHeight,d=globalThis.devicePixelRatio
  try{
    for(const [width,height] of [[320,568],[412,915],[915,412],[1440,900]]){
      Object.assign(globalThis,{innerWidth:width,innerHeight:height,devicePixelRatio:1})
      const v=new Vector3(0,1000,0),a={p:v.clone(),speed:240,q:new Quaternion(),type:0,modelId:'fixture'}
      const state={a,b:{p:v.clone()},cfg:{},dist:1,time:0,shots:[],effects:[]}
      const ctx={setTransform(){},clearRect(){}},paint=instruments({ownerDocument:doc(),getContext:()=>ctx})
      for(const [atlas,external,expectDecor] of [[false,false,false],[undefined,false,false],[true,true,false],[true,false,true]]){
        let n=0
        const offscreen=()=>({x:0,y:0,d:-1})
        const view={project:offscreen,cam:v,rot:new Quaternion(),external,haze:0,usesPanelAtlas:atlas,cockpit(){n++;return offscreen()}}
        // Clean presentation only, no simulation or gameplay cue evaluation.
        paint(state,{}, {clean:true},view,0,null,false)
        assert.equal(n>0,expectDecor,`${width}×${height} atlas=${atlas} external=${external}`)
      }
    }
  }finally{
    for(const [k,val] of Object.entries({innerWidth:w,innerHeight:h,devicePixelRatio:d})){
      if(val===undefined)delete globalThis[k];else globalThis[k]=val
    }
  }
})
