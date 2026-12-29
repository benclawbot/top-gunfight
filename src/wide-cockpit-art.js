// ImageGen cosmetic texture profiles; the affine mapping preserves the
// placement of the existing blank display areas in physical panel coordinates.
import * as THREE from 'three'
import {alpinePanelPoint} from './alpine-cabin-shell.js'

export const wideCockpitProfiles=Object.freeze([{"scaleX":0.7170880883120757,"offsetX":0.14384276870291654,"scaleY":0.9710621838309028,"offsetY":-0.03730163884739293,"maxAnchorError":4.440892098500626e-16,"oldDisplays":[[0.44976076555023925,0.7545164718384697,0.5478468899521531,0.9383634431455898]],"newDisplays":[[0.46636085626911317,0.6953807740324595,0.536697247706422,0.8739076154806492]],"width":1962,"height":801,"transparentFraction":0.4375691191311574,"url":"cockpits/analogue-wide.webp"},{"scaleX":0.6967619978400741,"offsetX":0.15229892628818992,"scaleY":0.9642026831050253,"offsetY":-0.04102980644852201,"maxAnchorError":0.0016547293471572688,"oldDisplays":[[0.2715311004784689,0.71413390010627,0.3881578947368421,0.9075451647183846],[0.45454545454545453,0.667375132837407,0.5454545454545454,0.7088204038257173],[0.6118421052631579,0.7130712008501594,0.7284688995215312,0.9075451647183846]],"newDisplays":[[0.34166241713411527,0.6458852867830424,0.42274349821519636,0.8341645885286783],[0.46863844977052527,0.6034912718204489,0.5323814380418154,0.6433915211970075],[0.5787863335033147,0.6458852867830424,0.6598674145843957,0.8341645885286783]],"width":1961,"height":802,"transparentFraction":0.5198115115068016,"url":"cockpits/modern-wide.webp"}])
export function sourcePanelUV(profile,u,v){
 return [(u-profile.offsetX)/profile.scaleX,(v-profile.offsetY)/profile.scaleY]
}
export function makeWideCockpitGeometry(profile){
 const g=new THREE.PlaneGeometry(1,1,80,34)
 const {position,uv}=g.attributes
 for(let i=0;i<position.count;i++){
  const [u,v]=sourcePanelUV(profile,uv.getX(i),1-uv.getY(i))
  const p=alpinePanelPoint(u,v)
  position.setXYZ(i,p.x,p.y,p.z)
 }
 g.computeBoundingSphere()
 return g
}
