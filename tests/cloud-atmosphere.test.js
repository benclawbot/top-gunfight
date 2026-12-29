import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import {SKY_COMMON, GROUND_SHADOW_GLSL, cloudFS, getCloudBake,NX,NY,NZ,VARIANTS,projectCloud,makeSwissWeatherField,SwissCloudGrid,makeSwissShadowPage,cloudShape} from '../src/cloud-volume.js'
import {createSwissAtmosphere} from '../src/swiss-atmosphere.js'
const eye=()=>new THREE.PerspectiveCamera(70,16/9,1,250000)
test('volume is padded, continuous-density and lit; reused across both renderers',()=>{
 const a=getCloudBake(),b=getCloudBake();assert.equal(a,b);assert.equal(a.pixels.length,2*NX*NY*NZ*VARIANTS)
 for(let k=0;k<VARIANTS;k++){let shell=0,lit=0,shade=0;
  for(let z=0;z<NZ;z++)for(let y=0;y<NY;y++)for(let x=0;x<NX;x++){
   const i=2*(x+(y+(z+k*NZ)*NY)*NX),d=a.pixels[i],t=a.pixels[i+1];
   if(!x||x===NX-1||!z||z===NZ-1||!y||y===NY-1)shell+=d;
   if(d>40&&t>180)lit++;if(d>150&&t<50)shade++;
  }
  assert.equal(shell,0);assert.ok(lit>200&&shade>200)
 }
})
test('geography anchored across camera translation and cell rollover; only wind moves clouds',()=>{
 const w=makeSwissWeatherField(),from={x:5199,z:2500},snapshot=a=>new Map(a.map(s=>[s.id,[s.pos.x,s.pos.y,s.pos.z,s.shape]]));
 const first=snapshot(w(from,0)),cross=snapshot(w({x:5201,z:2500},0)),wind=snapshot(w({x:5201,z:2500},10));
 let n=0;
 for(const [id,a] of first){const b=cross.get(id),c=wind.get(id);if(!c||!b)continue;n++;assert.deepEqual(a,b);
  assert.ok(Math.abs(c[0]-a[0]-10*SwissCloudGrid.windX)<1e-8);assert.equal(c[1],a[1]);assert.ok(Math.abs(c[2]-a[2]-10*SwissCloudGrid.windZ)<1e-8);assert.equal(a[3],c[3])}
 assert.ok(n>75)
})
test('bounded screen area handles +/- silhouette transforms, camera entry, distance and behind-camera culling',()=>{
 const m=eye().matrixWorld.elements;
 assert.deepEqual(Object.values(projectCloud({x:0,y:0,z:0},2500,m,1,1,18000,4000,-1.25)).slice(5,9),[-1,-1,1,1])
 assert.equal(projectCloud({x:50000,y:0,z:-100},500,m,1,1),null)
 assert.equal(projectCloud({x:0,y:0,z:4000},1000,m,1,1),null)
 assert.equal(projectCloud({x:5000,y:0,z:-100},500,m,1,1),null)
 const base=projectCloud({x:0,y:0,z:-3000},2250,m,1,1),mir=projectCloud({x:0,y:0,z:-3000},2250,m,1,1,18500,4600,cloudShape(3));
 assert.ok(mir.l<=base.l&&mir.r>=base.r)
})
test('512² terrain shadow cache is stable inside cells, continuous at page boundaries, not per-frame work',()=>{
 const get=makeSwissShadowPage(),a=get({x:0,z:0});const old=a.data.slice(),origin=[a.x,a.z],rev=a.revision;
 assert.ok(old.some(x=>x>180)&&old.some(x=>!x));assert.equal(old.length,512**2);
 const moving=get({x:100,z:90},4);assert.equal(moving.revision,rev);assert.deepEqual(moving.data,old);
 assert.ok(Math.abs(moving.x-origin[0]-4*SwissCloudGrid.windX)<1e-7)
 const next=get({x:13000,z:0},0),shift=(next.x-origin[0])/100;assert.equal(shift,128);assert.equal(next.revision,rev+1);
 let n=0;for(let z=10;z<502;z+=4)for(let x=10;x<375;x+=3){assert.equal(next.data[z*512+x],old[z*512+x+shift]);n++}
 assert.ok(n>14000)
})
test('actual Swiss adapter shares raw optical shader/panorama and supports both depth conventions + reversible resource disposal',()=>{
 const load=THREE.TextureLoader.prototype.load;THREE.TextureLoader.prototype.load=()=>new THREE.Texture()
 try{
  const sc=new THREE.Scene(),renderer={capabilities:{logarithmicDepthBuffer:true}},atm=createSwissAtmosphere(sc,renderer),camera=eye()
  camera.position.set(-350,1500,80);camera.lookAt(0,3100,-5500);camera.updateMatrixWorld(true);atm.update(camera,0,1)
  const first=sc.children.filter(x=>x.visible&&x.name==='bounded-cloud-volume')
  assert.ok(first.length>0&&first.length<40)
  for(const m of first){assert.equal(m.material.fragmentShader,cloudFS);assert.equal(m.material.uniforms.depthCodec.value.z,2);assert.equal(m.material.depthWrite,false);assert.equal(m.material.toneMapped,false);assert.ok(Math.abs(m.material.uniforms.style.value.w)>=1)}
  atm.update(camera,0,1);assert.equal(sc.children.filter(x=>x.name==='bounded-cloud-volume').length,first.length)
  assert.ok(sc.getObjectByName('daylight-atmosphere').material.fragmentShader.includes(SKY_COMMON))
  renderer.capabilities.logarithmicDepthBuffer=false;atm.update(camera,1,.75);assert.equal(first[0].material.uniforms.depthCodec.value.z,1)
  let prior=false;const mat=new THREE.MeshBasicMaterial();mat.onBeforeCompile=()=>prior=true;const sample=new THREE.Mesh(new THREE.PlaneGeometry(1,1),mat)
  atm.shadeModel(sample);const shader={...THREE.ShaderLib.basic,uniforms:{}};mat.onBeforeCompile(shader,renderer);
  assert.ok(prior&&shader.fragmentShader.includes(GROUND_SHADOW_GLSL)&&shader.fragmentShader.includes('outgoingLight*=weatherGroundShade(cloudGroundWS);'));
  assert.ok(shader.uniforms.weatherShadowMap.value.image.data.some(x=>x>0))
  const compiled=mat.onBeforeCompile;atm.shadeModel(sample);assert.equal(mat.onBeforeCompile,compiled)
  atm.dispose();assert.equal(sc.children.length,0);sample.geometry.dispose();mat.dispose()
 }finally{THREE.TextureLoader.prototype.load=load}
})
