import * as THREE from 'three'
import { AIRFRAMES, STORES } from './missions.js'
import { alignedModel, loadOriginalModel } from './models.js'
import { forward, lineVisible } from './sim.js'

const AIRCRAFT_LENGTH = 22

function copyPose(instance, template, plane) {
  instance.position.copy(plane.p)
  instance.quaternion.copy(plane.q).multiply(template.quaternion)
  instance.visible = true
}

function gearState(model, down) {
  model.traverse(node => {
    if (/landing.*off/i.test(node.name)) node.visible = !down
    else if (/landing.*on/i.test(node.name)) node.visible = down
  })
}

export class FlightModels {
  constructor(parent) {
    this.parent = parent
    this.renderer = null
    this.scene = new THREE.Scene()
    this.camera = new THREE.PerspectiveCamera(70, 1, .08, 50000)
    this.scene.add(new THREE.HemisphereLight(0xbbe5ff, 0x33404a, 2.3))
    const sun = new THREE.DirectionalLight(0xfff0d9, 3.5)
    sun.position.set(-8000, 12000, -5000)
    this.scene.add(sun)
    const fill = new THREE.DirectionalLight(0x5dc7ff, 1.35)
    fill.position.set(7000, 2000, 7000)
    this.scene.add(fill)
    this.airframes = new Map()
    this.stores = new Map()
    this.pending = new Set()
    this.instances = new Map()
    this.errors = new Map()
    this.pixelRatio = 0
    this.visible = false
    this.unavailable = false
  }

  ensureRenderer() {
    if (this.unavailable) return false
    if (this.renderer) return true
    try {
      const canvas = document.createElement('canvas')
      canvas.className = 'flight-model-layer'
      this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' })
      this.renderer.setClearColor(0x000000, 0)
      this.renderer.outputColorSpace = THREE.SRGBColorSpace
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping
      this.renderer.toneMappingExposure = 1.13
      this.parent.append(canvas)
      canvas.addEventListener('webglcontextlost', event => {
        event.preventDefault()
        this.unavailable = true
        this.renderer = null
        this.airframes.clear();this.stores.clear();this.instances.clear()
        canvas.hidden = true
      }, { once: true })
      return true
    } catch (error) {
      this.unavailable = true
      console.warn('Supplied 3D models are unavailable in this browser; using the built-in flight renderer.', error)
      return false
    }
  }

  ensureAirframe(id) {
    const airframe = AIRFRAMES[id]
    if (!airframe || this.airframes.has(id) || this.pending.has(id) || this.errors.has(id)) return
    this.pending.add(id)
    loadOriginalModel(airframe.asset).then(gltf => {
      const model = alignedModel(gltf, airframe.asset, AIRCRAFT_LENGTH)
      const cockpit = alignedModel(gltf, airframe.asset, AIRCRAFT_LENGTH, true)
      this.airframes.set(id, { template: model.group, cockpit: cockpit?.group || null })
    }).catch(error => {
      this.errors.set(id, error)
      console.error(`Could not load supplied aircraft model ${id}`, error)
    }).finally(() => this.pending.delete(id))
  }

  hasAirframe(id) { return this.airframes.has(id) }
  hasCockpit(id) { return !!this.airframes.get(id)?.cockpit }
  hasStore(id) { return this.stores.has(id) }

  ensureStore(storeId) {
    const store = STORES.find(item => item.id === storeId)
    if (!store || this.stores.has(storeId) || this.pending.has(`store:${storeId}`) || this.errors.has(`store:${storeId}`)) return
    const key = `store:${storeId}`
    this.pending.add(key)
    loadOriginalModel(store.model).then(gltf => {
      gltf.scene.updateMatrixWorld(true)
      const source = gltf.scene.getObjectByName(THREE.PropertyBinding.sanitizeNodeName(store.node))
      if (!source) throw new Error(`Supplied weapon node ${store.node} is missing`)
      const mesh = source.clone(true)
      source.matrixWorld.decompose(mesh.position, mesh.quaternion, mesh.scale)
      const raw = new THREE.Group()
      raw.add(mesh)
      raw.updateMatrixWorld(true)
      const bounds = new THREE.Box3().setFromObject(raw), size = bounds.getSize(new THREE.Vector3())
      const axis = size.x >= size.y && size.x >= size.z ? new THREE.Vector3(1, 0, 0)
        : size.y >= size.z ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(0, 0, 1)
      const aligned = new THREE.Group()
      aligned.quaternion.setFromUnitVectors(axis, new THREE.Vector3(0, 0, -1))
      aligned.add(raw)
      aligned.updateMatrixWorld(true)
      const box = new THREE.Box3().setFromObject(aligned), center = box.getCenter(new THREE.Vector3()), extent = box.getSize(new THREE.Vector3())
      const fit = 3.35 / Math.max(extent.x, extent.y, extent.z)
      aligned.scale.setScalar(fit)
      aligned.position.copy(center).multiplyScalar(-fit)
      const mount = new THREE.Group()
      mount.add(aligned)
      this.stores.set(storeId, mount)
    }).catch(error => {
      this.errors.set(key, error)
      console.error(`Could not load supplied weapon model ${storeId}`, error)
    }).finally(() => this.pending.delete(key))
  }

  instance(key, template) {
    const current = this.instances.get(key)
    if (current?.template === template) return current.object
    if (current) this.scene.remove(current.object)
    const object = template.clone(true)
    object.visible = false
    this.scene.add(object)
    this.instances.set(key, { template, object })
    return object
  }

  setActor(key, plane, visible, cockpit = false) {
    const model = this.airframes.get(plane.modelId)
    const template = cockpit ? model?.cockpit : model?.template
    if (!template) return false
    const object = this.instance(key, template)
    copyPose(object, template, plane)
    if (!cockpit) gearState(object, !!plane.gear)
    object.visible = visible
    return true
  }

  renderStores(state, actors, external, used) {
    const selected = state.cfg.loadout || []
    for (const item of selected) if (item.store?.id) this.ensureStore(item.store.id)
    const pylons = [[-2.8, -.16, .35], [2.8, -.16, .35], [-3.45, -.16, 1.45], [3.45, -.16, 1.45], [-2.35, -.16, 2.45], [2.35, -.16, 2.45], [-4.1, -.16, .68], [4.1, -.16, .68]]
    const player = state.a
    if (external && !player.dead) {
      let slot = 0
      for (const item of selected) {
        if (!item.store?.id) continue
        const remaining = player.stores?.[item.store.id] ?? item.count
        for (let count = 0; count < remaining && slot < pylons.length; count++, slot++) {
          const template = this.stores.get(item.store.id)
          if (!template) continue
          const key = `pylon:${slot}`, object = this.instance(key, template), [x, y, z] = pylons[slot]
          const offset = new THREE.Vector3(x, y, z).applyQuaternion(player.q)
          object.position.copy(player.p).add(offset)
          object.quaternion.copy(player.q).multiply(template.quaternion)
          object.visible = true
          used.add(key)
        }
      }
    }
    for (let i = 0; i < state.shots.length; i++) {
      const shot = state.shots[i]
      if (!shot.storeId || !(shot.rocket || shot.bomb || shot.groundStrike)) continue
      this.ensureStore(shot.storeId)
      const template = this.stores.get(shot.storeId)
      if (!template) continue
      const key = `shot:${i}`, object = this.instance(key, template)
      object.position.copy(shot.p)
      const velocity = shot.v.clone().normalize()
      object.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, -1), velocity).multiply(template.quaternion)
      object.visible = true
      used.add(key)
    }
  }

  removeUnused(used) {
    for (const [key, entry] of this.instances) {
      if (used.has(key)) continue
      entry.object.visible = false
      this.scene.remove(entry.object)
      this.instances.delete(key)
    }
  }

  render(state, gaze, view, width, height) {
    if (!state?.a?.modelId || !view) {
      if (this.renderer) this.renderer.domElement.hidden = true
      this.visible = false
      return
    }
    const shared = !!view.sharedRenderer
    if (!shared && !this.ensureRenderer()) return
    if (shared) {
      if (this.renderer) this.renderer.domElement.hidden = true
      if (this.scene.parent !== view.scene) view.scene.add(this.scene)
      this.sharedScene = view.scene
    } else {
      if (this.sharedScene && this.scene.parent === this.sharedScene) this.sharedScene.remove(this.scene)
      this.sharedScene = null
    }
    const renderer = shared ? view.sharedRenderer : this.renderer
    const camera = shared ? view.camera : this.camera
    const actors = [state.a, ...(state.bogeys || [state.b])]
    if(state.escort)actors.push(state.escort)
    for (const actor of actors) this.ensureAirframe(actor.modelId)
    // Bound the working set when switching between many different sorties.
    for (const id of this.airframes.keys()) {
      if (this.airframes.size <= 4) break
      if (!actors.some(actor => actor.modelId === id)) this.airframes.delete(id)
    }
    const dpr = Math.min(devicePixelRatio || 1, 1.5)
    const canvas = renderer.domElement
    canvas.hidden = false
    if (!shared && (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr))) {
      renderer.setPixelRatio(dpr)
      renderer.setSize(width, height, false)
      this.pixelRatio = dpr
    }

    camera.aspect = width / Math.max(1, height)
    const forwardPoint = view.project(view.cam.clone().add(forward(view.rot)))
    if (Number.isFinite(forwardPoint.f) && forwardPoint.f > 0) {
      camera.fov = 2 * Math.atan(1 / (2 * forwardPoint.f * camera.aspect)) * 180 / Math.PI
    }
    camera.position.copy(view.cam)
    camera.quaternion.copy(view.rot)
    camera.updateProjectionMatrix()

    const used = new Set(), line = (a, b) => lineVisible(a, b, (x, z) => view.ground ? view.ground(x, z) : 0)
    const external = gaze.chase || state.a.dead
    for (let i = 0; i < actors.length; i++) {
      const actor = actors[i], key = `airframe:${i}`
      if (!this.airframes.has(actor.modelId)) continue
      const isPlayer = actor === state.a
      const show = isPlayer ? external : !actor.dead
      if (show) {
        used.add(key)
        const visible = line(view.cam, actor.p)
        this.setActor(key, actor, visible)
      }
    }
    this.renderStores(state, actors, external, used)
    if (!external && !state.a.dead && this.hasCockpit(state.a.modelId)) {
      used.add('cockpit:player')
      this.setActor('cockpit:player', state.a, true, true)
    }

    if (state.mission?.recovery === 'carrier') {
      const fileName = 'uss_enterprise_cvn-65_aircraft_carrier.glb'
      const key = 'carrier'
      if (!this.carrierTemplate && !this.errors.has('carrier')) {
        if (!this.carrierPending) {
          this.carrierPending = true
          loadOriginalModel(fileName).then(gltf => {
            this.carrierTemplate = alignedModel(gltf, fileName, 365).group
          }).catch(error => {
            this.errors.set('carrier', error)
            console.error('Could not load supplied carrier model', error)
          }).finally(() => { this.carrierPending = false })
        }
      } else if(this.carrierTemplate) {
        const obj = this.instance(key, this.carrierTemplate)
        obj.position.copy(state.recovery)
        obj.position.y += 13
        obj.quaternion.copy(this.carrierTemplate.quaternion)
        const visible = view.cam.distanceTo(state.recovery) < 18000 && line(view.cam, state.recovery)
        obj.visible = visible
        used.add(key)
      }
    }
    this.removeUnused(used)
    renderer.render(shared ? view.scene : this.scene, camera)
    this.visible = true
  }
}
