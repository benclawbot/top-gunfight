import {createBakedSwissVisual} from './baked-swiss-visual.js'
import {createScannedScenery,useScannedScenery} from './scanned-scenery.js'
import {sceneryDetailProfile,selectionResolution} from './scenery-detail-profile.js'
import {installStructuralScenery} from './structural-scenery.js'
import {getFoliagePattern} from './foliage-material.js'
import {sceneryLayerSettled,sceneryLayerFailures,visualBusy} from './scenery-readiness.js'
import {createSwissStreaming} from './swiss-streaming.js'
import {swissImageryProfile,configureAerialTexture} from './swiss-imagery-quality.js'
import { groundPhotos } from './swiss-imagery.js'
import { dressScenery } from './swiss-scenery.js'
import { alpineCockpit } from './alpine-cockpit.js'
import { createSwissAtmosphere } from './swiss-atmosphere.js'
import { skyProbe } from './lighting.js'
import {createSwissLightRig,solarTime} from './lighting-cycle.js'
import * as THREE from 'three'
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js'
import { TilesRenderer } from '3d-tiles-renderer/three'
import {
  GLTFExtensionsPlugin, ImageOverlayPlugin, QuantizedMeshPlugin,
  ReorientationPlugin, UnloadTilesPlugin, XYZTilesOverlay,
} from '3d-tiles-renderer/three/plugins'
import { SWISS_AIRFIELDS, SWISS_ORIGIN, swissLocal, swissAltitude } from './switzerland.js'
import { forward, qrot, rad, vec, clamp, sat, SWISS_FREE } from './sim.js'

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
  constructor(options,profile){super(options);this.profile=profile}
  async getTexture(...args){return configureAerialTexture(await super.getTexture(...args),this.profile)}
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

function addReorientation(tiles) {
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
  renderer.toneMappingExposure = .86
  renderer.setClearColor(0x3288cf, 1)
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5))
  const device = matchMedia('(max-width: 700px), (pointer: coarse)').matches ? 'mobile' : 'desktop'
  const streaming = createSwissStreaming({mobile:device === 'mobile'})
  const status = document.createElement('div')
  const sceneryDebug=new URLSearchParams(location.search).get('sceneryDebug')==='1'
  let nextSceneryStatus=0
  let bakedVisual=null
  const activate = () => {
    streaming.setActive(true)
    status.hidden = false
    if (canvas.parentElement !== parent) parent.append(canvas)
    canvas.className = 'switzerland-world-layer'
    renderer.toneMappingExposure = .86
    canvas.hidden = false
  }
  const deactivate = () => {
    streaming.setActive(false)
    photos.pause()
    bakedVisual?.deactivate()
    status.hidden = true
    if (previewHost && canvas.parentElement !== previewHost) previewHost.append(canvas)
    else if (borrowsSourceCanvas && canvas.parentElement !== originalParent) originalParent?.append(canvas)
    canvas.className = previewClass
    if(previewRenderer)renderer.setPixelRatio(1)
    canvas.hidden = !previewHost && !borrowsSourceCanvas
    if (previewRenderer) {
      renderer.setClearColor(0x000000, 0)
      renderer.toneMappingExposure = 1
      renderer.shadowMap.needsUpdate = true
    }
  }
  activate()

  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x3288cf)
  scene.fog = new THREE.FogExp2(0xafcae4, .000027)
  scene.environment = skyProbe(false,true)
  const atmosphere = createSwissAtmosphere(scene,renderer)
  const lightRig=createSwissLightRig(scene,renderer,device==='mobile')
  const updatePanel = alpineCockpit(scene,sourceView)

  const camera = new THREE.PerspectiveCamera(82, 1, .08, 250000)
  camera.position.set(0, 1500, 0)
  const raycaster = new THREE.Raycaster()
  raycaster.firstHitOnly = true
  const down = new THREE.Vector3(0, -1, 0)
  const point = new THREE.Vector3()
  const groundCache = new Map()
  let terrainModels = 0, terrainFailed = false
  const visualRay = new THREE.Raycaster()
  visualRay.firstHitOnly=true
  const visualNDC=new THREE.Vector2()
  let lastCoverageTime=-Infinity,coverage={tested:0,hits:0,covered:false}
  let localGround=false,activeActor=null,lastFrameRendered=false,viewUpdated=false

  const terrain = new TilesRenderer(TERRAIN_URL)
  streaming.bindTiles(terrain,'terrain')
  terrain.maxDepth = 17
  terrain.fetchOptions = { ...terrain.fetchOptions, mode: 'cors', cache: 'force-cache' }
  terrain.registerPlugin(new SwissTerrainPlugin({ useRecommendedSettings: false, generateNormals: true, smoothSkirtNormals: true }))
  addReorientation(terrain)
  const imageryProfile=swissImageryProfile(device==='mobile',renderer.capabilities.getMaxAnisotropy())
  const imagery = new SwissImagery({
    url: SWISSIMAGE_URL, projection: 'EPSG:3857', levels: imageryProfile.levels, tileDimension: 256,
    attribution: '© swisstopo',
  },imageryProfile)
  const imageOverlay=new ImageOverlayPlugin({renderer,overlays:[imagery],resolution:imageryProfile.resolution})
  terrain.registerPlugin(imageOverlay)
  streaming.bindImagery(imagery,imageOverlay)
  scene.add(terrain.group)
  const scanned=useScannedScenery(globalThis.location?.search)?createScannedScenery():null
  bakedVisual=createBakedSwissVisual({scene,terrain,toLocal:swissLocal,mobile:device==='mobile'})
  const photos=groundPhotos(terrain,SWISSIMAGE_URL,device==='mobile',scanned,bakedVisual)
  terrain.addEventListener('load-model', e => { atmosphere.shadeModel(e.scene); terrainModels++; terrainFailed = false; groundCache.clear() })
  terrain.addEventListener('dispose-model', () => groundCache.clear())
  terrain.addEventListener('load-error', () => { terrainFailed = true })


  let buildings = null, vegetation = null
  const draco = new DRACOLoader()
  draco.setDecoderPath('draco/')
  draco.setDecoderConfig({type:'wasm'})
  draco.setWorkerLimit(streaming.dracoWorkers)
  draco.preload()
  const loadGltfTiles = (url, errorTarget, maxDepth) => {
    const tiles = new TilesRenderer(url)
    tiles.errorTarget = errorTarget
    tiles.maxDepth = maxDepth
    tiles.fetchOptions = { ...tiles.fetchOptions, mode: 'cors', cache: 'force-cache' }
    tiles.registerPlugin(new GLTFExtensionsPlugin({dracoLoader:draco,autoDispose:false}))
    // Existing decorative geometry only: empty model containers must not be treated as drawable LODs.
    if(url===BUILDINGS_URL)installStructuralScenery(tiles)
    dressScenery(tiles,url===VEGETATION_URL,scanned)
    tiles.addEventListener('load-model',event=>atmosphere.shadeModel(event.scene,false))
    streaming.bindTiles(tiles,url===VEGETATION_URL?'vegetation':'building',url===VEGETATION_URL?1250:240)
    addReorientation(tiles)
    scene.add(tiles.group)
    return tiles
  }
  // The original baked foliage atlas is embedded in the bundle; upload it
  // before the first covered frame. This never requests scenery data.
  renderer.initTexture(getFoliagePattern())
  const detailProfile=sceneryDetailProfile(device==='mobile')
  buildings=loadGltfTiles(BUILDINGS_URL,detailProfile.building.errorTarget,detailProfile.building.maxDepth)
  vegetation=loadGltfTiles(VEGETATION_URL,detailProfile.vegetation.errorTarget,detailProfile.vegetation.maxDepth)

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
    const height = runway ? (runway.surfaceY??runway.local.y) : (hit?.point?.y ?? estimated)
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
  // Traverse a wider frustum for nearby scenery so side tiles and the next
  // stretch of the flight path begin loading before entering the frame.
  let nearSurface=false
  const sceneryCamera=new THREE.PerspectiveCamera()
  // A level pilot camera can exclude the coarse parent below the runway.
  // Keep a separate downward selection frustum until clear of the field.
  const surfaceCamera=new THREE.PerspectiveCamera(54,1,1,35000)
  surfaceCamera.rotation.x=-Math.PI/2
  let trackingSurface=false
  const setTilesCamera = tiles => {
    if (!tiles) return
    tiles.setCamera(sceneryCamera)
    // Keep streaming range independent of adaptive pixel-ratio changes. A
    // temporary frame drop must not unload the trees we are approaching.
    const reference=device==='mobile'?640:960
    const [width,height]=selectionResolution(reference,camera.aspect,camera.fov,sceneryCamera.fov)
    tiles.setResolution(sceneryCamera,width,height)
    tiles.update()
  }
  const render = (state, gaze, prefs, width, height, quality = 1) => {
    viewUpdated=true
    streaming.beginFrame()
    const mobile = device === 'mobile'
    const high = prefs.quality === 2
    const density = (devicePixelRatio || 1) * quality
    const target = high ? Math.max(mobile ? 1.25 : 1.5, density)
      : !mobile && prefs.quality !== 1 ? Math.max(1.12 * quality, density) : density
    const budget = Math.sqrt((mobile ? 3000000 : 8400000) / Math.max(1,width*height))
    const ratio = Math.min(target, budget, high ? (mobile ? 1.5 : 2) : (mobile ? 1.1 : 1.65))
    if (renderer.getPixelRatio() !== ratio) renderer.setPixelRatio(ratio)
    if (canvas.width !== Math.floor(width*ratio) || canvas.height !== Math.floor(height*ratio)) renderer.setSize(width, height, false)
    camera.aspect = width / Math.max(1, height)
    const actor = state.a
    activeActor=actor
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
    const span = external ? clamp(camera.aspect,1.05,2.2) : clamp(camera.aspect,1.02,2.25)
    camera.fov = 2 * Math.atan(Math.tan(camera.fov * rad / 2) / (gaze.zoom*span)) / rad
    camera.position.copy(cameraPosition)
    camera.quaternion.copy(rotation)
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld(true)
    // Supersampling increases fragment resolution, not terrain cache capacity.
    // Select a stable mesh budget independent of the drawing buffer and DPR.
    const meshHeight=Math.min(height,mobile?410:540)
    // Limit the runway working set before the fine mesh exhausts the cache.
    const surfaceEstimate=estimateGround(actor.p.x,actor.p.z)
    const nearEstimate=actor.p.y-surfaceEstimate<1500
    terrain.errorTarget=state.preparing||nearEstimate?(mobile?8:6):mobile?3.8:2.7
    terrain.setCamera(camera)
    terrain.setResolution(camera,meshHeight*camera.aspect,meshHeight)
    if(state.preparing||nearEstimate){
      surfaceCamera.position.copy(actor.p)
      surfaceCamera.position.y=Math.min(actor.p.y+650,Math.max(surfaceEstimate+900,actor.p.y-1300))
      surfaceCamera.updateMatrixWorld(true)
      terrain.setCamera(surfaceCamera)
      terrain.setResolution(surfaceCamera,384,384)
      trackingSurface=true
    }else if(trackingSurface){
      terrain.deleteCamera(surfaceCamera)
      trackingSurface=false
    }
    terrain.update()
    const agl=actor.p.y-ground(actor.p.x,actor.p.z)
    nearSurface=agl<800
    photos.update(actor.p,forward(rotation),agl)
    sceneryCamera.copy(camera)
    sceneryCamera.fov=Math.min(130,1.25*camera.fov)
    sceneryCamera.far=7900
    sceneryCamera.updateProjectionMatrix()
    setTilesCamera(buildings)
    sceneryCamera.far=2850
    sceneryCamera.updateProjectionMatrix()
    if(!state.preparing||localGround)setTilesCamera(vegetation)
    // Noncombat Swiss-free presentation only, independent of all flight state.
    bakedVisual.update(camera,prefs.mode===SWISS_FREE,{buildings:buildings?.visibleTiles?.size||0,vegetation:vegetation?.visibleTiles?.size||0})
    if(sceneryDebug&&performance.now()>=nextSceneryStatus){nextSceneryStatus=performance.now()+850;updateStatus()}
    if (state.time === 0 && state.runway) {
      // Wait for the mesh at this runway, not an unrelated tile left from the previous flight.
      point.set(actor.p.x, 40000, actor.p.z)
      raycaster.set(point, down)
      const hit = raycaster.intersectObject(terrain.group, true)[0]
      const field=fieldPositions.find(f=>f.lat===state.runway.lat&&f.lon===state.runway.lon)
      if (field && hit && terrain.visibleTiles.size>2 && Math.abs(hit.point.y-field.local.y)<95) {
        // Use the same measured plane for takeoff, collision and recovery.
        if(field.surfaceY!==hit.point.y)groundCache.clear()
        field.surfaceY=hit.point.y
        actor.p.y=state.recovery.y=field.surfaceY+14
        state.runwayReady = true
      }
    }
    const solar=solarTime(state.time||0)
    lightRig.update(solar,actor,agl,prefs.quality)
    atmosphere.update(camera,state.time || 0,quality)
    const view = {
      project, cam: cameraPosition, rot: rotation, external, usesPanelAtlas:!external, cockpit: updatePanel(actor,external,project,camera,state,solar),
      haze: sat((cameraPosition.y - 9000) / 50000), front: forward(rotation), ground,
      renderer: 'swisstopo', scene, camera, sharedRenderer: renderer,
    }
    return view
  }
  const resize = (width, height) => { camera.aspect = width / Math.max(1, height); camera.updateProjectionMatrix() }
  status.className = 'switzerland-credit'
  const waterCredit = document.createElement('a')
  waterCredit.href = 'https://www.openstreetmap.org/copyright'
  waterCredit.target = '_blank'
  waterCredit.rel = 'noopener noreferrer'
  waterCredit.textContent = '© OpenStreetMap contributors'
  const updateStatus = () => {
    const note = terrainFailed ? ' · terrain connection unavailable' : terrainModels ? '' : ' · streaming terrain'
    // Optional renderer-only diagnostics: counts, not coordinates or flight data.
    const baked=bakedVisual?.status()
    const details=sceneryDebug?` · 3D tiles: B ${buildings?.visibleTiles?.size||0} / V ${vegetation?.visibleTiles?.size||0} · errors ${sceneryLayerFailures(buildings)+sceneryLayerFailures(vegetation)}`:''
    status.replaceChildren(document.createTextNode('© swisstopo · '), waterCredit, document.createTextNode(note+details+(sceneryDebug&&baked?.active?' · baked B '+baked.buildings+' / V '+baked.trees:'')))
  }
  updateStatus()
  ;(document.getElementById('terrainAttribution')||parent).append(status)
  terrain.addEventListener('load-model', updateStatus)
  terrain.addEventListener('load-error', updateStatus)
  return {
    render, ground, resize, scene, camera, renderer, activate, deactivate,
    get streamingStats(){return streaming.status()},
    get canvas() { return canvas },
    get gpu() { return true },
    resetPreparation(){lastCoverageTime=-Infinity;coverage={tested:0,hits:0,covered:false};lastFrameRendered=false;viewUpdated=false},
    notePreparationDraw(){lastFrameRendered=true},
    retryVisuals(){
      terrain.resetFailedTiles?.();buildings?.resetFailedTiles?.();vegetation?.resetFailedTiles?.()
      imageOverlay.resetFailedOverlays?.();photos.retry();bakedVisual?.retry();terrainFailed=false;lastCoverageTime=-Infinity;lastFrameRendered=false
    },
    preparationStatus(time=performance.now()){
      // Sample only the first visible view, only during covered preparation.
      // The existing terrain parent is kept visible while child imagery loads.
      if(viewUpdated&&time-lastCoverageTime>=350){
        lastCoverageTime=time
        let tested=0,hits=0
        localGround=false
        if(terrain.visibleTiles.size){
          point.set(activeActor.p.x,40000,activeActor.p.z)
          raycaster.set(point,down)
          const surface=raycaster.intersectObject(terrain.group,true)[0]
          localGround=!!surface&&swissAltitude(surface.point)>-100
          for(const [x,y] of [[-.72,-.82],[0,-.82],[.72,-.82],[-.45,-.44],[.45,-.44],[0,-.16]]){
            visualNDC.set(x,y);visualRay.setFromCamera(visualNDC,camera)
            if(visualRay.ray.direction.y>=-.07)continue
            tested++
            const sample=visualRay.intersectObject(terrain.group,true)[0]
            if(sample&&swissAltitude(sample.point)>-100)hits++
          }
        }
        coverage={tested,hits,covered:!!terrain.visibleTiles.size&&hits===tested}
      }
      const aerial=photos.status()
      const terrainSettled=!!terrain.root&&visualBusy(terrain)===0&&coverage.covered
      const stats=streaming.status()
      const laneIdle=q=>!q.running&&!q.queued
      const detailFailures={buildings:sceneryLayerFailures(buildings),vegetation:sceneryLayerFailures(vegetation)}
      const detailsSettled=[buildings,vegetation].every(layer=>sceneryLayerSettled(layer)&&!(layer?.getPluginByName('FADE_TILES_PLUGIN')?.fadingTiles||0))&&[stats.detailHierarchy,stats.detailParse,stats.detailNetwork].every(laneIdle)
      const queues=[stats.terrainHierarchy,stats.terrainParse,stats.imageryCompose,stats.terrainNetwork,stats.imageryNetwork].every(laneIdle)
      const cockpitSettled=updatePanel.preparationReady(activeActor)
      const photosSettled=aerial.settled&&queues&&cockpitSettled
      const signature=[terrain.visibleTiles.size,buildings?.visibleTiles.size||0,
        vegetation?.visibleTiles.size||0,aerial.resident,aerial.unavailable].join(':')
      return {localGround,covered:coverage.covered,terrainSettled,detailsSettled,photosSettled:photosSettled&&(scanned?.ready()??true)&&(bakedVisual?.ready()??true),frameRendered:lastFrameRendered,signature,
        terrainTiles:terrain.visibleTiles.size,detailTiles:(buildings?.visibleTiles.size||0)+(vegetation?.visibleTiles.size||0),
        cockpitSettled,detailFailures,terrainBusy:visualBusy(terrain),detailBusy:visualBusy(buildings)+visualBusy(vegetation),aerial,coverage:{...coverage},failed:terrainFailed}
    },
    get terrainReady() { return terrainModels > 0 },
    get terrainFailed() { return terrainFailed },
    dispose() { streaming.setActive(false); updatePanel.dispose(); atmosphere.dispose(); lightRig.dispose(); scene.environment.dispose(); photos.dispose(); bakedVisual?.dispose(); scanned?.dispose(); terrain.dispose(); buildings?.dispose(); vegetation?.dispose(); draco.dispose(); if (!sharedRenderer) renderer.dispose(); status.remove(); if (previewHost || borrowsSourceCanvas) deactivate(); else canvas.remove() },
  }
}
