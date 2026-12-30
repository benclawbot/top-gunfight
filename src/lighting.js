import * as THREE from 'three'

// A compact high dynamic range sky probe. Three prefilters the radiance for
// each roughness level, giving painted skins, metal and glass different reflections.
export function skyProbe(dawn=false,indirectOnly=false) {
 const w=256,h=128,values=new Uint16Array(w*h*4)
 const sun=new THREE.Vector3(...(dawn?[.8,.27,.51]:[.754,.592,-.283])).normalize()
 const ground=new THREE.Color(dawn?0x374153:indirectOnly?0x746d60:0x415465)
 const zenith=new THREE.Color(dawn?0x4c719b:0x4471a2)
 const horizon=new THREE.Color(dawn?0xffdcc1:0xdceaff)
 const light=new THREE.Color(dawn?0xffb469:0xffefd5)
 const v=new THREE.Vector3(),p=new THREE.Color()
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const u=((x+.5)/w-.5)*Math.PI*2,t=((y+.5)/h-.5)*Math.PI
  v.set(Math.cos(u)*Math.cos(t),Math.sin(t),Math.sin(u)*Math.cos(t))
  const d=Math.max(0,v.dot(sun))
  p.copy(horizon).lerp(v.y<0?ground:zenith,1-Math.exp(-Math.abs(v.y)*5))
  const k=indirectOnly?0:1.6*d**12+14*d**200+48*d**1200
  const pixel=[p.r+k*light.r,p.g+k*light.g,p.b+k*light.b,1]
  for(let i=0;i<4;i++)values[(y*w+x)*4+i]=THREE.DataUtils.toHalfFloat(pixel[i])
 }
 const map=new THREE.DataTexture(values,w,h,THREE.RGBAFormat,THREE.HalfFloatType)
 map.mapping=THREE.EquirectangularReflectionMapping
 map.magFilter=map.minFilter=THREE.LinearFilter
 map.needsUpdate=true
 return map
}

export function prepareJet(object) {
 object.traverse(node=>{
  if(!node.isMesh)return
  node.castShadow=node.receiveShadow=true
  const finish=original=>{
   const m=original.clone()
   if(!m.isMeshStandardMaterial)return m
   const glass=/canopy|glass|windshield/i.test(m.name+' '+node.parent?.name)
   if(glass){m.roughness=.1;m.metalness=.52;m.envMapIntensity=1.2}
   else{m.roughness=Math.max(.42,Math.min(.84,m.roughness));m.metalness=Math.min(.68,m.metalness);m.envMapIntensity=.51}
   return m
  }
  node.material=Array.isArray(node.material)?node.material.map(finish):finish(node.material)
 })
 return object
}
