import * as THREE from 'three'
import { alignedModel, gearState, loadOriginalModel } from './models.js'
import { skyProbe, prepareJet } from './lighting.js'

export class AircraftPreview {
 constructor(canvas) {
  this.canvas=canvas
  this.renderer=null
  this.onStatus=()=>{}
  this.generation=0
  this.yaw=this.target=-.84
  this.pitch=this.elevation=.32
  this.motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
  try {
   this.renderer=new THREE.WebGLRenderer({canvas,alpha:true,logarithmicDepthBuffer:true,antialias:true,powerPreference:'high-performance'})
   this.renderer.setClearColor(0,0)
   this.renderer.outputColorSpace=THREE.SRGBColorSpace
   this.renderer.toneMapping=THREE.ACESFilmicToneMapping
   this.renderer.toneMappingExposure=1
   this.renderer.shadowMap.enabled=true
   this.renderer.shadowMap.type=THREE.PCFSoftShadowMap
   this.renderer.shadowMap.autoUpdate=false
  } catch { return }
  this.scene=new THREE.Scene()
  this.scene.environment=skyProbe(true)
  this.camera=new THREE.PerspectiveCamera(34,1,.4,180)
  this.scene.add(new THREE.HemisphereLight(0xc9dcff,0x58483e,.84))
  const sun=new THREE.DirectionalLight(0xffbf78,4.4)
  sun.position.set(15,7,1)
  sun.castShadow=true
  Object.assign(sun.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:.5,far:35})
  sun.shadow.mapSize.set(1024,1024)
  sun.shadow.normalBias=.018
  sun.shadow.bias=-.00018
  this.scene.add(sun)
  const fill=new THREE.DirectionalLight(0xc2dbff,.84)
  fill.position.set(-7,9,-5)
  this.scene.add(fill)
  const host=canvas.parentElement
  host.onpointerdown=e=>{
   if(!this.visible||e.button!==0)return
   this.grip={x:e.clientX,y:e.clientY,yaw:this.target,pitch:this.elevation}
   host.setPointerCapture(e.pointerId)
  }
  host.onpointermove=e=>{
   if(!this.grip)return
   this.target=this.grip.yaw+(e.clientX-this.grip.x)*.009
   this.elevation=THREE.MathUtils.clamp(this.grip.pitch+(e.clientY-this.grip.y)*.008,-.82,1.25)
  }
  host.onlostpointercapture=()=>{this.grip=null}
  host.ondblclick=()=>{this.target=-.84;this.elevation=.32}
  this.render=this.render.bind(this)
  requestAnimationFrame(this.render)
 }
 async show(fileName) {
  if(!this.renderer){this.onStatus('3D preview requires WebGL 2');return}
  if(this.requestedName===fileName)return
  const generation=++this.generation
  this.requestedName=fileName
  this.onStatus('Loading aircraft…')
  try {
   if(this.modelName!==fileName){
    this.visible=false
    this.canvas.classList.remove('ready')
    const gltf=await loadOriginalModel(fileName)
    if(this.generation!==generation)return
    if(this.model){
     this.scene.remove(this.model)
     this.model.traverse(n=>{if(n.isMesh)for(const m of [n.material].flat())m.dispose()})
    }
    this.model=prepareJet(alignedModel(gltf,fileName).group)
    gearState(this.model,false,fileName.includes('f-15_eagle'))
    this.scene.add(this.model)
    this.modelName=fileName
    this.renderer.shadowMap.needsUpdate=true
    this.yaw=this.target-(this.motion?.12:0)
   }
   this.visible=true
   this.last=0
   this.canvas.classList.add('ready')
   this.onStatus('Drag to rotate')
  } catch(error) {
   if(generation===this.generation){this.requestedName=null;this.onStatus('Aircraft preview unavailable')}
  }
 }
 hide(){
  this.generation++;this.requestedName=null;this.visible=false;this.grip=null
  this.canvas.classList.remove('ready')
 }
 render(t){
  requestAnimationFrame(this.render)
  if(!this.visible||document.hidden||this.canvas.hidden||this.canvas.parentElement.id!=='showcase')return
  if(t-this.last<(this.grip?15:33))return
  const dt=Math.min(.1,(t-this.last)*.001)
  this.last=t
  const d=Math.min(devicePixelRatio,1.6,Math.sqrt(2250000/Math.max(1,this.canvas.clientWidth*this.canvas.clientHeight)))
  const w=Math.max(1,Math.round(this.canvas.clientWidth*d)),h=Math.max(1,Math.round(this.canvas.clientHeight*d))
  if(this.canvas.width!==w||this.canvas.height!==h)this.renderer.setSize(w,h,false)
  this.yaw=THREE.MathUtils.damp(this.yaw,this.target,9,dt)
  this.pitch=THREE.MathUtils.damp(this.pitch,this.elevation,9,dt)
  const drift=this.motion&&!this.grip?.043*Math.sin(t*.00042):0
  const az=this.yaw+drift,el=this.pitch+drift*.46
  const ar=w/h
  const dist=Math.max(22.5,35/ar)
  this.camera.position.set(Math.sin(az)*Math.cos(el),Math.sin(el),-Math.cos(az)*Math.cos(el)).multiplyScalar(dist)
  this.camera.lookAt(0,0,0)
  this.camera.rotateZ(.068)
  this.camera.aspect=ar
  this.camera.updateProjectionMatrix()
  this.renderer.render(this.scene,this.camera)
 }
}
