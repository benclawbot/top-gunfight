// Isolated civilian visual flight. No combat, missions, weapon systems, navigation,
// targeting or original flight simulation code is imported by this entry point.
import * as THREE from 'three';
import {TilesRenderer,WGS84_ELLIPSOID,OBJECT_FRAME} from '3d-tiles-renderer/three';
import {DRACOLoader} from 'three/addons/loaders/DRACOLoader.js';
import {GLTFExtensionsPlugin,ReorientationPlugin,UnloadTilesPlugin} from '3d-tiles-renderer/three/plugins';
import {createSwissStreaming} from './swiss-streaming.js';
import {createCountryVisual} from './scenic-country.js';
import {sceneryDetailProfile} from './scenery-detail-profile.js';
import {installStructuralScenery} from './structural-scenery.js';
import {createScannedScenery} from './scanned-scenery.js';
import {dressScenery} from './swiss-scenery.js';
import {getFoliagePattern} from './foliage-material.js';
import {beginVisualFence,visualBusy,sceneryLayerFailures} from './scenery-readiness.js';
const $=id=>document.getElementById(id),rad=Math.PI/180,origin={lat:46.8,lon:8.1};
const buildingsURL='https://3d.geo.admin.ch/ch.swisstopo.swissbuildings3d.3d/v1/tileset.json';
const vegetationURL='https://3d.geo.admin.ch/ch.swisstopo.vegetation.3d/v1/tileset.json';
const mobile=matchMedia('(max-width: 700px), (pointer: coarse)').matches;
const nativeRatio=Math.min(1.25,devicePixelRatio||1);let renderer;
try{renderer=new THREE.WebGLRenderer({canvas:$('world'),antialias:true,powerPreference:'high-performance',logarithmicDepthBuffer:true});}
catch(e){$('loadmsg').textContent='WebGL 2 unavailable. Use the offline previews.';$('retry').hidden=false;throw e}
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.94;
let quality='auto';try{quality=localStorage.getItem('swiss-scenic-flight-quality')||'auto'}catch{}
if(!['auto','high','performance'].includes(quality))quality='auto';
let scale=quality==='performance'?.7:1;
function resize(){renderer.setPixelRatio(nativeRatio*scale);renderer.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}
const camera=new THREE.PerspectiveCamera(67,innerWidth/innerHeight,2,190000);
const scene=new THREE.Scene();scene.background=new THREE.Color(0x90c5e2);scene.fog=new THREE.FogExp2(0xb5d3e1,.000014);
resize();
scene.add(new THREE.HemisphereLight(0xe3f4ff,0x829273,2.05));const sun=new THREE.DirectionalLight(0xffe5bf,2.8);sun.position.set(-35000,60000,22000);scene.add(sun);
const skyTexture=new THREE.TextureLoader().load('sky.webp?v=36');skyTexture.colorSpace=THREE.SRGBColorSpace;
const sky=new THREE.Mesh(new THREE.SphereGeometry(170000,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,depthTest:false,fog:false,toneMapped:false,uniforms:{pic:{value:skyTexture}},vertexShader:'varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 ray;uniform sampler2D pic;void main(){vec3 d=normalize(ray);float u=atan(d.z,d.x)/6.283185+.5;float h=clamp(d.y,0.,1.);vec3 p=texture2D(pic,vec2(u,clamp(.12+h*.85,0.,1.))).rgb;vec3 c=mix(vec3(.66,.81,.9),p,smoothstep(0.,.22,h));gl_FragColor=vec4(c,1.);}'}));sky.frustumCulled=false;sky.renderOrder=-1000;scene.add(sky);
const streaming=createSwissStreaming({mobile});
function orient(tiles){tiles.registerPlugin(new ReorientationPlugin({lat:origin.lat*rad,lon:origin.lon*rad,recenter:true}));tiles.registerPlugin(new UnloadTilesPlugin())}
let country=null;
const scanned=createScannedScenery((name,opts)=>fetch('../'+name,opts));renderer.initTexture(getFoliagePattern());
const draco=new DRACOLoader();draco.setDecoderPath('../draco/');draco.setDecoderConfig({type:'wasm'});draco.setWorkerLimit(streaming.dracoWorkers);draco.preload();
const dp=sceneryDetailProfile(mobile);
function detailLayer(url,kind,p){const tiles=new TilesRenderer(url);tiles.errorTarget=p.errorTarget;tiles.maxDepth=p.maxDepth;tiles.fetchOptions={...tiles.fetchOptions,mode:'cors',cache:'force-cache'};tiles.registerPlugin(new GLTFExtensionsPlugin({dracoLoader:draco,autoDispose:false}));if(kind==='building')installStructuralScenery(tiles);dressScenery(tiles,kind==='vegetation',scanned);streaming.bindTiles(tiles,kind,kind==='vegetation'?1250:800);orient(tiles);scene.add(tiles.group);return tiles}
const buildings=detailLayer(buildingsURL,'building',dp.building),vegetation=detailLayer(vegetationURL,'vegetation',dp.vegetation);
const matrix=new THREE.Matrix4();WGS84_ELLIPSOID.getObjectFrame(origin.lat*rad,origin.lon*rad,0,0,0,0,matrix,OBJECT_FRAME);const world=matrix.clone().invert();
const geo=(lat,lon)=>WGS84_ELLIPSOID.getCartographicToPosition(lat*rad,lon*rad,0,new THREE.Vector3()).applyMatrix4(world);
const ray=new THREE.Raycaster(),down=new THREE.Vector3(0,-1,0),samplePos=new THREE.Vector3();
function groundAt(x,z){if(patch?.aligned&&patch.group.visible&&Math.abs(x-patch.group.position.x)<490&&Math.abs(z-patch.group.position.z)<490){samplePos.set(x,30000,z);ray.set(samplePos,down);ray.far=55000;const hits=ray.intersectObject(patch.ground,true);if(hits.length)return hits[0].point.y;}return country?.heightAt(x,z)??null;}
const plane=new THREE.Group();const white=new THREE.MeshStandardMaterial({color:0xe8edf0,roughness:.34,metalness:.14}),blue=new THREE.MeshStandardMaterial({color:0x287daa,roughness:.37,metalness:.12}),glass=new THREE.MeshStandardMaterial({color:0x28465a,metalness:.2,roughness:.22});
function addShape(geometry,mat,x,y,z,sx,sy,sz){const m=new THREE.Mesh(geometry,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);plane.add(m);return m}
addShape(new THREE.SphereGeometry(1,24,12),white,0,0,0,.78,.72,4.6);
addShape(new THREE.SphereGeometry(1,16,8),glass,0,.36,-.9,.64,.48,1.50);
addShape(new THREE.BoxGeometry(1,1,1),blue,0,-.1,.35,11.5,.19,1.75);
addShape(new THREE.BoxGeometry(1,1,1),white,0,.05,3.3,3.75,.14,.85);
addShape(new THREE.BoxGeometry(1,1,1),blue,0,.83,3.15,.15,1.65,.9);
scene.add(plane);
let entries=[],active=null,position=new THREE.Vector3(),yaw=0,clearance=320,heightGround=0,vel=95,desiredSpeed=95,paused=false,view='chase',ready=false,failed=false,bootAt=performance.now(),fence=null,frameLast=performance.now(),pendingRegion=null,patch=null,patchLoading=null,patchToken=0,travelled=0,patchRetryAfter=0,loadGroundTick=0,loadGround=null;
const keys=new Set(),tmp=new THREE.Vector3(),dir=new THREE.Vector3(),camTarget=new THREE.Vector3(),dummy=new THREE.Object3D();
function discardPatch(){if(!patch)return;patch.group.removeFromParent();patch.group.traverse(o=>{if(o.isInstancedMesh)o.dispose()});patch.ground.geometry.dispose();patch.ground.material.map?.dispose();patch.ground.material.dispose();patch=null;country?.setPatch(null);}
function selectStart(id){const r=entries.find(e=>e.id===id)||entries[0];if(!r)return;active=r;paused=false;$('pause').textContent='Pause';position.copy(r.pos);position.y=r.pos.y+1200;yaw=.38;clearance=320;heightGround=country?.heightAt(position.x,position.z)??position.y-clearance;position.y=heightGround+clearance;travelled=0;loadGround=null;loadGroundTick=0;ready=false;failed=false;bootAt=performance.now();fence?.dispose();fence=null;pendingRegion=r.id;$('loading').hidden=false;$('retry').hidden=true;$('progress').value=0;$('loadmsg').textContent='Preparing the visible terrain before flight…';$('title').textContent=r.name;discardPatch();patchToken++;patchLoading=null;country?.setPatch(null);activatePatch(r);}
function frameCamera(){dir.set(Math.sin(yaw),0,Math.cos(yaw));plane.position.copy(position);plane.rotation.y=yaw+Math.PI;plane.visible=view==='chase';
 if(view==='chase'){camera.position.copy(position).addScaledVector(dir,-24).add(new THREE.Vector3(0,11,0));camTarget.copy(position).addScaledVector(dir,180);camTarget.y-=140;}
 else{camera.position.copy(position).addScaledVector(dir,4.5).add(new THREE.Vector3(0,1.5,0));camTarget.copy(position).addScaledVector(dir,190);camTarget.y-=110;}
 camera.lookAt(camTarget);camera.updateMatrixWorld();sky.position.copy(camera.position);}
function updateLayers(){streaming.beginFrame();
  buildings.setCamera(camera);buildings.setResolutionFromRenderer(camera,renderer);buildings.update();vegetation.setCamera(camera);vegetation.setResolutionFromRenderer(camera,renderer);vegetation.update();}
const localTexture=new THREE.TextureLoader();const tex=async n=>{const t=await localTexture.loadAsync(n+'?v=36');t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());return t;};
let materialsPromise;function materials(){return materialsPromise??=Promise.all([tex('wall-diff.webp'),tex('roof-tiles-diff.webp'),tex('roof-slate-diff.webp'),tex('leaves.png'),tex('bark.webp')]).then(([wall,roof,slate,leaves,bark])=>({wall:new THREE.MeshLambertMaterial({map:wall,color:0xf1e6d0}),roof:new THREE.MeshLambertMaterial({map:roof,side:THREE.DoubleSide}),slate:new THREE.MeshLambertMaterial({map:slate,side:THREE.DoubleSide}),leaves:new THREE.MeshLambertMaterial({map:leaves}),bark:new THREE.MeshLambertMaterial({map:bark})}));}
function inst(group,geo,mat,rows,place){if(!rows.length)return;const mesh=new THREE.InstancedMesh(geo,mat,rows.length);rows.forEach((a,i)=>{dummy.position.set(0,0,0);dummy.rotation.set(0,0,0);dummy.scale.set(1,1,1);place(a,dummy);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix)});mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingSphere();group.add(mesh);}
const box=new THREE.BoxGeometry(1,1,1),canopy=new THREE.SphereGeometry(1,6,4),trunk=new THREE.CylinderGeometry(.16,.22,1,5);
function roofGeo(){const g=new THREE.BufferGeometry(),a=[-.5,0,-.5,.5,0,-.5,-.5,1,0,.5,1,0,-.5,0,.5,.5,0,.5];g.setAttribute('position',new THREE.Float32BufferAttribute(a,3));g.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,1,0,0,.5,1,.5,0,1,1,1],2));g.setIndex([0,2,1,1,2,3,2,4,3,3,4,5,0,4,2,1,3,5]);g.computeVertexNormals();return g}
const roof=roofGeo();
async function activatePatch(r){const token=++patchToken;patchLoading=r.id;const prefix=r.path?r.path+'/':'';
 try{const [data,bytes,m,aerial]=await Promise.all([fetch(prefix+'scene.json?v=36').then(res=>{if(!res.ok)throw Error('patch');return res.json()}),fetch(prefix+'ground.u16?v=36').then(res=>{if(!res.ok)throw Error('grid');return res.arrayBuffer()}),materials(),tex(prefix+'aerial.webp')]);if(token!==patchToken){aerial.dispose();return;}
  const grid=new Uint16Array(bytes);const center=grid[100*data.grid+100]*data.heightScale;
  const g=new THREE.Group(),houses=new THREE.Group(),trees=new THREE.Group();g.add(houses,trees);
  const positions=[],uv=[],indices=[],n=data.grid;for(let j=0;j<n;j++)for(let i=0;i<n;i++){positions.push(500-i*5,grid[j*n+i]*data.heightScale-center,j*5-500);uv.push(i/(n-1),j/(n-1))}
  for(let j=0;j<n-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i,b=a+1,c=a+n,d=c+1;indices.push(a,b,c,b,d,c)}
  // Eighty metres of overlap and a decorative edge skirt avoid sky cracks
  // where the high-detail patch and coarse base have different elevations.
  const perimeter=[];for(let i=0;i<n;i++)perimeter.push(i);for(let j=1;j<n;j++)perimeter.push(j*n+n-1);for(let i=n-2;i>=0;i--)perimeter.push((n-1)*n+i);for(let j=n-2;j>=1;j--)perimeter.push(j*n);
  const topCount=positions.length/3;
  for(const k of perimeter){positions.push(positions[k*3],positions[k*3+1]-320,positions[k*3+2]);uv.push(uv[k*2],uv[k*2+1]);}
  for(let i=0;i<perimeter.length;i++){const j=(i+1)%perimeter.length,a=perimeter[i],b=perimeter[j],c=topCount+i,d=topCount+j;indices.push(a,b,c,b,d,c)}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(indices);geo.computeVertexNormals();const ground=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:aerial,toneMapped:false,side:THREE.DoubleSide}));g.add(ground);

  // Local artistic scenery uses rounded visual placements; never participates in
  // flight collision, mission, targeting or navigational data.
  inst(houses,box,m.wall,data.houses,(a,d)=>{const [x,y,f,L,W,e]=a;d.position.set(500-x,f-center+e/2,y-500);d.scale.set(L,e,W);d.rotation.y=a[7]+Math.PI});
  for(const style of [0,1,2])inst(houses,roof,style===0?m.roof:m.slate,data.houses.filter(a=>a[8]===style),(a,d)=>{const [x,y,f,L,W,e,r,ang]=a;d.position.set(500-x,f-center+e,y-500);d.scale.set(L+.5,Math.max(.8,r-e),W+.5);d.rotation.y=ang+Math.PI});
  // Visual tree samples are thinned in very dense remote patches.
  const rows=data.trees.filter((a,i)=>data.trees.length<9000||i%2===0);
  const cells=new Map();for(const a of rows){const k=Math.floor(a[0]/200)+','+Math.floor(a[1]/200);if(!cells.has(k))cells.set(k,[]);cells.get(k).push(a)}
  for(const cell of cells.values()){inst(trees,canopy,m.leaves,cell,(a,d)=>{d.position.set(500-a[0],a[2]-center+a[3]*.64,a[1]-500);d.scale.set(a[4],a[3]*.40,a[4]*.88);d.rotation.y=a[5]*1.2});
   inst(trees,trunk,m.bark,cell.filter((a,i)=>i%3===0),(a,d)=>{d.position.set(500-a[0],a[2]-center+a[3]*.26,a[1]-500);d.scale.set(a[3]*.1,a[3]*.52,a[3]*.1)});}

  g.position.copy(r.pos);const h=country?.heightAt(r.pos.x,r.pos.z);if(h!==null)g.position.y=h;g.visible=false;scene.add(g);discardPatch();patch={id:r.id,name:r.name,group:g,ground,houses,trees,aligned:h!==null,buildings:data.houses.length,canopies:rows.length};patchLoading=null;
 }catch(e){if(token===patchToken){patchLoading=null;patchRetryAfter=performance.now()+5000;}}
}
function patchTick(){let closest=null,best=Infinity;for(const r of entries){const d=Math.hypot(position.x-r.pos.x,position.z-r.pos.z);if(d<best){best=d;closest=r}}
 if(closest&&best<4000&&patch?.id!==closest.id&&patchLoading!==closest.id&&performance.now()>patchRetryAfter)activatePatch(closest);
 if(patch){if(!patch.aligned){const h=groundAt(patch.group.position.x,patch.group.position.z);if(h!==null){patch.group.position.y=h;patch.aligned=true;}}
 const d=Math.hypot(position.x-patch.group.position.x,position.z-patch.group.position.z);patch.group.visible=patch.aligned&&d<2500;country?.setPatch(patch.group.visible?patch.group:null);
 // Baked decoration provides a visible local fallback while native detail tiles
 // are absent. Do not draw duplicate decorative geometry if the provider layers render.
 patch.houses.visible=buildings.visibleTiles.size===0;patch.trees.visible=vegetation.visibleTiles.size===0;
 if(d>6000)discardPatch();}
}
function input(key,on){on?keys.add(key):keys.delete(key)}
addEventListener('keydown',e=>{if(e.target?.matches?.('select,input,textarea'))return;if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space'].includes(e.code))e.preventDefault();if(!e.repeat&&e.code==='KeyC')toggleView();if(!e.repeat&&e.code==='Space')togglePause();input(e.code,true)});
addEventListener('keyup',e=>input(e.code,false));addEventListener('blur',()=>keys.clear());for(const b of document.querySelectorAll('[data-key]')){const k=b.dataset.key;b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);input(k,true)};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>input(k,false);}
function toggleView(){view=view==='chase'?'forward':'chase';$('view').textContent=view==='chase'?'Chase camera':'Forward view';}function togglePause(){paused=!paused;$('pause').textContent=paused?'Resume':'Pause'}
$('view').onclick=toggleView;$('pause').onclick=togglePause;$('slow').onclick=()=>desiredSpeed=Math.max(35,desiredSpeed-25);$('fast').onclick=()=>desiredSpeed=Math.min(230,desiredSpeed+25);
$('hide').onclick=()=>{$('hud').hidden=!$('hud').hidden;$('hide').textContent=$('hud').hidden?'Show controls':'Hide controls'};
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{});
$('graphics').value=quality;$('graphics').onchange=()=>{quality=$('graphics').value;scale=quality==='performance'?.7:1;try{localStorage.setItem('swiss-scenic-flight-quality',quality)}catch{}resize()};
$('jump').onclick=()=>selectStart($('start').value);$('retry').onclick=()=>selectStart(active?.id);addEventListener('resize',resize);
let gpY=false,groundTick=0,frameCount=0,elapsed=0,fps=0,lastScale=0,lastHUD=0;
function move(dt,t){const g=Array.from(navigator.getGamepads?.()||[]).find(p=>p?.connected);const axis=(v)=>Math.abs(v||0)>.14?v:0;let turn=(keys.has('ArrowRight')||keys.has('KeyD')?1:0)-(keys.has('ArrowLeft')||keys.has('KeyA')?1:0),climb=(keys.has('ArrowUp')?1:0)-(keys.has('ArrowDown')?1:0),throttle=(keys.has('KeyW')?1:0)-(keys.has('KeyS')?1:0);
 if(g){turn+=axis(g.axes[0]);climb-=axis(g.axes[1]);throttle+=(g.buttons[7]?.value||0)-(g.buttons[6]?.value||0);const y=!!g.buttons[3]?.pressed;if(y&&!gpY)toggleView();gpY=y;}
 if(paused)return;yaw+=THREE.MathUtils.clamp(turn,-1,1)*dt*.72;clearance=THREE.MathUtils.clamp(clearance+climb*dt*145,230,2200);desiredSpeed=THREE.MathUtils.clamp(desiredSpeed+throttle*dt*70,35,230);vel+=(desiredSpeed-vel)*Math.min(1,dt*1.8);
 position.x+=Math.sin(yaw)*vel*dt;position.z+=Math.cos(yaw)*vel*dt;travelled+=vel*dt;
 // The public visual coverage has a finite country-sized envelope. Keep this
 // sightseeing camera inside its approximate visual coverage, not a flight plan.
 if(Math.abs(position.x)>200000||Math.abs(position.z)>155000){position.x=THREE.MathUtils.clamp(position.x,-200000,200000);position.z=THREE.MathUtils.clamp(position.z,-155000,155000);yaw+=Math.PI*.5;}
 if(t-groundTick>480){country?.photoUpdate(position,dir);const h=groundAt(position.x,position.z);if(h!==null)heightGround=h;groundTick=t;patchTick();}
 position.y+=(heightGround+clearance-position.y)*Math.min(1,dt*1.5);position.y=Math.max(position.y,heightGround+180);
}
function loop(t){requestAnimationFrame(loop);const raw=t-frameLast;frameLast=t;const dt=Math.min(.07,Math.max(0,raw/1000));if(active&&ready)move(dt,t);frameCamera();updateLayers();
 renderer.render(scene,camera);
 if(active&&!ready&&!failed){
  if(t-loadGroundTick>480){country?.photoUpdate(position,dir);patchTick();loadGround=groundAt(position.x,position.z);loadGroundTick=t;}const terrainReady=!!country;const h=loadGround;
  $('progress').value=terrainReady?2:1;
  if(terrainReady&&h!==null){heightGround=h;position.y=heightGround+clearance;$('progress').value=3;$('loadmsg').textContent='Preparing the baked ground and first visible image…';
   const localReady=patch?.id===active.id&&patch.group.visible;
   if(scanned.ready()&&localReady&&(country.photoTiles>=3||t-bootAt>12000)&&t-bootAt>600){if(!fence)fence=beginVisualFence(renderer);else if(fence.poll()){fence.dispose();fence=null;ready=true;$('progress').value=4;$('loading').hidden=true;pendingRegion=null;}}
  }
  if(!ready&&t-bootAt>45000){failed=true;$('loadmsg').textContent='The scenic assets did not finish loading. Retry or use the offline previews.';$('retry').hidden=false;}
 }
 if(raw>0&&raw<1000&&ready){frameCount++;elapsed+=raw}
 if(elapsed>=1000){fps=frameCount*1000/elapsed;frameCount=0;elapsed=0;if(quality==='auto'&&t-lastScale>2500){if(fps<24&&scale>.66){scale=Math.max(.66,scale*.85);resize();lastScale=t}else if(fps>53&&scale<.99){scale=Math.min(1,scale*1.08);resize();lastScale=t;}}}
 if(t-lastHUD>450){lastHUD=t;$('speed').textContent=Math.round(vel*3.6)+' km/h';$('height').textContent=Math.round(clearance)+' m';$('fps').textContent=fps?Math.round(fps)+' · '+Math.round(scale*100)+'%':'—';const local=patch?.group.visible?patch.name:'None nearby';$('detail').textContent='Photo tiles '+(country?.photoTiles||0)+' · Building tiles '+buildings.visibleTiles.size+' · Vegetation tiles '+vegetation.visibleTiles.size+' · Baked local fallback: '+local;$('statusLine').textContent=ready?'Continuous civilian flight · visual scenery streams as you fly':'Loading terrain and visual detail…';}
 window.scenicFlightStats={ready,mode:'civilian',terrainTiles:country?.meshCount||0,photoTiles:country?.photoTiles||0,buildingTiles:buildings.visibleTiles.size,vegetationTiles:vegetation.visibleTiles.size,patch:patch?.group.visible?patch.id:null,patchBuildings:patch?.houses.visible&&patch.group.visible?patch.buildings:0,patchCanopy:patch?.trees.visible&&patch.group.visible?patch.canopies:0,insideBakedArea:!!(patch?.group.visible&&Math.abs(position.x-patch.group.position.x)<490&&Math.abs(position.z-patch.group.position.z)<490),active:active?.id,rendered:renderer.info.render.calls,fps,scale,providerFailures:(country?.failed||0)+sceneryLayerFailures(buildings)+sceneryLayerFailures(vegetation),paused,view,travelled};
}
async function boot(){const [catalog,anchors]=await Promise.all([fetch('regions.json?v=36').then(r=>r.json()),fetch('flight-anchors.json?v=37').then(r=>r.json())]);country=await createCountryVisual(scene,world,matrix,renderer);entries=catalog.regions.filter(r=>anchors[r.id]).map(r=>({...r,pos:geo(...anchors[r.id])}));for(const r of entries){const opt=document.createElement('option');opt.value=r.id;opt.textContent=r.name;$('start').append(opt)}const initial=new URLSearchParams(location.search).get('region');$('start').value=entries.some(e=>e.id===initial)?initial:'foothills';selectStart($('start').value);requestAnimationFrame(loop)}
boot().catch(e=>{$('loadmsg').textContent='Could not prepare the scenic flight.';$('retry').hidden=false;console.error(e)});
