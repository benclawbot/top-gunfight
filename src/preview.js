import * as THREE from 'three'
import { loadOriginalModel } from './models.js'

export class AircraftPreview {
  constructor(canvas) {
    this.canvas = canvas
    this.renderer = null
    try {
      this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' })
      this.renderer.setClearColor(0x000000, 0)
      this.renderer.outputColorSpace = THREE.SRGBColorSpace
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping
      this.renderer.toneMappingExposure = 1.22
    } catch (error) {
      this.unavailable = true
      canvas.classList.remove('ready')
      console.warn('3D hangar preview is unavailable; retaining the original hero image.', error)
    }
    this.scene = new THREE.Scene()
    this.camera = new THREE.PerspectiveCamera(38, 1, .05, 3000)
    this.camera.position.set(22, 10, 25)
    this.camera.lookAt(0, 0, 0)
    this.scene.add(new THREE.HemisphereLight(0xbbe5ff, 0x19283d, 2.1))
    const key = new THREE.DirectionalLight(0xfff0d5, 3.2); key.position.set(-8, 18, 15); this.scene.add(key)
    const fill = new THREE.DirectionalLight(0x4dbaff, 1.8); fill.position.set(18, 4, -12); this.scene.add(fill)
    this.model = null
    this.modelName = ''
    this.requestedName = ''
    this.generation = 0
    this.visible = false
    this.onStatus = () => {}
    this.render = this.render.bind(this)
    requestAnimationFrame(this.render)
  }

  async show(fileName) {
    if (this.unavailable) return
    if (this.modelName === fileName && this.model) { this.visible = true; this.canvas.classList.add('ready'); return }
    if (this.requestedName === fileName) { this.visible = true; return }
    this.requestedName = fileName
    const generation = ++this.generation
    this.onStatus('Loading original aircraft model…')
    this.canvas.classList.remove('ready')
    try {
      const gltf = await loadOriginalModel(fileName)
      if (generation !== this.generation) return
      this.clear()
      const source = gltf.scene.clone(true)
      source.traverse(node => { if (node.isMesh) { node.castShadow = true; node.receiveShadow = true } })
      source.updateMatrixWorld(true)
      const bounds = new THREE.Box3().setFromObject(source)
      const size = bounds.getSize(new THREE.Vector3())
      const center = bounds.getCenter(new THREE.Vector3())
      const fit = 22 / Math.max(size.x, size.y, size.z)
      const group = new THREE.Group()
      source.scale.setScalar(fit)
      source.position.set(-center.x * fit, -center.y * fit, -center.z * fit)
      group.add(source)
      this.scene.add(group)
      this.model = group
      this.modelName = fileName
      this.visible = true
      this.canvas.classList.add('ready')
      this.onStatus('ORIGINAL MODEL LOADED')
    } catch (error) {
      if (generation === this.generation) { this.requestedName = ''; this.onStatus(`MODEL LOAD ERROR · ${error.message}`) }
    }
  }

  hide() { this.visible = false; this.canvas.classList.remove('ready') }

  clear() {
    if (this.model) this.scene.remove(this.model)
    this.model = null
    this.modelName = ''
    this.requestedName = ''
  }

  render() {
    requestAnimationFrame(this.render)
    if (!this.renderer || !this.visible || !this.model || this.canvas.hidden || !this.canvas.isConnected) return
    const width = Math.max(1, Math.round(this.canvas.clientWidth * Math.min(devicePixelRatio || 1, 1.5)))
    const height = Math.max(1, Math.round(this.canvas.clientHeight * Math.min(devicePixelRatio || 1, 1.5)))
    if (this.canvas.width !== width || this.canvas.height !== height) this.renderer.setSize(width, height, false)
    this.camera.aspect = width / height
    this.camera.updateProjectionMatrix()
    this.model.rotation.y += .0024
    this.model.rotation.x = -.04
    this.renderer.render(this.scene, this.camera)
  }
}
