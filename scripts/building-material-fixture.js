import * as THREE from 'three'
import {createScannedScenery} from '../src/scanned-scenery.js'
import {dressScenery} from '../src/swiss-scenery.js'

// Decorative test fixtures at arbitrary invented coordinates; no flight,
// geographic data, aircraft, maps, weapon, HUD or gameplay modules.
const baseline=location.search.includes('baseline')
const unavailable=location.search.includes('unavailable')
const renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,logarithmicDepthBuffer:true})
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.86
renderer.setSize(1000,560)
document.body.style='margin:0;overflow:hidden';document.body.appendChild(renderer.domElement)
const scene=new THREE.Scene();scene.background=new THREE.Color(0xb5cad7);scene.fog=new THREE.FogExp2(0xafcae4,.000042)
const camera=new THREE.PerspectiveCamera(53,1000/560,.1,1000)
camera.position.set(-20,28,62);camera.lookAt(-18,3,0);camera.updateMatrixWorld(true)
const floor=new THREE.Mesh(new THREE.PlaneGeometry(1400,1400),new THREE.MeshBasicMaterial({color:0x85946a}));floor.rotation.x=-Math.PI/2;scene.add(floor)
const houses=new THREE.Group()
const wallMat=new THREE.MeshBasicMaterial(),roofMat=new THREE.MeshBasicMaterial({side:THREE.DoubleSide})
function house(x,z,w,d,h,r){
 const wall=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),wallMat);wall.position.set(x,h/2,z);houses.add(wall)
 const a=w/2+.45,b=d/2+.45,o=h-.15,c=h+r
 const pts=[[-a,o,-b],[-a,o,b],[0,c,b],[0,c,-b],[a,o,b],[a,o,-b]]
 const geom=new THREE.BufferGeometry();geom.setAttribute('position',new THREE.Float32BufferAttribute([0,1,2,0,2,3,3,2,4,3,4,5,1,4,2,5,0,3].flatMap(i=>pts[i]),3));geom.computeVertexNormals()
 const roof=new THREE.Mesh(geom,roofMat);roof.position.set(x,0,z);houses.add(roof)
}
for(const [x,z,w,d,h,r] of [[-55,5,12,12,9,3],[-31,12,12,13,10,3.1],[-7,7,11,13,8,3.3],[17,6,13,13,10,3.2],[-54,-20,10,11,8,3.3],[-26,-21,14,12,9,3.5],[2,-21,10,12,9,3.1],[26,-22,10,14,8,3.4]])house(x,z,w,d,h,r)
const atlas=createScannedScenery()
for(let i=0;i<240&&!atlas.ready();i++)await new Promise(r=>setTimeout(r,25))
const hash=()=>{let c=2166136261;
 houses.traverse(m=>{if(!m.isMesh)return;for(const v of new Uint8Array(m.geometry.attributes.position.array.buffer)){c^=v;c=Math.imul(c,16777619)}for(const v of m.position.toArray()){c^=Math.round(v*1000);c=Math.imul(c,16777619)}});return c>>>0}
const before=hash()
if(unavailable)atlas.buildingPalette.uniforms.buildingPaletteReady.value=0
dressScenery({registerPlugin(p){p.processTileModel(houses)}},false,baseline?{uniforms:atlas.uniforms}:atlas)
scene.add(houses)
renderer.render(scene,camera);renderer.render(scene,camera)
const gl=renderer.getContext()
window.result={baseline,before,after:hash(),draws:renderer.info.render.calls,triangles:renderer.info.render.triangles,textures:renderer.info.memory.textures,glError:gl.getError(),programs:renderer.info.programs.map(p=>gl.getProgramParameter(p.program,gl.LINK_STATUS)),paletteReady:atlas.buildingPalette.uniforms.buildingPaletteReady.value}
