import * as THREE from 'three'

// Local metrical offsets after fitting the source meshes to the flight rig.
// Lateral separation from centerline, vertical offset, tail station, radius.
export const exits={
 'fa-18f':[.62,-.19,9.81,.51], 'f-22':[.89,-.63,9.41,.61],
 'f-15':[.82,.49,9.45,.65], 'mirage-2000d':[0,-1.34,11,.65],
 'rafale-c':[.65,-1.47,9.2,.51], 'su-35': [1.09,-.81,9.03,.56],
 'su-35s':[1.09,-1.41,9.03,.56], 'su-57':[1.51,-.055,9.59,.53]
}

// Share a single emissive point texture between both engines. The nozzles
// stay in aircraft space, so head tracking and replay use the same geometry.
export function exhaust(scene){
 const size=64,pixels=new Uint8Array(size*size*4)
 for(let j=0;j<size;j++)for(let i=0;i<size;i++){
  const d=Math.hypot(i-31.5,j-31.5)/32
  const a=Math.max(0,1-d)
  pixels.set([255,255,255,255*a*a*(1+1.75*a)],(j*size+i)*4)
 }
 const map=new THREE.DataTexture(pixels,size,size)
 map.magFilter=THREE.LinearFilter
 map.needsUpdate=true
 const rig=new THREE.Group()
 scene.add(rig)
 for(let i=0;i<2;i++){
  const jet=new THREE.Group()
  rig.add(jet)
  for(let k=0;k<14;k++){
   const material=new THREE.SpriteMaterial({map,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,toneMapped:false,fog:false})
   const light=new THREE.Sprite(material)
   light.renderOrder=5
   jet.add(light)
  }
 }
 return (plane,time,visible)=>{
  const config=exits[plane.modelId]
  rig.visible=!!(config&&visible&&!plane.dead&&plane.fuel>0)
  if(!rig.visible)return
  rig.position.copy(plane.p)
  rig.quaternion.copy(plane.q)
  const [x,y,z,r]=config
  const burn=THREE.MathUtils.smoothstep(plane.rpm,.99,1.15)
  const heat=THREE.MathUtils.smoothstep(plane.rpm,.38,1.03)
  rig.children.forEach((jet,i)=>{
   const side=i===0?-1:1
   jet.visible=(x!==0||i===0)&&!(plane.engine&&(x===0||plane.engine===side))
   if(!jet.visible)return
   jet.position.set(x*side,y,z)
   jet.children.forEach((light,k)=>{
    light.visible=k===0||burn>.01
    if(!light.visible)return
    const t=k/14,mod=.93+.07*Math.sin(time*71+side+2*k)
    light.position.z=.035+t*burn*5.3*mod
    const diameter=r*(k===0?3.6:3.1-1.6*t)
    light.scale.set(diameter,diameter*(plane.modelId==='f-22'?.68:1),1)
    light.material.color.setHex(k===0?0xff782b:k<5?0xffbe74:k%3===0?0x95cbff:0x8262ff)
    light.material.opacity=mod*(k===0?.48*heat+.52*burn:.43*burn*(1-t))
   })
  })
 }
}
