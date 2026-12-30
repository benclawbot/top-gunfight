// Coarsened decorative assets attached only to the existing Swiss free-flight
// presentation. Never added to terrain queries, collision or other game systems.
import * as THREE from 'three';
const ROOT='scenic/';
const box=new THREE.BoxGeometry(1,1,1),crown=new THREE.SphereGeometry(1,8,5),trunk=new THREE.CylinderGeometry(.12,.2,1,5),quad=new THREE.PlaneGeometry(1,1);
const d=new THREE.Object3D(),color=new THREE.Color();
const roof=new THREE.BufferGeometry();
roof.setAttribute('position',new THREE.Float32BufferAttribute([-.5,0,-.5,.5,0,-.5,-.5,1,0,.5,1,0,-.5,0,.5,.5,0,.5],3));
roof.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,1,0,0,.5,1,.5,0,1,1,1],2));roof.setIndex([0,2,1,1,2,3,2,4,3,3,4,5,0,4,2,1,3,5]);roof.computeVertexNormals();
export const BAKED_SWISS_GLSL='uniform sampler2D bakedSwissPhoto; uniform vec4 bakedSwissRect; uniform float bakedSwissStrength;';
export const BAKED_SWISS_COLOR=[
 'if (bakedSwissStrength > 0.001) {',
 'vec2 bUV = vec2(bakedSwissRect.x-photoPosition.x,photoPosition.z-bakedSwissRect.y)/bakedSwissRect.z+vec2(.5);',
 'vec2 bEdge=min(bUV,vec2(1.)-bUV);float bFade=smoothstep(0.,.07,min(bEdge.x,bEdge.y));',
 'if(bFade>.001) diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(bakedSwissPhoto,clamp(bUV,0.,1.)).rgb,bFade*bakedSwissStrength);',
 '}'
].join('\n');
function batches(items){const cells=new Map();for(const a of items){const k=Math.floor(a[0]/200)+','+Math.floor(a[1]/200);if(!cells.has(k))cells.set(k,[]);cells.get(k).push(a)}return cells.values()}
function add(group,geometry,material,items,place){if(!items.length)return;const m=new THREE.InstancedMesh(geometry,material,items.length);
 for(let i=0;i<items.length;i++){d.position.set(0,0,0);d.scale.set(1,1,1);d.rotation.set(0,0,0);place(d,items[i],i,m);d.updateMatrix();m.setMatrixAt(i,d.matrix)}
 m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;m.computeBoundingSphere();m.castShadow=m.receiveShadow=true;group.add(m)}
export function createBakedSwissVisual({scene,terrain,toLocal,mobile=false,fetcher=globalThis.fetch,loader=new THREE.TextureLoader()}){
 const group=new THREE.Group();group.name='Coarsened decorative scenic assets';group.visible=false;scene.add(group);
 const placeholder=new THREE.DataTexture(new Uint8Array([255,255,255,255]),1,1,THREE.RGBAFormat);placeholder.colorSpace=THREE.SRGBColorSpace;placeholder.needsUpdate=true;
 const uniforms={bakedSwissPhoto:{value:placeholder},bakedSwissRect:{value:new THREE.Vector4(0,0,1000,1)},bakedSwissStrength:{value:0}};
 let enabled=false,closed=false,catalogue=null,cataloguePending=false,catalogueFailed=false,pending=null,active=null,token=0,materialPromise=null,materialSet=null,lastUpdate=0,retryAt=0,blend=0,pendingStarted=0;
 const ray=new THREE.Raycaster(),p=new THREE.Vector3(),down=new THREE.Vector3(0,-1,0);
 async function json(path){const r=await fetcher(path,{signal:AbortSignal.timeout(10000)});if(!r.ok)throw Error('scenery unavailable');return r.json()}
 async function bytes(path){const r=await fetcher(path,{signal:AbortSignal.timeout(10000)});if(!r.ok)throw Error('grid unavailable');return r.arrayBuffer()}
 async function texture(path,linear=false){const t=await loader.loadAsync(ROOT+path+'?v=36');if(!linear)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=mobile?2:8;return t}
 function hide(){group.visible=false;uniforms.bakedSwissStrength.value=0;blend=0}
 function clear(){if(active){group.remove(active.root);active.root.traverse(o=>{if(o.isInstancedMesh)o.dispose()});active.photo.dispose();active=null}uniforms.bakedSwissPhoto.value=placeholder;hide()}
 async function readCatalogue(){cataloguePending=true;try{const [c,a]=await Promise.all([json(ROOT+'regions.json?v=36'),json(ROOT+'flight-anchors.json?v=37')]);if(!closed)catalogue=c.regions.filter(r=>Array.isArray(a[r.id])).map(r=>({...r,center:toLocal(...a[r.id],0)}))}
 catch{catalogueFailed=true}finally{cataloguePending=false}}
 function materials(){return materialPromise??=Promise.all([texture('wall-diff.webp'),texture('wall-nor_gl.webp',true),texture('roof-tiles-diff.webp'),texture('roof-tiles-nor_gl.webp',true),texture('roof-slate-diff.webp'),texture('roof-slate-nor_gl.webp',true),texture('leaves.png'),texture('bark.webp')]).then(([wall,wallN,red,redN,slate,slateN,leaves,bark])=>{
 const list=[wall,wallN,red,redN,slate,slateN,leaves,bark];
 const win=document.createElement('canvas');win.width=win.height=32;const ctx=win.getContext('2d');ctx.fillStyle='#c5bba7';ctx.fillRect(0,0,32,32);ctx.fillStyle='#253e4c';ctx.fillRect(3,3,26,26);ctx.fillStyle='#8b9eaa';ctx.fillRect(5,5,22,7);ctx.fillStyle='#bcb3a5';ctx.fillRect(15,3,2,26);ctx.fillRect(3,15,26,2);const w=new THREE.CanvasTexture(win);w.colorSpace=THREE.SRGBColorSpace;list.push(w);
 materialSet={list,wall:new THREE.MeshStandardMaterial({map:wall,normalMap:wallN,normalScale:new THREE.Vector2(.2,.2),roughness:.84}),red:new THREE.MeshStandardMaterial({map:red,normalMap:redN,roughness:.8,side:THREE.DoubleSide}),slate:new THREE.MeshStandardMaterial({map:slate,normalMap:slateN,roughness:.85,side:THREE.DoubleSide}),leaves:new THREE.MeshLambertMaterial({map:leaves}),bark:new THREE.MeshLambertMaterial({map:bark}),window:new THREE.MeshLambertMaterial({map:w,side:THREE.DoubleSide})};return materialSet;})}
 async function load(r){const thisToken=++token;pending=r.id;pendingStarted=performance.now();let loadedPhoto=null;
  try{const prefix=r.path?r.path+'/':'', [data,grid,mat,photo]=await Promise.all([json(ROOT+prefix+'scene.json?v=36'),bytes(ROOT+prefix+'ground.u16?v=36'),materials(),texture(prefix+'aerial.webp')]);loadedPhoto=photo;
   if(closed||thisToken!==token||!enabled){photo.dispose();return}
   const h=new Uint16Array(grid);if(h.length!==data.grid*data.grid)throw Error('Invalid baked scenery');
   const center=h[Math.floor(data.grid/2)*(data.grid+1)]*data.heightScale,patch=new THREE.Group(),houses=new THREE.Group(),trees=new THREE.Group();patch.add(houses,trees);patch.position.set(r.center.x,0,r.center.z);
   for(const rows of batches(data.houses))add(houses,box,mat.wall,rows,(o,a,i,m)=>{o.position.set(500-a[0],a[2]-center+a[5]/2,a[1]-500);o.scale.set(a[3],a[5],a[4]);o.rotation.y=a[7]+Math.PI;m.setColorAt(i,color.setHex([0xe7ddcc,0xd5bb9c,0xc7c9c7,0xe6dbc3][i%4]));});
   for(const style of [0,1,2])for(const rows of batches(data.houses.filter(a=>a[8]===style)))add(houses,roof,style===0?mat.red:mat.slate,rows,(o,a)=>{o.position.set(500-a[0],a[2]-center+a[5],a[1]-500);o.scale.set(a[3]+.55,Math.max(.6,a[6]-a[5]),a[4]+.55);o.rotation.y=a[7]+Math.PI});
   if(!mobile){const windows=[];for(const a of data.houses){const [x,y,f,L,W,e,ridge,ang]=a,count=Math.max(1,Math.min(8,Math.floor(L/4))),floors=Math.max(1,Math.min(3,Math.floor(e/2.65))),c=Math.cos(ang),s=Math.sin(ang);
    for(let floor=0;floor<floors;floor++)for(let i=0;i<count;i++)for(const sign of [-1,1]){const u=(i+.5)*L/count-L*.5,v=sign*(W*.5+.085),hh=f+.9+floor*2.6;if(hh+.8<f+e)windows.push([x+c*u+s*v,y+s*u-c*v,hh,ang]);}}
    for(const rows of batches(windows))add(houses,quad,mat.window,rows,(o,a)=>{o.position.set(500-a[0],a[2]-center,a[1]-500);o.rotation.y=a[3]+Math.PI;o.scale.set(1.1,1.2,1);});}
   const stride=mobile?3:data.trees.length>9000?2:1,items=data.trees.filter((a,i)=>i%stride===0);
   for(const rows of batches(items)){add(trees,crown,mat.leaves,rows,(o,a,i,m)=>{o.position.set(500-a[0],a[2]-center+a[3]*.65,a[1]-500);o.scale.set(a[4],a[3]*.39,a[4]*(.8+.05*a[5]));o.rotation.y=a[5]*1.4;m.setColorAt(i,color.setHex([0xb9ca9c,0x99b28b,0xc5d5aa,0xacc399,0x96b78c][a[5]%5]));});if(!mobile)add(trees,trunk,mat.bark,rows.filter((a,i)=>i%3===0),(o,a)=>{o.position.set(500-a[0],a[2]-center+a[3]*.27,a[1]-500);o.scale.set(a[3]*.1,a[3]*.54,a[3]*.1)})}
   clear();group.add(patch);active={id:r.id,root:patch,houses,trees,photo,aligned:false,buildingCount:data.houses.length,treeCount:items.length};loadedPhoto=null;uniforms.bakedSwissPhoto.value=photo;uniforms.bakedSwissRect.value.set(r.center.x,r.center.z,1000,1);
  }catch{loadedPhoto?.dispose();retryAt=performance.now()+10000}finally{if(thisToken===token)pending=null}}
 function update(camera,allow,counts={},now=performance.now()){
  enabled=!!allow;if(closed)return;if(!enabled){if(pending){token++;pending=null}hide();return}
  if(!catalogue){if(!cataloguePending&&!catalogueFailed)readCatalogue();return}
  if(pending&&now-pendingStarted>14000){token++;pending=null;retryAt=now+9000;}
  if(now>lastUpdate){lastUpdate=now+300;let best=null,distance=Infinity;for(const r of catalogue){const dd=Math.hypot(camera.position.x-r.center.x,camera.position.z-r.center.z);if(dd<distance){distance=dd;best=r}}
   if(best&&distance<6500&&active?.id!==best.id&&pending!==best.id&&now>retryAt)load(best);
   if(active){let dist=Math.hypot(camera.position.x-active.root.position.x,camera.position.z-active.root.position.z);if(dist>8000){clear();return}
    if(terrain.visibleTiles?.size){p.set(active.root.position.x,30000,active.root.position.z);ray.set(p,down);ray.far=55000;const hits=ray.intersectObject(terrain.group,true);if(hits.length){const y=hits[0].point.y;if(!active.aligned){active.root.position.y=y;active.aligned=true;}else{const diff=y-active.root.position.y;if(Math.abs(diff)>15){active.root.position.y=y;blend=0;uniforms.bakedSwissStrength.value=0;}else active.root.position.y+=diff*.35;}}}
    group.visible=active.aligned&&dist<3000;active.houses.visible=!counts.buildings;active.trees.visible=!counts.vegetation;if(!group.visible)hide();
   }
  }
  if(active?.aligned&&group.visible){blend=Math.min(1,blend+.05);uniforms.bakedSwissStrength.value=blend}
 }
 return {uniforms,update,hide,deactivate(){enabled=false;if(pending){token++;pending=null}hide()},retry(){catalogueFailed=false;retryAt=0},ready:()=>!enabled||(!cataloguePending&&!pending),status:()=>({active:group.visible?active?.id:null,buildings:group.visible&&active?.houses.visible?active.buildingCount:0,trees:group.visible&&active?.trees.visible?active.treeCount:0}),dispose(){closed=true;token++;clear();scene.remove(group);placeholder.dispose();if(materialSet){for(const [k,v] of Object.entries(materialSet))if(k==='list')v.forEach(t=>t.dispose());else v.dispose()}}}
}
