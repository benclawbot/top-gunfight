import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import {swissImageryProfile,configureAerialTexture} from '../src/swiss-imagery-quality.js'
import {readFileSync} from 'node:fs'
test('desktop backdrop has 2x tile dimensions and two more available source zoom levels, bounded mobile',()=>{
  assert.deepEqual(swissImageryProfile(false,16),{resolution:512,levels:21,anisotropy:8})
  assert.deepEqual(swissImageryProfile(true,16),{resolution:256,levels:20,anisotropy:4})
  assert.equal(swissImageryProfile(false,2).anisotropy,2)
})
test('GPU filtering is idempotent and preserves source image and color space',()=>{
  const tex=new THREE.Texture();tex.generateMipmaps=false;tex.minFilter=THREE.LinearFilter;tex.colorSpace=THREE.SRGBColorSpace
  const source=tex.source,color=tex.colorSpace,profile=swissImageryProfile(false,4)
  assert.equal(configureAerialTexture(tex,profile),tex)
  assert.equal(tex.minFilter,THREE.LinearMipmapLinearFilter);assert.equal(tex.anisotropy,4);assert.ok(tex.generateMipmaps)
  assert.equal(tex.source,source);assert.equal(tex.colorSpace,color)
  const version=tex.version;configureAerialTexture(tex,profile);assert.equal(tex.version,version)
  assert.equal(configureAerialTexture(null,profile),null)
  tex.dispose()
})
test('V24 retains V23 ground photo overlay, facade materials and cockpit presentation',()=>{
 const src=readFileSync(new URL('../src/switzerland-view.js',import.meta.url),'utf8')
 assert.match(src,/const photos=groundPhotos\(/)
 assert.match(src,/dressScenery\(tiles,url===VEGETATION_URL,scanned\)/)
 assert.match(src,/alpineCockpit\(scene,sourceView\)/)
 assert.match(src,/resolution:imageryProfile.resolution/)
 assert.match(src,/streaming.bindImagery\(imagery,imageOverlay\)/)
 assert.match(src,/streaming.bindTiles\(tiles,url===VEGETATION_URL\?'vegetation':'building',url===VEGETATION_URL\?1250:800\)/)
 assert.match(src,/streaming.beginFrame\(\)/)
})
