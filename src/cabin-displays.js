import * as T from 'three'
import {swissAltitude} from './switzerland.js'

// Coordinates are measured on the 1961 x 802 panel originals.
export const decks={
 'f-15':[0,['scope',624,512,148],['gyro',920,481,98],['rose',914,629,110],['scope',1113,498,96]],
 'fa-18f':[1,['flight',667,487,153],['scope',1139,487,153],['nav',894,604,166],['strip',935,447,90,18]],
 'f-22':[2,['nav',880,456,201,178],['flight',652,537,153],['scope',1156,537,153],['rose',940,683,84],['strip',720,452,56,33],['alt',1185,452,53,33]],
 'rafale-c':[3,['scope',870,430,220,212],['flight',572,536,167],['nav',1227,536,167]],
 'mirage-2000d':[4,['scope',871,491,205],['flight',699,516,114,110],['gyro',1132,501,58]],
 'su-35':[5,['flight',670,511,274,233],['nav',1018,511,275,233]],
 'su-35s':[5,['scope',670,511,274,233],['flight',1018,511,275,233]],
 'su-57':[6,['flight',627,510,313,185],['nav',1026,510,308,185],['strip',903,426,163,33]]
}
export function displays(material,cabinLight={value:1}){
 if(typeof document==='undefined')return null
 const canvas=document.createElement('canvas')
 canvas.width=1024;canvas.height=384
 const c=canvas.getContext('2d'),map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace;map.generateMipmaps=false;map.minFilter=T.LinearFilter
 material.onBeforeCompile=s=>{
  s.uniforms.lcd={value:map};s.uniforms.cabinLight=cabinLight
  s.fragmentShader='uniform sampler2D lcd;uniform float cabinLight;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
   diffuseColor.rgb*=cabinLight;
   vec2 px=(vec2(vMapUv.x,1.-vMapUv.y)*vec2(1961.,802.)-vec2(480.,418.))/vec2(1024.,384.);
   if(all(greaterThanEqual(px,vec2(0.)))&&all(lessThanEqual(px,vec2(1.)))){
    vec4 screenInk=texture2D(lcd,vec2(px.x,1.-px.y));
    diffuseColor.rgb=mix(diffuseColor.rgb,screenInk.rgb,screenInk.a);
   }`)
 }
 let last=-Infinity,prev
 function draw(a,state){
  const now=performance.now(),deck=decks[a.modelId]
  if(deck===prev&&now-last<80)return
  prev=deck;last=now
  c.resetTransform();c.clearRect(0,0,1024,384);map.needsUpdate=true
  if(!deck)return
  const f=new T.Vector3(0,0,-1).applyQuaternion(a.q)
  const hdg=(Math.atan2(f.x,-f.z)*180/Math.PI+540)%360
  const bank=Math.atan2(new T.Vector3(1,0,0).applyQuaternion(a.q).y,new T.Vector3(0,1,0).applyQuaternion(a.q).y)
  const alt=Math.round(swissAltitude(a.p)*3.28084),kt=Math.round(a.speed*1.944)
  const ink=deck[0]>=5?'#73edfc':'#84ffab'
  for(const [page,x,y,w,h=w] of deck.slice(1)){
   c.save();c.translate(x-480+w/2,y-418+h/2)
   c.beginPath()
   if(page==='gyro'||page==='rose'||(page==='scope'&&w===96))c.arc(0,0,w/2,0,Math.PI*2)
   else c.roundRect(-w/2,-h/2,w,h,4)
   c.clip();c.fillStyle='#041418';c.fill()
   c.textAlign='center';c.textBaseline='middle';c.font='bold '+Math.max(10,Math.min(w*.087,h*.6))+'px monospace'
   c.fillStyle=c.strokeStyle=ink
   if(page==='strip'||page==='alt')c.fillText(page==='alt'?alt:Math.round(hdg)%360+'°',0,0)
   else{
    const r=Math.min(w,h)*.42
    if(page==='flight'||page==='gyro'){
     c.save();c.rotate(bank);c.translate(0,Math.asin(f.y)*r)
     c.fillStyle='#215584';c.fillRect(-w*2,-h*3,w*4,h*3)
     c.fillStyle='#714934';c.fillRect(-w*2,0,w*4,h*3)
     c.fillStyle='#ddede9'
     for(let i=-8;i<=8;i++){const len=i===0?w:i%2?r*.13:r*.32;c.fillRect(-len,i*r*.17,len*2,1.4)}
     c.restore();c.fillStyle='#ffce56';c.fillRect(-r*.43,-1,r*.86,2)
     if(page==='flight')for(const sign of [-1,1]){
      c.fillStyle='#02171ce6';c.fillRect(sign*w*.345-w*.15,-h/2,w*.30,h)
      c.fillStyle=ink
      for(let i=-2;i<=2;i++)c.fillText((sign<0?kt:alt)-i*(sign<0?10:100),sign*w*.345,i*h*.17,w*.29)
     }
    }else{
     c.save();c.rotate(-hdg*Math.PI/180)
     for(let i=0;i<72;i++){
      c.fillRect(-.6,-r,1.2,i%6?3:7)
      if(!(i%6))c.fillText(i*5,0,-r*.76)
      c.rotate(Math.PI/36)
     }
     c.restore()
     for(const k of [.35,.65,1]){c.beginPath();c.arc(0,0,r*k,0,7);c.strokeStyle=ink+'70';c.stroke()}
     c.fillRect(-1,-6,2,13);c.fillRect(-6,0,12,2)
     if(page!=='rose'){
      c.fillStyle='#ffca56'
      for(const b of state?.bogeys||[]){
       if(b.dead)continue
       const p=b.p.clone().sub(a.p).applyQuaternion(a.q.clone().invert())
       if(p.length()<20000)c.fillRect(p.x*r/20000-2,p.z*r/20000-2,5,5)
      }
      c.fillStyle=ink;c.fillText(page==='nav'?'NAV':'RDR',0,-h*.43)
     }
    }
   }
   const sheen=c.createLinearGradient(0,-h/2,w*.26,h/2)
   sheen.addColorStop(0,'#d2e6ff44');sheen.addColorStop(.54,'#75c5ff08');sheen.addColorStop(1,'#00091665')
   c.fillStyle=sheen;c.fillRect(-w/2,-h/2,w,h);c.restore()
  }
 }
 return {draw,dispose:()=>map.dispose()}
}
