// Coarse, continuously available civilian sightseeing surface and camera-local
// orthophoto detail. This module has no connection to the original flight game.
import * as THREE from 'three';
import {WGS84_ELLIPSOID} from '3d-tiles-renderer/three';
const rad=Math.PI/180;
// Standard approximate Swiss map conversion, used only to position visual tiles.
export function lvToGeo(e,n){const y=(e-2600000)/1e6,x=(n-1200000)/1e6;return [(16.9023892+3.238272*x-.270978*y*y-.002528*x*x-.0447*y*y*x-.0140*x*x*x)*100/36,(2.6779094+4.728982*y+.791484*y*x+.1306*y*x*x-.0436*y*y*y)*100/36]}
function geoToLv(lat,lon){const x=(lat*3600-169028.66)/10000,y=(lon*3600-26782.5)/10000;return [2600072.37+211455.93*y-10938.51*y*x-.36*y*x*x-44.54*y*y*y,1200147.07+308807.95*x+3745.25*y*y+76.63*x*x-194.56*y*y*x+119.79*x*x*x]}
export async function createCountryVisual(scene,world,worldInverse,renderer){
 const [meta,binary,photo]=await Promise.all([fetch('national.json?v=37').then(r=>r.json()),fetch('national-height.u16.gz?v=37').then(r=>r.arrayBuffer()),new THREE.TextureLoader().loadAsync('national-aerial.webp?v=37')]);
 let raw=binary;if(raw.byteLength!==meta.cols*meta.rows*2){raw=await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}
 const h=new Uint16Array(raw);if(h.length!==meta.cols*meta.rows)throw Error('National elevation grid is unavailable');
 photo.colorSpace=THREE.SRGBColorSpace;photo.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
 const group=new THREE.Group(),details=new THREE.Group();scene.add(group,details);
 const clip={value:new THREE.Vector4(0,0,0,0)},enabled={value:0};
 function material(map,detail=false){const m=new THREE.MeshBasicMaterial({map,toneMapped:false,polygonOffset:detail,polygonOffsetFactor:-4,polygonOffsetUnits:-4});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,{scenicCut:clip,scenicCutOn:enabled});s.vertexShader='varying vec3 scenicWorld;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nscenicWorld=(modelMatrix*vec4(transformed,1.)).xyz;');s.fragmentShader='varying vec3 scenicWorld;uniform vec4 scenicCut;uniform float scenicCutOn;\n'+s.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\nif(scenicCutOn>0.5&&abs(scenicWorld.x-scenicCut.x)<scenicCut.z&&abs(scenicWorld.z-scenicCut.y)<scenicCut.w)discard;');};m.customProgramCacheKey=()=>detail?'scenic-photo-cut':'scenic-country-cut';return m;}
 const mat=material(photo);
 const vertices=new Float32Array(meta.cols*meta.rows*3),v=new THREE.Vector3();
 for(let j=0;j<meta.rows;j++)for(let i=0;i<meta.cols;i++){const k=j*meta.cols+i,[lat,lon]=lvToGeo(meta.west+i*meta.cell,meta.south+j*meta.cell);WGS84_ELLIPSOID.getCartographicToPosition(lat*rad,lon*rad,h[k]+48,v).applyMatrix4(world);vertices.set([v.x,v.y,v.z],k*3)}
 function geometry(ix,iy,nx,ny,bounds){const p=[],uv=[],indices=[];const [west,south,east,north]=bounds;
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const gi=ix+i,gj=iy+j,k=(gj*meta.cols+gi)*3;p.push(vertices[k],vertices[k+1],vertices[k+2]);uv.push((meta.west+gi*meta.cell-west)/(east-west),(meta.south+gj*meta.cell-south)/(north-south))}
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+1,c=a+nx+1,d=c+1;indices.push(a,b,c,b,d,c)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals();g.computeBoundingSphere();return g;}
 for(let j=0;j<meta.rows-1;j+=40)for(let i=0;i<meta.cols-1;i+=40){const mesh=new THREE.Mesh(geometry(i,j,Math.min(40,meta.cols-1-i),Math.min(40,meta.rows-1-j),meta.aerialBounds),mat);group.add(mesh);}
 const ray=new THREE.Raycaster(),point=new THREE.Vector3(),down=new THREE.Vector3(0,-1,0);
 function heightAt(x,z){point.set(x,30000,z);ray.set(point,down);ray.far=55000;const hit=ray.intersectObject(group,true)[0];return hit?.point.y??null}
 const resident=new Map(),inFlight=new Set(),failed=new Map();let queue=[],wanted=new Set();
 function photoUpdate(position,look){
  const at=position.clone().applyMatrix4(worldInverse),cart={};WGS84_ELLIPSOID.getPositionToCartographic(at,cart);const [e,n]=geoToLv(cart.lat/rad,cart.lon/rad),cell=5,ix=Math.floor((e-meta.west)/meta.cell/cell),iy=Math.floor((n-meta.south)/meta.cell/cell);const next=[];
  // Camera-local rectangular photo neighbourhood. Coarse aerial always remains
  // under it; texture arrivals do not remove geometry or reveal blanks.
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const i=ix+dx,j=iy+dy;if(i<0||j<0||i*cell+cell>=meta.cols||j*cell+cell>=meta.rows)continue;const id=i+','+j;next.push({id,i,j,d:dx*dx+dy*dy});}
  wanted=new Set(next.map(x=>x.id));for(const [id,r] of resident)if(!wanted.has(id)){details.remove(r.mesh);r.mesh.geometry.dispose();r.mesh.material.dispose();r.texture.dispose();resident.delete(id)}
  queue=next.filter(a=>!resident.has(a.id)&&!inFlight.has(a.id)&&performance.now()>(failed.get(a.id)||0)).sort((a,b)=>a.d-b.d);
  while(inFlight.size<2&&queue.length){let a=queue.shift();inFlight.add(a.id);const gx=a.i*cell,gy=a.j*cell,w=meta.west+gx*meta.cell,s=meta.south+gy*meta.cell,span=cell*meta.cell;
   const url='https://wms.geo.admin.ch/?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=ch.swisstopo.swissimage&STYLES=&CRS=EPSG:2056&BBOX='+[w,s,w+span,s+span].join(',')+'&WIDTH=1024&HEIGHT=1024&FORMAT=image/jpeg';
   new THREE.TextureLoader().loadAsync(url).catch(()=>new THREE.TextureLoader().loadAsync(url.replace('WIDTH=1024&HEIGHT=1024','WIDTH=512&HEIGHT=512'))).then(t=>{if(!wanted.has(a.id)){t.dispose();return}t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());const mesh=new THREE.Mesh(geometry(gx,gy,cell,cell,[w,s,w+span,s+span]),material(t,true));details.add(mesh);resident.set(a.id,{mesh,texture:t});}).catch(()=>failed.set(a.id,performance.now()+5000)).finally(()=>inFlight.delete(a.id));
  }
 }
 return {group,details,heightAt,photoUpdate,setPatch(g){enabled.value=g?1:0;if(g)clip.value.set(g.position.x,g.position.z,430,430);},get photoTiles(){return resident.size},get meshCount(){return group.children.length},get loading(){return inFlight.size},get failed(){return failed.size}};
}
