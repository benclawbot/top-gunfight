import * as THREE from 'three'
import {TilesRenderer} from '3d-tiles-renderer/three'
import {sceneryDetailProfile} from '../src/scenery-detail-profile.js'
import {dressScenery} from '../src/swiss-scenery.js'
import {createSwissStreaming} from '../src/swiss-streaming.js'
import {createScannedScenery} from '../src/scanned-scenery.js'
import {groundPhotos} from '../src/swiss-imagery.js'

// An invented village. No geographic data, geographic coordinates, flight view,
// aircraft, HUD, mission, navigation, gameplay or weapons code is imported here.
const cmp=location.search.includes('baseline')
const renderer=new THREE.WebGLRenderer({antialias:true,logarithmicDepthBuffer:true,preserveDrawingBuffer:true})
renderer.outputColorSpace=THREE.SRGBColorSpace
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.86
renderer.setPixelRatio(1);renderer.setSize(500,800);document.body.appendChild(renderer.domElement)
document.body.style='margin:0;background:#000;overflow:hidden'
const scene=new THREE.Scene();scene.background=new THREE.Color(0x94bacf)
scene.fog=new THREE.FogExp2(0xafcae4,.000042)
const camera=new THREE.PerspectiveCamera(50,500/800,.2,1000)
camera.position.set(50,58,78);camera.lookAt(-3,0,-8);camera.updateMatrixWorld(true)
const ground=new THREE.Mesh(new THREE.PlaneGeometry(1200,1200,1,1),new THREE.MeshBasicMaterial({color:0x899865}))
ground.rotation.x=-Math.PI/2;scene.add(ground)
const atlas=createScannedScenery(),terrain=new THREE.EventDispatcher()
const photos=groundPhotos(terrain,'',true,atlas)
terrain.dispatchEvent({type:'load-model',scene:ground})
const ctl=createSwissStreaming({mobile:true});ctl.setActive(true)
function gltf(forTrees){
 const list=[]
 function geom(g,x,y,z){const a=g.index?g.toNonIndexed():g;a.translate(x,y,z);list.push(...a.attributes.position.array);a.dispose();if(a!==g)g.dispose()}
 if(!forTrees){
  const houses=[[-18,2,8,10,5.4],[-3,0,8,12,5],[12,-9,7,8,6],[-8,-19,11,8,4.4],[19,-28,10,12,6],[2,-33,6,8,5]]
  for(const [x,z,w,d,h] of houses){
   geom(new THREE.BoxGeometry(w,h,d),x,h/2,z)
   const a=w/2+.25,b=d/2+.25,o=h-.11,c=h+2.3
   const roof=new THREE.BufferGeometry(),pts=[[-a,o,-b],[-a,o,b],[0,c,b],[0,c,-b],[a,o,b],[a,o,-b]]
   // outward-facing roof triangles
   roof.setAttribute('position',new THREE.Float32BufferAttribute([0,1,2,0,2,3,3,2,4,3,4,5,1,4,2,5,0,3].flatMap(i=>pts[i]),3))
   geom(roof,x,0,z)
  }
 }else{
  for(let i=0;i<50;i++){
   const x=Math.cos(i*2.399963)*(26+(i%5)*3),z=Math.sin(i*2.399963)*(24+(i%7)*2)-9,h=4+(i%6)*.7
   geom(new THREE.CylinderGeometry(.16,.27,h*.65,5),x,h*.325,z)
   for(let k=0;k<3;k++)geom(new THREE.ConeGeometry(h*(.39-k*.075),h*.58,7),x,h*(.55+k*.22),z)
  }
 }
 const data=new Float32Array(list),buf=new Uint8Array(data.buffer)
 let binary='';for(const val of buf)binary+=String.fromCharCode(val)
 const lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity]
 for(let i=0;i<data.length;i++){lo[i%3]=Math.min(lo[i%3],data[i]);hi[i%3]=Math.max(hi[i%3],data[i])}
 return {asset:{version:'2.0'},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0}],meshes:[{primitives:[{attributes:{POSITION:0}}]}],buffers:[{uri:'data:application/octet-stream;base64,'+btoa(binary),byteLength:buf.byteLength}],bufferViews:[{buffer:0,byteLength:buf.byteLength,target:34962}],accessors:[{bufferView:0,componentType:5126,count:data.length/3,type:'VEC3',min:lo,max:hi}]}
}
function buildTiles(name,forTrees,config){
 const url=new URL('/'+name+'/tileset.json',location.href).href
 const renderable='/'+name+'/model.gltf'
 const bounds={sphere:[0,0,-10,65]}
 let root={boundingVolume:bounds,geometricError:0,content:{uri:'model.gltf'}}
 // 14 structural links, one visible model leaf. The previous 12-link cap
 // cannot reach it, however small its allowed screen-space error might be.
 for(let i=0;i<14;i++)root={boundingVolume:bounds,geometricError:1000+i*10,refine:'REPLACE',children:[root]}
 const tiles=new TilesRenderer(url)
 tiles.maxDepth=config.maxDepth;tiles.errorTarget=config.errorTarget
 tiles.registerPlugin({name:'synthetic-fixture',fetchData(u){
  const p=new URL(u).pathname;
  if(p==='/'+name+'/tileset.json')return Promise.resolve(new Response(JSON.stringify({asset:{version:'1.1',gltfUpAxis:'Z'},geometricError:1140,root}),{headers:{'content-type':'application/json'}}))
  if(p===renderable)return Promise.resolve(new Response(JSON.stringify(gltf(forTrees)),{headers:{'content-type':'model/gltf+json'}}))
 }})
 dressScenery(tiles,forTrees,atlas)
 ctl.bindTiles(tiles,'detail',forTrees?1250:800)
 scene.add(tiles.group)
 const stat={loaded:0,errors:0}
 tiles.addEventListener('load-model',()=>stat.loaded++)
 tiles.addEventListener('load-error',()=>stat.errors++)
 return {tiles,stat}
}
const p=sceneryDetailProfile(true)
const model=buildTiles('houses',false,cmp?{errorTarget:6,maxDepth:12}:p.building)
const forest=cmp?null:buildTiles('trees',true,p.vegetation)
const view=[model,forest].filter(Boolean), gl=renderer.getContext(),info=gl.getExtension('WEBGL_debug_renderer_info')
let frame=0;const start=performance.now()
function draw(){
 if(frame++>500||performance.now()-start>40000){window.fatal='timeout';return}
 ctl.beginFrame()
 for(const {tiles} of view){tiles.setCamera(camera);tiles.setResolutionFromRenderer(camera,renderer);tiles.update()}
 renderer.render(scene,camera)
 const valid=(cmp?model.stat.loaded===0:model.stat.loaded>0&&forest.stat.loaded>0)
 const settled=ctl.status()
 const idle=!settled.detailHierarchy.running&&!settled.detailHierarchy.queued&&!settled.detailParse.running&&!settled.detailParse.queued&&!settled.detailNetwork.running&&!settled.detailNetwork.queued
 if(frame>80&&valid&&idle&&atlas.ready()&&view.every(v=>!(v.tiles.getPluginByName('FADE_TILES_PLUGIN')?.fadingTiles||0))){
  window.result={baseline:cmp,frames:frame,models:model.stat,trees:forest?.stat??null,visible:view.map(v=>v.tiles.visibleTiles.size),draws:renderer.info.render.calls,triangles:renderer.info.render.triangles,glError:gl.getError(),programs:renderer.info.programs.map(p=>gl.getProgramParameter(p.program,gl.LINK_STATUS)),renderer:info&&gl.getParameter(info.UNMASKED_RENDERER_WEBGL)}
  return
 }
 requestAnimationFrame(draw)
}
draw()
