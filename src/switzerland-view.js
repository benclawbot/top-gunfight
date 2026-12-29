import * as THREE from 'three'
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js'
import { TilesRenderer } from '3d-tiles-renderer/three'
import {
  GLTFExtensionsPlugin, ImageOverlayPlugin, QuantizedMeshPlugin,
  ReorientationPlugin, UnloadTilesPlugin, XYZTilesOverlay,
} from '3d-tiles-renderer/three/plugins'
import { SWISS_AIRFIELDS, SWISS_ORIGIN, swissLocal } from './switzerland.js'
import { forward, qrot, rad, vec, clamp, sat } from './sim.js'

const TERRAIN_URL = 'https://3d.geo.admin.ch/ch.swisstopo.terrain.3d/v1/'
const BUILDINGS_URL = 'https://3d.geo.admin.ch/ch.swisstopo.swissbuildings3d.3d/v1/tileset.json'
const VEGETATION_URL = 'https://3d.geo.admin.ch/ch.swisstopo.vegetation.3d/v1/tileset.json'
const SWISSIMAGE_URL = 'https://wmts.geo.admin.ch/1.0.0/ch.swisstopo.swissimage/default/current/3857/{z}/{x}/{y}.jpeg'

class SwissTerrainPlugin extends QuantizedMeshPlugin {
  fetchData(url, options) {
    if (!new URL(url, location.href).pathname.endsWith('/layer.json')) return super.fetchData(url, options)
    // A synchronous undefined lets the renderer fetch .terrain buffers itself.
    return this.loadLayer(url, options)
  }
  async loadLayer(url, options) {
    const response = await fetch(url, options)
    if (!response.ok) return response
    const layer = await response.clone().json()
    if (!Array.isArray(layer.available)) {
      const maxzoom = Number.isInteger(layer.maxzoom) ? layer.maxzoom : 15
      const lonMin = 5.7, lonMax = 10.7, latMin = 45.7, latMax = 47.9
      layer.maxzoom = maxzoom
      layer.available = Array.from({ length: maxzoom + 1 }, (_, level) => {
        const countX = 2 ** (level + 1), countY = 2 ** level
        const x = lon => Math.max(0, Math.min(countX - 1, Math.floor((lon + 180) / 360 * countX)))
        const y = lat => Math.max(0, Math.min(countY - 1, Math.floor((lat + 90) / 180 * countY)))
        return [{ startX: x(lonMin), endX: x(lonMax), startY: y(latMin), endY: y(latMax) }]
      })
      return new Response(JSON.stringify(layer), { status: response.status, statusText: response.statusText, headers: response.headers })
    }
    return response
  }
}

// The WMTS provider rejects tiles outside Switzerland. Keep the terrain
// drawable while imagery is unavailable or outside the coverage area.
class SwissImagery extends XYZTilesOverlay {
  async fetch(url, options = {}) {
    const [z,x,y] = url.split('/').slice(-3).map(v=>parseInt(v,10))
    const n = 2 ** z
    const row = lat => n * (1 - Math.asinh(Math.tan(lat * rad)) / Math.PI) / 2
    if (x + 1 >= n * 185.9 / 360 && x <= n * 190.5 / 360 && y + 1 >= row(47.82) && y <= row(45.8)) {
      try {
        const response = await super.fetch(url, options)
        if (response.ok && response.headers.get('content-type')?.startsWith('image/')) return response
      } catch (error) {
        if (options.signal?.aborted) throw error
      }
    }
    if (!this.neutralTile) {
      const tile = document.createElement('canvas')
      tile.width = tile.height = 8
      const ctx = tile.getContext('2d')
      ctx.fillStyle = '#64806a'
      ctx.fillRect(0, 0, 8, 8)
      this.neutralTile = new Promise(resolve => tile.toBlob(resolve))
    }
    return new Response(await this.neutralTile)
  }
}

function skyDome() {
  const material = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { sun: { value: new THREE.Vector3(-0.48, 0.57, 0.66).normalize() } },
    vertexShader: `varying vec3 vRay; void main(){ vRay=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `
      varying vec3 vRay; uniform vec3 sun;
      void main(){
        vec3 d=normalize(vRay); float h=clamp(d.y*.5+.5,0.0,1.0);
        vec3 horizon=vec3(.70,.86,.98), zenith=vec3(.045,.27,.68);
        vec3 color=mix(horizon,zenith,smoothstep(.40,.92,h));
        float sunDot=max(dot(d,normalize(sun)),0.0);
        color+=vec3(1.0,.73,.39)*pow(sunDot,210.0)*1.5;
        color+=vec3(.42,.68,1.0)*pow(sunDot,12.0)*.14;
        float horizonGlow=exp(-abs(d.y)*14.0);
        color=mix(color,vec3(.50,.73,.89),horizonGlow*.22);
        gl_FragColor=vec4(color,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  })
  const sky = new THREE.Mesh(new THREE.SphereGeometry(120000, 40, 24), material)
  sky.frustumCulled = false
  sky.renderOrder = -100
  return sky
}

function makeClouds(scene) {
  const cloudRoot = new THREE.Group()
  const mat = new THREE.MeshLambertMaterial({ color: 0xf3faff, transparent: true, opacity: .38, depthWrite: false })
  const shadow = new THREE.MeshLambertMaterial({ color: 0x8baecb, transparent: true, opacity: .12, depthWrite: false })
  const shape = new THREE.SphereGeometry(1, 24, 16)
  const clusters = []
  for (let i = 0; i < 12; i++) {
    const group = new THREE.Group()
    const seed = i * 17.17
    const width = 520 + (i % 4) * 125
    for (let j = 0; j < 7; j++) {
      const puff = new THREE.Mesh(shape, j % 3 === 0 ? shadow : mat)
      const angle = seed + j * 2.37
      const radius = (j % 3) * width * .24
      puff.position.set(Math.cos(angle) * radius, (j % 3) * 32, Math.sin(angle) * radius * .62)
      const scale = .72 + ((i + j * 3) % 5) * .12
      puff.scale.set(width * scale, 175 + (j % 4) * 32, width * .44 * scale)
      group.add(puff)
    }
    cloudRoot.add(group)
    clusters.push({ group, angle: seed, radius: 1900 + (i % 3) * 950, height: 2750 + (i % 3) * 260 })
  }
  scene.add(cloudRoot)
  return (position, time) => {
    for (const item of clusters) {
      const angle = item.angle + time * .0018
      item.group.position.set(position.x + Math.cos(angle) * item.radius, item.height, position.z + Math.sin(angle) * item.radius * .65)
    }
  }
}

function addReorientation(tiles) {
  Object.assign(tiles.lruCache, {
    minSize: 100, maxSize: 500, minBytesSize: 48 * 2**20, maxBytesSize: 120 * 2**20,
  })
  tiles.registerPlugin(new ReorientationPlugin({
    lat: SWISS_ORIGIN.lat * Math.PI / 180,
    lon: SWISS_ORIGIN.lon * Math.PI / 180,
    recenter: true,
  }))
  tiles.registerPlugin(new UnloadTilesPlugin())
}

export function makeSwitzerlandView(parent, preview = null, sourceView = null) {
  const previewRenderer = preview?.renderer || null
  if (!previewRenderer && !sourceView?.gpu) throw new Error('WebGL 2 is unavailable')
  const borrowsSourceCanvas = !previewRenderer && !!sourceView?.gpu
  const sharedRenderer = previewRenderer || (borrowsSourceCanvas
    ? new THREE.WebGLRenderer({ canvas: sourceView.canvas, antialias: true, alpha: false, powerPreference: 'high-performance', logarithmicDepthBuffer: true })
    : null)
  const canvas = sharedRenderer?.domElement || document.createElement('canvas')
  const previewHost = previewRenderer ? canvas.parentElement : null
  const originalParent = canvas.parentElement
  const previewClass = ''
  canvas.className = 'switzerland-world-layer'
  const renderer = sharedRenderer || new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance', logarithmicDepthBuffer: true })
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.16
  renderer.setClearColor(0x3288cf, 1)
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5))
  const status = document.createElement('div')
  const activate = () => {
    status.hidden = false
    if (canvas.parentElement !== parent) parent.append(canvas)
    canvas.className = 'switzerland-world-layer'
    renderer.toneMappingExposure = 1.16
    canvas.hidden = false
  }
  const deactivate = () => {
    status.hidden = true
    if (previewHost && canvas.parentElement !== previewHost) previewHost.append(canvas)
    else if (borrowsSourceCanvas && canvas.parentElement !== originalParent) originalParent?.append(canvas)
    canvas.className = previewClass
    if(previewRenderer)renderer.setPixelRatio(1)
    canvas.hidden = !previewHost && !borrowsSourceCanvas
    if (previewRenderer) {
      renderer.setClearColor(0x000000, 0)
      renderer.toneMappingExposure = 1.22
    }
  }
  activate()

  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x3288cf)
  scene.fog = new THREE.Fog(0x9fc9e8, 42000, 220000)
  const sky = skyDome()
  scene.add(sky)
  scene.add(new THREE.HemisphereLight(0xceeaff, 0x394d5a, 1.28))
  const sun = new THREE.DirectionalLight(0xffefcf, 3.0)
  sun.position.set(-42000, 54000, 32000)
  scene.add(sun)
  const fill = new THREE.DirectionalLight(0x5caeff, .7)
  fill.position.set(37000, 10000, -28000)
  scene.add(fill)
  const updateClouds = makeClouds(scene)

  const camera = new THREE.PerspectiveCamera(82, 1, 1, 250000)
  camera.position.set(0, 1500, 0)
  const raycaster = new THREE.Raycaster()
  raycaster.firstHitOnly = true
  const down = new THREE.Vector3(0, -1, 0)
  const point = new THREE.Vector3()
  const groundCache = new Map()
  let terrainModels = 0, terrainFailed = false

  const terrain = new TilesRenderer(TERRAIN_URL)
  terrain.errorTarget = 4
  terrain.maxDepth = 17
  terrain.fetchOptions = { ...terrain.fetchOptions, mode: 'cors', cache: 'force-cache' }
  terrain.registerPlugin(new SwissTerrainPlugin({ useRecommendedSettings: false, generateNormals: true, smoothSkirtNormals: true }))
  addReorientation(terrain)
  const imagery = new SwissImagery({
    url: SWISSIMAGE_URL, projection: 'EPSG:3857', levels: 19, tileDimension: 256,
    attribution: '© swisstopo',
  })
  terrain.registerPlugin(new ImageOverlayPlugin({ renderer, overlays: [imagery], resolution: 256 }))
  scene.add(terrain.group)
  terrain.addEventListener('load-model', () => { terrainModels++; terrainFailed = false; groundCache.clear() })
  terrain.addEventListener('dispose-model', () => groundCache.clear())
  terrain.addEventListener('load-error', () => { terrainFailed = true })

  const device = matchMedia('(max-width: 700px), (pointer: coarse)').matches ? 'mobile' : 'desktop'
  let buildings = null, vegetation = null
  const loadGltfTiles = (url, errorTarget, maxDepth) => {
    const tiles = new TilesRenderer(url)
    tiles.errorTarget = errorTarget
    tiles.maxDepth = maxDepth
    tiles.fetchOptions = { ...tiles.fetchOptions, mode: 'cors', cache: 'force-cache' }
    const draco = new DRACOLoader()
    draco.setDecoderPath('draco/')
    draco.setDecoderConfig({ type: 'wasm' })
    draco.preload()
    tiles.registerPlugin(new GLTFExtensionsPlugin({ dracoLoader: draco }))
    addReorientation(tiles)
    scene.add(tiles.group)
    return tiles
  }
  buildings = loadGltfTiles(BUILDINGS_URL, device === 'mobile' ? 16 : 8, device === 'mobile' ? 12 : 16)
  if (device === 'desktop') vegetation = loadGltfTiles(VEGETATION_URL, 12, 14)

  const fieldPositions = Object.values(SWISS_AIRFIELDS).map(field => ({
    ...field, local: swissLocal(field.lat, field.lon, field.elevation + 50),
  }))
  const estimateGround = (x, z) => {
    let best = fieldPositions[0], distance = Infinity
    for (const field of fieldPositions) {
      const d = (field.local.x - x) ** 2 + (field.local.z - z) ** 2
      if (d < distance) { best = field; distance = d }
    }
    return best.local.y
  }
  const ground = (x, z) => {
    const ix = Math.round(x / 90), iz = Math.round(z / 90), key = `${ix}:${iz}`
    if (groundCache.has(key)) return groundCache.get(key)
    point.set(ix * 90, 40000, iz * 90)
    raycaster.set(point, down)
    const hit = raycaster.intersectObject(terrain.group, true)[0]
    const estimated = estimateGround(x, z)
    // Coarse globe tiles can sit kilometres below the airfield. Keep runway
    // elevation stable as higher-resolution meshes stream in.
    const runway = fieldPositions.find(f => {
      const dx=x-f.local.x, dz=z-f.local.z, axis=f.heading*rad
      return Math.abs(dx*Math.cos(axis)+dz*Math.sin(axis))<135 && Math.abs(-dx*Math.sin(axis)+dz*Math.cos(axis))<f.length*.5+170
    })
    const height = runway ? runway.local.y : (hit?.point?.y ?? estimated)
    if (groundCache.size > 12000) groundCache.clear()
    groundCache.set(key, height)
    return height
  }

  const project = p => {
    const local = p.clone().sub(camera.position).applyQuaternion(camera.quaternion.clone().invert())
    const aspect = camera.aspect, tan = Math.tan(camera.fov * rad * .5), depth = -local.z || .0001
    const focal = 1 / (2 * tan * aspect)
    return { x: .5 + local.x / (2 * depth * tan * aspect), y: .5 - local.y / (2 * depth * tan), d: depth, f: focal }
  }
  const setTilesCamera = tiles => {
    if (!tiles) return
    tiles.setCamera(camera)
    tiles.setResolutionFromRenderer(camera, renderer)
    tiles.update()
  }
  const render = (state, gaze, prefs, width, height, quality = 1) => {
    const ratio = Math.min((devicePixelRatio || 1) * quality, device === 'mobile' ? 1.1 : 1.65)
    if (renderer.getPixelRatio() !== ratio) renderer.setPixelRatio(ratio)
    if (canvas.width !== Math.floor(width*ratio) || canvas.height !== Math.floor(height*ratio)) renderer.setSize(width, height, false)
    camera.aspect = width / Math.max(1, height)
    const actor = state.a
    const external = gaze.chase || actor.dead
    let rotation, cameraPosition
    if (!external) {
      rotation = actor.q.clone().multiply(gaze.heading).multiply(qrot((prefs.pitch || 0) * rad, -(prefs.yaw || 0) * rad, (prefs.tilt || 0) * rad))
      cameraPosition = vec(0, 1.37, -5.84).add(vec((prefs.x || 0) * .01, (prefs.y || 0) * .01, (prefs.z || 0) * .01)).applyQuaternion(actor.q).add(actor.p)
      camera.fov = prefs.fov || 90
    } else {
      const q = actor.q.clone()
      const bank = vec(1, 0, 0).applyQuaternion(q).y, up = vec(0, 1, 0).applyQuaternion(q).y
      q.multiply(qrot(0, 0, -Math.atan2(bank, up) * (1 - prefs.roll)))
      const distance = (prefs.distance || 36) * Math.max(1, .82 / (width / Math.max(1, height)))
      rotation = q.multiply(qrot(-Math.atan2(prefs.height ?? 7, distance) - gaze.orbitY, -gaze.orbitX, 0))
      cameraPosition = vec(prefs.offset || 0, 0, distance).applyQuaternion(rotation).add(actor.p)
      cameraPosition.y = Math.max(cameraPosition.y, ground(cameraPosition.x, cameraPosition.z) + 2)
      rotation.multiply(qrot(.135 / gaze.zoom, 0, 0))
      camera.fov = prefs.lens || 68
    }
    camera.fov = 2 * Math.atan(Math.tan(camera.fov * rad / 2) / gaze.zoom) / rad
    camera.position.copy(cameraPosition)
    camera.quaternion.copy(rotation)
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld(true)
    terrain.setCamera(camera); terrain.setResolutionFromRenderer(camera, renderer); terrain.update()
    setTilesCamera(buildings); setTilesCamera(vegetation)
    if (state.time === 0 && state.runway) {
      // Wait for the mesh at this runway, not an unrelated tile left from the previous flight.
      point.set(actor.p.x, 40000, actor.p.z)
      raycaster.set(point, down)
      const hit = raycaster.intersectObject(terrain.group, true)[0]
      if (hit && Math.abs(hit.point.y - state.recovery.y + 14) < 32) {
        actor.p.y = Math.max(actor.p.y, hit.point.y + 14)
        state.runwayReady = true
      }
    }
    sky.position.copy(cameraPosition)
    updateClouds(actor.p, state.time || 0)
    const view = {
      project, cam: cameraPosition, rot: rotation, external, cockpit: (u, v) => ({ x: u, y: v, d: 18 }),
      haze: sat((cameraPosition.y - 9000) / 50000), front: forward(rotation), ground,
      renderer: 'swisstopo', scene, camera, sharedRenderer: renderer,
    }
    return view
  }
  const resize = (width, height) => { camera.aspect = width / Math.max(1, height); camera.updateProjectionMatrix() }
  status.className = 'switzerland-credit'
  status.textContent = '© swisstopo · SWITZERLAND'
  parent.append(status)
  const updateStatus = () => {
    status.textContent = terrainFailed
      ? '© swisstopo · terrain connection unavailable'
      : terrainModels
        ? '© swisstopo'
        : '© swisstopo · streaming terrain'
  }
  terrain.addEventListener('load-model', updateStatus)
  terrain.addEventListener('load-error', updateStatus)
  return {
    render, ground, resize, scene, camera, renderer, activate, deactivate,
    get canvas() { return canvas },
    get gpu() { return true },
    get terrainReady() { return terrainModels > 0 },
    get terrainFailed() { return terrainFailed },
    dispose() { terrain.dispose(); buildings?.dispose(); vegetation?.dispose(); if (!sharedRenderer) renderer.dispose(); status.remove(); if (previewHost || borrowsSourceCanvas) deactivate(); else canvas.remove() },
  }
}
