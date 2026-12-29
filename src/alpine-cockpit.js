import * as THREE from 'three'
import { vec } from './sim.js'

export function alpineCockpit(scene,source) {
 const point=(u,v)=>{
  const x=(u-.5)*1.84,y=(.483-v)*1.075,d=.64-.24*x*x+(v>.53?.06:0)
  return vec(x*d,y*d,-d)
 }
 const geo=new THREE.PlaneGeometry(1,1,40,22)
 const {position,uv}=geo.attributes
 for(let i=0;i<position.count;i++){
  const p=point(uv.getX(i),1-uv.getY(i))
  position.setXYZ(i,p.x,p.y,p.z)
 }
 const panel=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({
  side:THREE.DoubleSide,depthTest:false,depthWrite:false,transparent:true,
  toneMapped:false,fog:false,alphaTest:.45
 }))
 panel.frustumCulled=false
 panel.renderOrder=10000
 panel.material.forceSinglePass=true
 scene.add(panel)
 const maps=[]
 return (actor,external,project)=>{
  panel.visible=!external
  panel.position.copy(vec(0,1.37,-5.84).applyQuaternion(actor.q).add(actor.p))
  panel.quaternion.copy(actor.q)
  if(!external){
   if(!maps[actor.type]){
    const {data,w,h}=source.panelTexture(actor.type)
    const map=new THREE.DataTexture(data,w,h)
    map.colorSpace=THREE.SRGBColorSpace
    map.flipY=true
    map.magFilter=THREE.LinearFilter
    map.minFilter=THREE.LinearMipmapLinearFilter
    map.generateMipmaps=true
    map.needsUpdate=true
    maps[actor.type]=map
   }
   panel.material.map=maps[actor.type]
  }
  return (u,v)=>project(point(u,v).applyQuaternion(actor.q).add(panel.position))
 }
}
