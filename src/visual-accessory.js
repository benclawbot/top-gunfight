import {Box3,Raycaster,Vector3} from 'three'
// Render-only: seat miniature decorative objects against a displayed mesh.
// The already-authored fictional layout is retained; no game positions change.
const cache=new WeakMap(), accessoryBounds=new WeakMap()
export function undersideAccessory(model,accessory,x,z){
 if(!model||!accessory)return null
 let slots=cache.get(model)
 if(!slots){model.updateMatrixWorld(true);slots=new Map();cache.set(model,slots)}
 const key=`${x}:${z}`
 if(!slots.has(key)){
  const bounds=new Box3().setFromObject(model),ray=new Raycaster(),up=new Vector3(0,1,0)
  // Prefer the original artist-authored slot; small inward alternatives keep
  // an ornament from floating where the supplied display silhouette differs.
  let contact=null
  for(const scale of [1,.88,.72]){
   const xx=x*scale;ray.set(new Vector3(xx,bounds.min.y-1,z),up);ray.far=bounds.max.y-bounds.min.y+2
   const hit=ray.intersectObject(model,true).find(h=>{
    for(let node=h.object;node;node=node.parent){if(!node.visible)return false;if(node===model)break}
    return true
   })
   if(hit){contact=new Vector3(xx,hit.point.y,z);break}
  }
  slots.set(key,contact)
 }
 const contact=slots.get(key);if(!contact)return null
 let top=accessoryBounds.get(accessory)
 if(top===undefined){accessory.updateMatrixWorld(true);top=new Box3().setFromObject(accessory).max.y;accessoryBounds.set(accessory,top)}
 // This is a purely visual separation gap, in the toy scene's units.
 return contact.clone().add(new Vector3(0,-top-.035,0))
}
