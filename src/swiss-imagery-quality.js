// Higher source detail and stable filtering for the existing SWISSIMAGE layer.
// No extra overlays or geometry. Levels count includes z=0.
import * as THREE from 'three'

export function swissImageryProfile(mobile,maxAnisotropy=1){
  return Object.freeze({
    resolution:mobile?256:512,
    levels:mobile?20:21,
    anisotropy:Math.max(1,Math.min(mobile?4:8,maxAnisotropy||1)),
  })
}
export function configureAerialTexture(texture,profile){
  if(!texture?.isTexture)return texture
  // WebGL2 accepts mipmaps for the composed (including non-POT) texture.
  // Keep the original source and color space; only improve sampling.
  if(!texture.generateMipmaps || texture.minFilter!==THREE.LinearMipmapLinearFilter ||
     texture.magFilter!==THREE.LinearFilter || texture.anisotropy!==profile.anisotropy){
    texture.generateMipmaps=true
    texture.minFilter=THREE.LinearMipmapLinearFilter
    texture.magFilter=THREE.LinearFilter
    texture.anisotropy=profile.anisotropy
    texture.needsUpdate=true
  }
  return texture
}
