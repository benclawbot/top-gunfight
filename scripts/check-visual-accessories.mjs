import fs from 'node:fs'
import * as THREE from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {AIRFRAMES} from '../src/missions.js'
import {alignedModel} from '../src/models.js'
import {undersideAccessory} from '../src/visual-accessory.js'
globalThis.self=globalThis;globalThis.createImageBitmap=async()=>({width:1,height:1,close(){}})
const manifest=JSON.parse(fs.readFileSync('public/models/manifest.json','utf8'))
const toy=new THREE.Group().add(new THREE.Mesh(new THREE.BoxGeometry(.4,.4,1),new THREE.MeshBasicMaterial()))
const layout=[[-2.8,.35],[2.8,.35],[-3.45,1.45],[3.45,1.45],[-2.35,2.45],[2.35,2.45],[-4.1,.68],[4.1,.68]]
for(const asset of manifest.assets.filter(a=>Object.values(AIRFRAMES).some(f=>f.asset===a.fileName))){
 const bytes=Buffer.concat(asset.parts.map(p=>fs.readFileSync('public/models/chunks/'+p)))
 const gltf=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
 const model=alignedModel(gltf,asset.fileName,22).group
 let contacts=0;for(const [x,z] of layout)if(undersideAccessory(model,toy,x,z))contacts++
 console.log(asset.slug,contacts+'/'+layout.length,'visible cosmetic contacts')
 if(!contacts)throw Error('No visible decoration contact')
}
