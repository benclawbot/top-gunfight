// Produce exact renderer-adapter uniforms and GLSL for the companion native EGL harness.
// Graphics only: no game/actors/controllers, no traffic or combat simulation.
import {writeFileSync,mkdirSync} from 'node:fs'
import * as THREE from 'three'
import {createSwissAtmosphere} from '../src/swiss-atmosphere.js'
import {getCloudBake,cloudVS,cloudFS,SKY_COMMON,GROUND_SHADOW_GLSL,projectCloud,makeSwissWeatherField} from '../src/cloud-volume.js'
const dir=process.argv[2];if(!dir)throw Error('usage: node scripts/render-cloud-proof.mjs <output-directory>')
mkdirSync(dir,{recursive:true})
const bake=getCloudBake();writeFileSync(dir+'/density.rg8',bake.pixels)
const textureProto=THREE.TextureLoader.prototype;const load=textureProto.load;textureProto.load=()=>new THREE.Texture()
const scene=new THREE.Scene(),atm=createSwissAtmosphere(scene,{capabilities:{logarithmicDepthBuffer:true}})
textureProto.load=load
const w=944,h=540,field=makeSwissWeatherField(),p=new THREE.Vector3(0,400,0);
const bank=field(p,0).filter(b=>b.pos.z < -500&&Math.abs(b.pos.x)<3500&&Math.hypot(b.pos.x,b.pos.z)<10000).sort((a,b)=>Math.abs(a.pos.x)-Math.abs(b.pos.x))[0];
const c=bank.pos,views=[
 ['swiss-below',[c.x-3000,c.y-2300,c.z+5400],[c.x,c.y-450,c.z],73],
 ['swiss-side',[c.x-1900,c.y+350,c.z+4300],[c.x,c.y,c.z],63],
 ['swiss-above',[c.x-3500,c.y+4000,c.z+4700],[c.x,c.y-300,c.z],67],
 ['swiss-inside',[c.x,c.y-50,c.z],[c.x+50,c.y-75,c.z-1000],80],
 ['swiss-portrait',[c.x-1500,c.y-900,c.z+2600],[c.x,c.y-100,c.z],80],
];
const groundMat=new THREE.MeshBasicMaterial();atm.shadeModel(new THREE.Mesh(new THREE.PlaneGeometry(1,1),groundMat));
const compiled={...THREE.ShaderLib.basic, uniforms:{}};groundMat.onBeforeCompile(compiled,{});
if(!compiled.fragmentShader.includes(GROUND_SHADOW_GLSL))throw Error('terrain projector did not bind');
const data={w,h,cloudVS,cloudFS,sky:SKY_COMMON,shadow:GROUND_SHADOW_GLSL,views:{}}
for(const [name,from,to,fov] of views){
 const portrait=name.includes('portrait'),ww=portrait?450:w,hh=portrait?800:h;
 const cam=new THREE.PerspectiveCamera(fov,ww/hh,1,250000);cam.position.fromArray(from);cam.lookAt(...to);cam.updateMatrixWorld(true)
 atm.update(cam,0,1)
 const sky=scene.getObjectByName('daylight-atmosphere').material;
 const slots=scene.children.filter(x=>x.name==='bounded-cloud-volume'&&x.visible).sort((a,b)=>a.renderOrder-b.renderOrder);
 const values=slots.map(x=>{const u=x.material.uniforms;return {rect:u.rect.value.toArray(),cloud:u.cloud.value.toArray(),style:u.style.value.toArray(),depth:u.depthCodec.value.toArray()}})
 const page=compiled.uniforms.weatherPage.value.toArray();writeFileSync(dir+'/'+name+'.r8',compiled.uniforms.weatherShadowMap.value.image.data);
 data.views[name]={page,w:ww,h:hh,fov,eye:from,lens:[cam.projectionMatrix.elements[0],cam.projectionMatrix.elements[5]],basis:(new THREE.Matrix3()).setFromMatrix4(cam.matrixWorld).toArray(),count:values.length,cells:values}
 if(sky.fragmentShader.indexOf(SKY_COMMON)<0||slots.some(x=>x.material.fragmentShader!==cloudFS||x.material.vertexShader!==cloudVS))throw Error('adapter does not use the actual shared shaders')
}
atm.dispose();writeFileSync(dir+'/uniforms.json',JSON.stringify(data))
