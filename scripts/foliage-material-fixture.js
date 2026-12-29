import * as THREE from 'three'
import {dressScenery} from '../src/swiss-scenery.js'

const baseline=location.search.includes('baseline')
const renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,logarithmicDepthBuffer:true})
renderer.outputColorSpace=THREE.SRGBColorSpace
renderer.toneMapping=THREE.ACESFilmicToneMapping
renderer.toneMappingExposure=.86
renderer.setSize(640,640)
document.body.style='margin:0;overflow:hidden'
document.body.appendChild(renderer.domElement)
const scene=new THREE.Scene()
scene.background=new THREE.Color(0xadc5d5)
scene.fog=new THREE.FogExp2(0xafcae4,.000042)
const camera=new THREE.PerspectiveCamera(43,1,.1,500)
camera.position.set(24,21,37);camera.lookAt(0,4,0)
const ground=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.MeshBasicMaterial({color:0x85986d}))
ground.rotation.x=-Math.PI/2;scene.add(ground)
const models=new THREE.Group(), foliage=new THREE.MeshBasicMaterial({name:'canopy'}),bark=new THREE.MeshBasicMaterial({name:'trunk'})
function branch(g,x,y,z,mat,sx=1,sy=1,sz=1){
 const m=new THREE.Mesh(g,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);models.add(m)
}
function deciduous(x,z,h,r,seed){
 branch(new THREE.CylinderGeometry(.24,.35,h*.63,7),x,h*.315,z,bark)
 for(let i=0;i<12;i++){
  const a=i*2.399963+seed,rr=(i%3)*r*.25,y=h*.65+(i%4)*r*.32
  const g=new THREE.IcosahedronGeometry(r*(.64+(i%4)*.08),1)
  branch(g,x+Math.cos(a)*rr,y,z+Math.sin(a)*rr,foliage,1.05,.85,1)
 }
}
function pine(x,z,h,r){
 branch(new THREE.CylinderGeometry(.18,.32,h*.8,7),x,h*.4,z,bark)
 for(let i=0;i<5;i++){
  const g=new THREE.ConeGeometry(r*(1-.13*i),h*.46,9)
  g.rotateY(.15*i);branch(g,x,h*(.29+.15*i),z,foliage)
 }
}
deciduous(-7,3,9,3.3,1);deciduous(5,0,11,3.6,5);deciduous(-9,-8,9,3,8)
pine(2,-10,11,2.9);pine(11,-7,10,2.6);pine(13,4,8,2.3)
// Reuse identical decorative geometry with independently rotated/nonuniformly
// scaled instances as a native shader test, matching the WebGL instancing path.
const instanceGeo=new THREE.IcosahedronGeometry(2.1,1)
const instanced=new THREE.InstancedMesh(instanceGeo,foliage,4)
for(let i=0;i<4;i++){
 const matrix=new THREE.Matrix4().compose(new THREE.Vector3(-12+i*3.5,2.1,-16),
  new THREE.Quaternion().setFromEuler(new THREE.Euler(.16*i,.63+i*.43,.32*i)),
  new THREE.Vector3(1.0+i*.13,1.3-i*.12,.83+i*.18))
 instanced.setMatrixAt(i,matrix)
}
instanced.instanceMatrix.needsUpdate=true
models.add(instanced)
function hashPositions(){
 let hash=2166136261,triangles=0
 models.traverse(m=>{if(!m.isMesh)return
  const a=new Uint8Array(m.geometry.attributes.position.array.buffer)
  for(const n of a){hash^=n;hash=Math.imul(hash,16777619)}
  for(const v of [...m.position.toArray(), ...m.scale.toArray()]){hash^=Math.round(v*10000);hash=Math.imul(hash,16777619)}
  if(m.isInstancedMesh){
   const bytes=new Uint8Array(m.instanceMatrix.array.buffer)
   for(const n of bytes){hash^=n;hash=Math.imul(hash,16777619)}
  }
  triangles+=((m.geometry.index?.count??m.geometry.attributes.position.count)/3)*(m.isInstancedMesh?m.count:1)
 })
 return {hash:hash>>>0,triangles}
}
const before=hashPositions()
dressScenery({registerPlugin(p){p.processTileModel(models)}},true,null,{baselineFoliage:baseline})
scene.add(models)
renderer.render(scene,camera);renderer.render(scene,camera)
const gl=renderer.getContext()
window.result={baseline,before,after:hashPositions(),draws:renderer.info.render.calls,triangles:renderer.info.render.triangles,programs:renderer.info.programs.map(p=>({linked:gl.getProgramParameter(p.program,gl.LINK_STATUS)})),textures:renderer.info.memory.textures,glError:gl.getError()}
