import * as THREE from 'three'
import { vec } from './sim.js'
import {wideCockpitProfiles,makeWideCockpitGeometry} from './wide-cockpit-art.js'
import {alpinePanelPoint,makeLowerCabinShell,makeLowerCabinGeometry,portraitCabinLowering} from './alpine-cabin-shell.js'

export function alpineCockpit(scene,source,loader=typeof document!=='undefined'?new THREE.TextureLoader():null) {
 const point=alpinePanelPoint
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
 const shell=makeLowerCabinShell()
 shell.visible=panel.visible=false
 scene.add(shell,panel)
 const maps=[]
 const originalShellGeo=shell.geometry
 let disposed=false
 const wide=wideCockpitProfiles.map(profile=>{
  const asset={profile,status:loader?'loading':'failed',map:null,panelGeo:makeWideCockpitGeometry(profile),
    shellGeo:makeLowerCabinGeometry(profile)}
  if(loader)Promise.resolve().then(()=>loader.loadAsync(profile.url)).then(map=>{
   if(disposed){map.dispose();return}
   map.colorSpace=THREE.SRGBColorSpace;map.flipY=true
   map.magFilter=THREE.LinearFilter;map.minFilter=THREE.LinearMipmapLinearFilter
   map.generateMipmaps=true;map.needsUpdate=true
   asset.map=map;asset.status='ready'
  }).catch(()=>{asset.status='failed'})
  return asset
 })
 const interior=[]
 let pending=0
 if(loader){
  for(const [name,flag] of [['pilot','hasPilot'],['console','hasConsole']]){
   pending++
   Promise.resolve().then(()=>loader.loadAsync('cockpits/'+name+'.webp')).then(map=>{
    if(disposed){map.dispose();return}
    map.colorSpace=THREE.SRGBColorSpace
    map.anisotropy=8
    map.needsUpdate=true
    interior.push(map)
    shell.material.uniforms[name+'Map'].value=map
    shell.material.uniforms[flag].value=1
   }).catch(()=>{}).finally(()=>pending--)
  }
 }
 const update=(actor,external,project,viewport=null)=>{
  panel.visible=shell.visible=!external
  const lower=external||!viewport?0:portraitCabinLowering(viewport.aspect,viewport.fov)
  panel.position.copy(vec(0,1.37-lower,-5.84).applyQuaternion(actor.q).add(actor.p))
  panel.quaternion.copy(actor.q)
  shell.position.copy(panel.position)
  shell.quaternion.copy(panel.quaternion)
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
   const asset=wide[actor.type],isWide=asset?.status==='ready'
   const map=isWide?asset.map:maps[actor.type]
   panel.geometry=isWide?asset.panelGeo:geo
   shell.geometry=isWide?asset.shellGeo:originalShellGeo
   if(panel.material.map!==map){panel.material.map=map;panel.material.needsUpdate=true}
   shell.material.uniforms.panelMap.value=map
  }
  return (u,v)=>project(point(u,v).applyQuaternion(actor.q).add(panel.position))
 }
 update.preparationReady=()=>pending===0&&wide.every(asset=>asset.status!=='loading')
 update.dispose=()=>{
  disposed=true;scene.remove(shell,panel)
  originalShellGeo.dispose();shell.material.dispose()
  geo.dispose();panel.material.dispose()
  for(const asset of wide){asset.map?.dispose();asset.panelGeo.dispose();asset.shellGeo.dispose()}
  for(const map of maps)map?.dispose()
  for(const map of interior)map.dispose()
  maps.length=0
 }
 return update
}
