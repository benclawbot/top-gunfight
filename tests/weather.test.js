import {test} from 'node:test'
import assert from 'node:assert/strict'
import {makeWeather,NX,NY,NZ,VARIANTS,paintCanopyRain} from '../src/weather.js'

test('cloud-bake dimensions, deterministic coverage, lit edges and dense cores',()=>{
 const a=makeWeather(),b=makeWeather()
 assert.equal(a.pixels.length,NX*NY*NZ*VARIANTS*2)
 assert.deepEqual(a.pixels,b.pixels)
 assert.deepEqual(a.shade,b.shade)
 assert.equal(a.shade.length,a.size*a.size)
 assert.ok(a.shade.some(v=>v>176)&&a.shade.some(v=>v===0))
 for(let v=0;v<VARIANTS;v++){
  const stride=2*NX*NY*NZ
  let core=0,lit=0,air=0,edge=0
  for(let j=v*stride;j<(v+1)*stride;j+=2){
   const d=a.pixels[j],light=a.pixels[j+1]
   core+=d>150&&light<64;lit+=d>25&&light>150;air+=d===0;edge+=d>0&&d<128
  }
  assert.ok(core>500&&lit>200&&air>5000&&edge>500)
 }
})

test('decorative software rain moves with time and airflow, bounds coverage and respects alpha',()=>{
 const w=640,h=360,source=new Uint8ClampedArray(w*h*4).fill(80)
 const draw=(t,s,n)=>{const a=source.slice();paintCanopyRain(a,w,h,t,s,n);return a}
 const a=draw(1,90,1),b=draw(2,90,1),c=draw(1,230,1)
 assert.notDeepEqual(a,source);assert.notDeepEqual(a,b);assert.notDeepEqual(a,c)
 assert.deepEqual(draw(1,90,0),source)
 let changed=0
 for(let i=0;i<a.length;i+=4){if(a[i]!==source[i])changed++;assert.equal(a[i+3],80)}
 assert.ok(changed>100&&changed<w*h*.1)
})
