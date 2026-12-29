// Standalone civilian visual viewer. No imports from the flight/game runtime.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
const $=id=>document.getElementById(id), progress=(value,msg)=>{$('progress').value=value;$('status').textContent=msg};
const canvas=$('view');let renderer;
try {renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});} catch(e){$('status').textContent='WebGL unavailable on this device.';$('retry').hidden=false;throw e}
renderer.setPixelRatio(Math.min(1.25,devicePixelRatio));renderer.setSize(innerWidth,innerHeight,false);
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.96;
const scene=new THREE.Scene();scene.background=new THREE.Color(0xa9c9da);scene.fog=new THREE.Fog(0xb7d2df,365,950);
const camera=new THREE.PerspectiveCamera(48,innerWidth/innerHeight,.5,1800);camera.position.set(-55,165,80);
const controls=new OrbitControls(camera,canvas);controls.enableDamping=true;controls.dampingFactor=.08;controls.minDistance=45;controls.maxDistance=470;controls.minPolarAngle=.19;controls.maxPolarAngle=1.10;controls.target.set(0,44,-255);
const hemi=new THREE.HemisphereLight(0xe4f2ff,0xb0b5aa,2.0);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xffe6bd,2.75);sun.position.set(-420,700,190);scene.add(sun);
const texLoader=new THREE.TextureLoader();
async function texture(name,linear=false){const t=await texLoader.loadAsync(name+"?v=35");if(!linear)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),8);return t;}
async function read(name,kind){const r=await fetch(name+"?v=35");if(!r.ok)throw Error('Missing local scenic asset: '+name);return r[kind]()}
const dummy=new THREE.Object3D(), local=(x,y,h)=>new THREE.Vector3(x-500,h,500-y);
const col=new THREE.Color();
let model, height, stats, mode='fly', start=performance.now(), frames=0, fps=0,last=start,frameMs=0;
function sample(x,y){const n=model.grid,u=THREE.MathUtils.clamp(x/5,0,n-1.00001),v=THREE.MathUtils.clamp(y/5,0,n-1.00001),ix=Math.floor(u),iy=Math.floor(v),a=u-ix,b=v-iy;return model.heightScale*((1-a)*(1-b)*height[iy*n+ix]+a*(1-b)*height[iy*n+ix+1]+(1-a)*b*height[(iy+1)*n+ix]+a*b*height[(iy+1)*n+ix+1]);}
function buildGround(aerial){const n=model.grid,pos=[],uv=[],ids=[];for(let y=0;y<n;y++)for(let x=0;x<n;x++){pos.push(x*5-500,height[y*n+x]*model.heightScale,500-y*5);uv.push(x/(n-1),y/(n-1));}
for(let y=0;y<n-1;y++)for(let x=0;x<n-1;x++){const a=y*n+x,b=a+1,c=a+n,d=c+1; ids.push(a,b,c,b,d,c)}
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ids);g.computeVertexNormals();
const mesh=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:aerial,toneMapped:false}));scene.add(mesh);
}
function instances(geometry,material,items,fn){if(!items.length)return;const mesh=new THREE.InstancedMesh(geometry,material,items.length);for(let i=0;i<items.length;i++){dummy.position.set(0,0,0);dummy.rotation.set(0,0,0);dummy.scale.set(1,1,1);fn(dummy,items[i],i,mesh);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);}mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;mesh.computeBoundingSphere();scene.add(mesh);return mesh;}
function gable(cap=false){// normalized unit ridge along x, lower plane y=0, ridge y=1.
 const p=[-0.5,0,-0.5,.5,0,-.5,-.5,1,0,.5,1,0,-.5,0,.5,.5,0,.5], triangles=[0,2,1,1,2,3,2,4,3,3,4,5,0,4,2,1,3,5];let pos=[],uv=[];const range=cap?[12,18]:[0,12];for(let i=range[0];i<range[1];i++){let j=triangles[i]*3;pos.push(...p.slice(j,j+3));uv.push(p[j]+.5,p[j+1]===1?.5:p[j+2]+.5)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.computeVertexNormals();return g;
}
function houseDetails(textures){
 const wallMat=new THREE.MeshStandardMaterial({map:textures.wall,normalMap:textures.wallN,normalScale:new THREE.Vector2(.18,.18),roughness:.83,side:THREE.DoubleSide});
 const roofGeo=gable();const capGeo=gable(true);
 const roofMats=[new THREE.MeshStandardMaterial({map:textures.roof,normalMap:textures.roofN,roughness:.77,side:THREE.DoubleSide}),new THREE.MeshStandardMaterial({map:textures.slate,normalMap:textures.slateN,roughness:.85,side:THREE.DoubleSide}),new THREE.MeshStandardMaterial({map:textures.slate,normalMap:textures.slateN,roughness:.85,side:THREE.DoubleSide})];
 const house=model.houses;
 instances(new THREE.BoxGeometry(1,1,1),wallMat,house,(d,a,i,m)=>{const [x,y,f,L,W,e,r,angle]=a;const bottom=Math.min(f,sample(x-L*.25,y-W*.25),sample(x+L*.25,y+W*.25))-.7;d.position.copy(local(x,y,(f+e+bottom)/2));d.scale.set(L,f+e-bottom,W);d.rotation.y=angle;const palette=[0xf1e6d3,0xc9b99c,0xe1d9cb,0xc4c9c4,0xb5a98d];m.setColorAt(i,col.setHex(palette[i%palette.length]));});
 instances(capGeo,wallMat,house,(d,a,i,m)=>{const [x,y,f,L,W,e,r,angle]=a;d.position.copy(local(x,y,f+e));d.scale.set(L,Math.max(1,r-e),W);d.rotation.y=angle;m.setColorAt(i,col.setHex(0xe8e2d4));});
 for(let style=0;style<3;style++)instances(roofGeo,roofMats[style],house.filter(a=>a[8]===style),(d,a,i,m)=>{const [x,y,f,L,W,e,r,angle]=a;d.position.copy(local(x,y,f+e));d.scale.set(L+.55,Math.max(1,r-e),W+.55);d.rotation.y=angle;m.setColorAt(i,col.setHex(style===0?0xc6a495:style===1?0x829398:0xc2c6c8));});
 const windows=[],frames=[],doors=[];for(const a of house){const [x,y,f,L,W,e,r,ang]=a;const count=Math.max(1,Math.min(12,Math.floor(L/3.5))),floors=Math.min(3,Math.max(1,Math.round(e/2.8)));const c=Math.cos(ang),s=Math.sin(ang);
 for(const sign of [-1,1])for(let floor=0;floor<floors;floor++)for(let j=0;j<count;j++){let u=(j+.5)*L/count-L*.5,v=sign*(W/2+.035),xx=x+c*u+s*v,yy=y+s*u-c*v,h=f+.95+floor*2.65;if(h+1.1>f+e)continue;frames.push([xx,yy,h,ang,1.22,1.32,.12]);windows.push([xx+s*sign*.07,yy-c*sign*.07,h,ang,1.0,1.08,.09]);}
 let v=W/2+.055;doors.push([x+s*v,y-c*v,f+1.05,ang,1.05,2.1,.15]);}
 for(const [array,mat] of [[frames,new THREE.MeshStandardMaterial({color:0xd3c5ac,roughness:.6})],[windows,new THREE.MeshStandardMaterial({color:0x283e46,roughness:.23,metalness:.15})],[doors,new THREE.MeshStandardMaterial({color:0x504134,roughness:.85})]])instances(new THREE.BoxGeometry(1,1,1),mat,array,(d,a)=>{d.position.copy(local(a[0],a[1],a[2]));d.rotation.y=a[3];d.scale.set(a[4],a[5],a[6])});
}
function forestry(leaves,bark){
 const trunk=new THREE.MeshLambertMaterial({map:bark,color:0xbbb097});
 const foliage=new THREE.MeshLambertMaterial({map:leaves});
 const fine=new THREE.SphereGeometry(1,9,6),coarse=new THREE.SphereGeometry(1,6,4);
 for(const geometry of [fine,coarse]){const p=geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.095*Math.sin(x*13+z*7)*Math.cos(y*11);p.setXYZ(i,x*k,y*k,z*k)}geometry.computeVertexNormals()}
 const cells=new Map();for(const a of model.trees){const k=Math.floor(a[0]/200)+','+Math.floor(a[1]/200);if(!cells.has(k))cells.set(k,[]);cells.get(k).push(a)}
 for(const [k,trees] of cells){
 const near=trees.filter(a=>a[1]>675&&a[3]<28);
 const far=trees.filter(a=>!(a[1]>675&&a[3]<28));
 instances(new THREE.CylinderGeometry(.12,.22,1,5),trunk,near,(d,a)=>{d.position.copy(local(a[0],a[1],a[2]+a[3]*.26));d.scale.set(Math.max(1,a[3]*.1),a[3]*.52,Math.max(1,a[3]*.1));});
 const draw=(d,a,i,m)=>{const [x,y,h,ht,r,k]=a;const dense=ht>15;d.position.copy(local(x,y,h+ht*(dense?.60:.65)));d.scale.set(r*(dense?1.12:1.0),ht*(dense?.42:.38),r*(.83+.07*k));d.rotation.y=i*2.39996;let tint=[0xb4c29c,0xc7d3aa,0xbccca9,0x9bb895,0xc5cf9c][k];m.setColorAt(i,col.setHex(tint))};
 instances(fine,foliage,near,draw);instances(coarse,foliage,far,draw);
 }

}
function select(next){mode=next;dirty=true;for(const id of ['fly','orbit','close','overview'])$(id).classList.toggle('active',id===next);controls.enabled=next!=='fly';start=performance.now();
 if(next==='close'){controls.target.set(120,48,-320);camera.position.set(45,150,-165)}
 if(next==='overview'){controls.target.set(0,75,-130);camera.position.set(-40,380,175)}
 if(next==='fly')$('help').textContent='An automated scenic camera over the baked 1 km² landscape.';
 else $('help').textContent='Drag to orbit. Scroll or pinch to zoom. Right drag to pan.';
 controls.update();
}
controls.addEventListener('start',()=>{if(mode==='fly')select('orbit')});
for(const id of ['fly','orbit','close','overview'])$(id).onclick=()=>select(id);
$('full').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>{})};
$('retry').onclick=()=>location.reload();
addEventListener('resize',()=>{renderer.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();dirty=true;});
let ready=false,dirty=true,previousMode='';controls.addEventListener('change',()=>{dirty=true});
function animate(t){if(!ready)return;requestAnimationFrame(animate);let delta=t-last;if(delta>0&&delta<1000){frames++;frameMs+=delta}last=t;
 if(mode==='fly'){const q=(t-start)*.00019,angle=q+.2;camera.position.set(95+190*Math.sin(angle),180+12*Math.sin(q*.8),-135+110*Math.cos(angle));camera.lookAt(120+55*Math.sin(q+.6),45,-300+30*Math.sin(q*.5));}
 else {controls.target.x=THREE.MathUtils.clamp(controls.target.x,-350,350);controls.target.z=THREE.MathUtils.clamp(controls.target.z,-350,300);controls.update()}
 if(mode==='fly'||dirty||previousMode!==mode){renderer.render(scene,camera);dirty=false;previousMode=mode;}
 if(frameMs>=800){fps=frames*1000/frameMs;frames=0;frameMs=0;$('stats').innerHTML='<b>'+model.houses.length+'</b> buildings · <b>'+model.trees.length.toLocaleString()+'</b> canopy samples · '+(mode==='fly'?Math.round(fps)+' FPS':'On-demand view')+' · '+renderer.info.render.calls+' draws';}
 window.scenicStats={ready:true,mode,buildings:model.houses.length,trees:model.trees.length,triangles:renderer.info.render.triangles,calls:renderer.info.render.calls,fps};
}
async function boot(){progress(0,'Loading the baked elevation grid, aerial image and materials…');
 const [data,bytes,aerial,sky]=await Promise.all([read('scene.json','json'),read('ground.u16','arrayBuffer'),texture('aerial.webp'),texture('sky.webp')]);scene.background=sky;model=data;height=new Uint16Array(bytes);if(model.schema!==1||height.length!==model.grid**2||!model.houses.length||!model.trees.length)throw Error('Invalid baked scenery');progress(1,'Building the ground mesh…');buildGround(aerial);
 const names=['wall-diff.webp','wall-nor_gl.webp','roof-tiles-diff.webp','roof-tiles-nor_gl.webp','roof-slate-diff.webp','roof-slate-nor_gl.webp','leaves.png','bark.webp'];
 const [wall,wallN,roof,roofN,slate,slateN,leaves,bark]=await Promise.all(names.map((n,i)=>texture(n,[1,3,5].includes(i))));progress(2,'Assembling the textured houses and canopy…');houseDetails({wall,wallN,roof,roofN,slate,slateN});forestry(leaves,bark);
 progress(3,'Preparing the first rendered frame…');select('fly');renderer.compile(scene,camera);renderer.render(scene,camera);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 progress(4,'Ready');$('loading').hidden=true;ready=true;last=performance.now();requestAnimationFrame(animate);
}
boot().catch(e=>{$('status').textContent=e.message;$('retry').hidden=false;console.error(e)});
