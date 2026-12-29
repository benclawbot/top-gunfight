import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import * as THREE from 'three'

const root = typeof document === 'undefined' ? null : new URL('models/', document.baseURI)
let manifestPromise
const inFlight = new Map()
const cache = new Map()
const cacheLimit = 3
const hex = data => [...new Uint8Array(data)].map(x => x.toString(16).padStart(2, '0')).join('')

async function manifest() {
  if (!manifestPromise) manifestPromise = fetch(new URL('manifest.json', root)).then(r => {
    if (!r.ok) throw new Error(`Aircraft manifest request failed (${r.status})`)
    return r.json()
  })
  return manifestPromise
}

function disposeScene(scene) {
  scene?.traverse?.(node => {
    node.geometry?.dispose?.()
    for (const material of Array.isArray(node.material) ? node.material : [node.material]) {
      if (!material) continue
      for (const value of Object.values(material)) if (value?.isTexture) value.dispose()
      material.dispose?.()
    }
  })
}

export async function loadOriginalModel(fileName) {
  if (!root) throw new Error('Original model loading requires a browser page')
  if (cache.has(fileName)) {
    const item = cache.get(fileName)
    item.used = performance.now()
    return item.gltf
  }
  if (inFlight.has(fileName)) return inFlight.get(fileName)
  const task = (async () => {
    const data = await manifest()
    const asset = data.assets.find(entry => entry.fileName === fileName)
    if (!asset) throw new Error(`No supplied GLB is registered for ${fileName}`)
    const chunks = await Promise.all(asset.parts.map(async part => {
      const response = await fetch(new URL(`chunks/${part}`, root))
      if (!response.ok) throw new Error(`Model chunk ${part} failed (${response.status})`)
      return new Uint8Array(await response.arrayBuffer())
    }))
    const total = chunks.reduce((sum, chunk) => sum + chunk.byteLength, 0)
    if (total !== asset.bytes) throw new Error(`Model byte count mismatch for ${fileName}`)
    const bytes = new Uint8Array(total)
    let offset = 0
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength }
    if (globalThis.crypto?.subtle) {
      const digest = hex(await globalThis.crypto.subtle.digest('SHA-256', bytes))
      if (digest !== asset.sha256) throw new Error(`Model integrity check failed for ${fileName}`)
    }
    const gltf = await new GLTFLoader().parseAsync(bytes.buffer, '')
    cache.set(fileName, { gltf, used: performance.now() })
    while (cache.size > cacheLimit) {
      const [oldName, old] = [...cache.entries()].sort((a, b) => a[1].used - b[1].used)[0]
      if (oldName === fileName) break
      cache.delete(oldName)
      // Active renderer instances clone scene nodes but share their immutable
      // geometry and materials. Let garbage collection reclaim evicted models
      // after those instances are released instead of disposing live meshes.
    }
    return gltf
  })().finally(() => inFlight.delete(fileName))
  inFlight.set(fileName, task)
  return task
}

export { disposeScene }

const cockpitPart = /cockpit|hud|instrument|instrglass|seat|panel|interior/i

function alignment(fileName) {
  // GLTFLoader already applies the exporter's up-axis transform. The Eagle
  // faces -Z, and the remaining aircraft and carrier face +X.
  if (fileName.includes('f-15_eagle')) return new THREE.Quaternion()
  if (!fileName.includes('missile__bomb_collection')) return new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 2)
  if (fileName.includes('missile__bomb_collection')) return new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2)
  return new THREE.Quaternion()
}

export function alignedModel(gltf, fileName, targetLength = 22, cockpitOnly = false) {
  const source = gltf.scene.clone(true)
  source.updateMatrixWorld(true)
  const bounds = new THREE.Box3().setFromObject(source)
  const size = bounds.getSize(new THREE.Vector3())
  const center = bounds.getCenter(new THREE.Vector3())
  const fit = targetLength / Math.max(size.x, size.y, size.z)
  if (cockpitOnly) {
    let found = false
    const hideOutside = (node, inherited) => {
      const keep = inherited || cockpitPart.test(node.name || '')
      // Exported mesh names are often just Object_N. Keep ancestors of
      // matching groups visible so Three.js can traverse into the cockpit.
      let visible = keep && !!node.isMesh
      if (visible) found = true
      for (const child of node.children) if (hideOutside(child, keep)) visible = true
      node.visible = visible
      return visible
    }
    hideOutside(source, false)
    if (!found) return null
  }
  source.scale.setScalar(fit)
  source.position.set(-center.x * fit, -center.y * fit, -center.z * fit)
  const rootGroup = new THREE.Group()
  rootGroup.quaternion.copy(alignment(fileName))
  rootGroup.add(source)
  return { group: rootGroup, source, size, scale: fit }
}
