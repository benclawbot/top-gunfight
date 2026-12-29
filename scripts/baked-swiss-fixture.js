import * as THREE from 'three';
import {createBakedSwissVisual} from '../src/baked-swiss-visual.js';
import {groundPhotos} from '../src/swiss-imagery.js';
const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(960,540);renderer.outputColorSpace=THREE.SRGBColorSpace;document.body.style.margin='0';document.body.append(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color(0x95c8e2);scene.add(new THREE.HemisphereLight(0xe8f4ff,0x8f9b86,2));const sun=new THREE.DirectionalLight(0xffeccc,2);sun.position.set(-450,600,-100);scene.add(sun);
const camera=new THREE.PerspectiveCamera(52,960/540,.5,2500);camera.position.set(-110,180,-80);camera.lookAt(-100,30,270);camera.updateMatrixWorld();
const [data,buf,anchors]=await Promise.all([fetch('/scenic/scene.json').then(r=>r.json()),fetch('/scenic/ground.u16').then(r=>r.arrayBuffer()),fetch('/scenic/flight-anchors.json').then(r=>r.json())]);
const arr=new Uint16Array(buf),n=data.grid,center=arr[Math.floor(n/2)*(n+1)]*data.heightScale,pos=[],uv=[],idx=[];
for(let j=0;j<n;j++)for(let i=0;i<n;i++){pos.push(500-i*5,arr[j*n+i]*data.heightScale-center,j*5-500);uv.push(i/(n-1),j/(n-1))}
for(let j=0;j<n-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i,b=a+1,c=a+n,d=c+1;idx.push(a,b,c,b,d,c)}
const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
const terrain=new THREE.EventDispatcher();terrain.group=new THREE.Group();terrain.visibleTiles=new Set([{}]);scene.add(terrain.group);const mesh=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:0x7d8e68,roughness:1}));terrain.group.add(mesh);
const [lat,lon]=anchors.foothills;let requests=0;const baked=createBakedSwissVisual({scene,terrain,toLocal:(a,b)=>Math.abs(a-lat)+Math.abs(b-lon)<1e-7?{x:0,y:0,z:0}:{x:50000,y:0,z:50000},fetcher:(url,opts)=>{requests++;return fetch(url,opts)}});
const photos=groundPhotos(terrain,'https://invalid.example/{z}/{x}/{y}',false,null,baked);
terrain.dispatchEvent({type:'load-model',scene:terrain.group});scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);
baked.update(camera,false,{},performance.now());renderer.render(scene,camera);window.fixture={stage:'baseline',requests,stats:baked.status(),gl:renderer.getContext().getError()};
window.startBaked=()=>{let begin=performance.now();const tick=()=>{baked.update(camera,true,{buildings:0,vegetation:0},performance.now());renderer.render(scene,camera);let stats=baked.status();if(stats.active&&baked.uniforms.bakedSwissStrength.value>=.95){window.fixture={stage:'ready',requests,stats,gl:renderer.getContext().getError(),draws:renderer.info.render.calls,triangles:renderer.info.render.triangles};return}if(performance.now()-begin>20000){window.fixture={stage:'failed',requests,stats};return}requestAnimationFrame(tick)};tick()};
window.nativeDetail=()=>{baked.update(camera,true,{buildings:1,vegetation:1},performance.now()+1000);renderer.render(scene,camera);window.fixture={stage:'native',stats:baked.status(),strength:baked.uniforms.bakedSwissStrength.value,gl:renderer.getContext().getError()}};
window.disableBaked=()=>{baked.update(camera,false,{},performance.now()+2000);renderer.render(scene,camera);window.fixture={stage:'disabled',stats:baked.status(),strength:baked.uniforms.bakedSwissStrength.value,gl:renderer.getContext().getError()};};
