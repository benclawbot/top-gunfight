/**
 * Presentation-only scenery loading budgets. No prediction, motion controls, or
 * gameplay signals. Adapt work scheduling to actual display frame cadence.
 * 3d-tiles-renderer @0.5.5; use its native depth, error, frustum and eviction rules.
 */
import { PriorityQueue, DownloadPriorityQueue, LRUCache, DEFAULT_LRU_CACHE, unifiedPriorityCallback } from '3d-tiles-renderer/core'
import { TilesFadePlugin } from '3d-tiles-renderer/three/plugins'

const MB = 2 ** 20
const PRESETS = Object.freeze({
  desktop: Object.freeze({ parse: 2, detailParse: 1, imageCompose: 3, nodes: 12, detailNodes: 6,
    terrainNet: 8, detailNet: 3, imageNet: 8, minCache: 112, maxCache: 304,
    minTiles: 250,maxTiles: 1900,fadeOuts: 24,fadeDuration: 240,dracoWorkers: 2 }),
  mobile: Object.freeze({ parse: 1, detailParse: 1, imageCompose: 2, nodes: 8, detailNodes: 4,
    terrainNet: 5, detailNet: 2, imageNet: 5, minCache: 56, maxCache: 174,
    minTiles: 180,maxTiles: 1200,fadeOuts: 12,fadeDuration: 210,dracoWorkers: 1 }),
})

// Queue callbacks with unknown priorities belong to imagery's per-origin fetch
// scheduler; leave its native order. For models favor used / in-view work
// while preserving the dependency and nearest-pixel-error library policy.
function visualPriority(a,b){
  const tA=a?.traversal,tB=b?.traversal
  if(tA&&tB){
    // Structural parents cannot be deferred behind their visible descendants;
    // retain 0.5.5's native parent-first logic if either ancestry isn't ready.
    const structural=!!a.internal?.hasUnrenderableContent||!!b.internal?.hasUnrenderableContent
    if(!structural && !!tA.used !== !!tB.used)return tA.used?1:-1
    if(!structural && !!tA.inFrustum !== !!tB.inFrustum)return tA.inFrustum?1:-1
  }
  return unifiedPriorityCallback(a,b)
}
function nodePriority(a,b){
  if(a.parent===b.parent)return 0
  if(!a.parent)return 1
  if(!b.parent)return -1
  return visualPriority(a.parent,b.parent)
}
function composePriority(a,b){
  const ta=a.tile,tb=b.tile
  if(!ta||!tb)return 0
  const va=ta.internal?.renderer?.visibleTiles.has(ta),vb=tb.internal?.renderer?.visibleTiles.has(tb)
  if(va!==vb)return va?1:-1
  return visualPriority(ta,tb)
}

/**
 * Dispatch at most launchLimit new work per display frame. Keep the native
 * PriorityQueue bookkeeping (promise rejection, cancellation, sorting).
 * Wrapping sync jobs in Promise.resolve() retains their slots for the current
 * dispatch; they cannot consume the entire queue in one blocking while-loop.
 */
export class FrameLaunchQueue extends PriorityQueue{
  constructor({ maxJobs, starts, priority }){
    super()
    this.maxJobs=maxJobs
    this.launchLimit=starts
    this.priorityCallback=priority
    this.frameId=-1
    this.available=starts
    this.enabled=true
    this.started=0
    this.totalStarted=0
  }
  beginFrame(id,limit){
    if(this.frameId===id)return
    this.frameId=id
    this.launchLimit=limit
    this.available=limit
    this.started=0
    // The game schedules its next RAF before the renderer queues any work.
    // Dispatch in this frame, before the next beginFrame can revoke the
    // alternating building/vegetation slot or the slow-frame allowance.
    if(this.enabled&&limit>0&&this.items.length&&this.currJobs<this.maxJobs)
      queueMicrotask(()=>this.tryRunJobs())
  }
  setEnabled(enabled){
    this.enabled=enabled
    if(enabled&&this.items.length)this.scheduleJobRun()
  }
  add(item,callback){
    return super.add(item,queued=>{
      this.available=Math.max(0,this.available-1)
      this.started++
      this.totalStarted++
      return Promise.resolve().then(()=>callback(queued))
    })
  }
  tryRunJobs(){
    if(!this.enabled||this.available<=0)return
    const limit=this.maxJobs
    if(this.currJobs>=limit)return
    if(!this.items.length)return
    // Native queue dispatches a callback synchronously but treats the deferred
    // result as still running. This makes the launch limit exact even with sync
    // lightweight parse/expand callbacks.
    this.maxJobs=Math.min(limit,this.currJobs+this.available)
    try{super.tryRunJobs()}
    finally{this.maxJobs=limit}
  }
}

function newDownloadQueue(maxJobs,priority=visualPriority){
  const q=new DownloadPriorityQueue()
  q.maxJobsPerOrigin=maxJobs
  q.priorityCallback=priority
  return q
}
export function createSwissStreaming(options={}){
  const {mobile=false,clock=()=>performance.now()}=options
  const preset=mobile?PRESETS.mobile:PRESETS.desktop
  let lastTime=null,ewma=16.67,frameId=0,slow=0,active=true
  // Desktop reserves a visual-only lane for existing decorative buildings.
  // Dense vegetation cannot consume every detail request/cache entry.
  // Mobile retains the exact shared budget and queue layout.
  const separateBuildings=!mobile
  const terrainParse=new FrameLaunchQueue({maxJobs:preset.parse,starts:1,priority:visualPriority})
  const detailsParse=new FrameLaunchQueue({maxJobs:preset.detailParse,starts:1,priority:visualPriority})
  const buildingParse=separateBuildings?new FrameLaunchQueue({maxJobs:1,starts:0,priority:visualPriority}):detailsParse
  const terrainNodes=new FrameLaunchQueue({maxJobs:preset.nodes,starts:mobile?4:8,priority:nodePriority})
  const detailsNodes=new FrameLaunchQueue({maxJobs:separateBuildings?2:preset.detailNodes,starts:2,priority:nodePriority})
  const buildingNodes=separateBuildings?new FrameLaunchQueue({maxJobs:4,starts:2,priority:nodePriority}):detailsNodes
  const compose=new FrameLaunchQueue({maxJobs:preset.imageCompose,starts:1,priority:composePriority})
  const lanes=[...new Set([terrainParse,detailsParse,buildingParse,terrainNodes,detailsNodes,buildingNodes,compose])]
  const terrainNetwork=newDownloadQueue(preset.terrainNet),detailsNetwork=newDownloadQueue(separateBuildings?1:preset.detailNet),imageryNetwork=newDownloadQueue(preset.imageNet,unifiedPriorityCallback)
  const buildingNetwork=separateBuildings?newDownloadQueue(2):detailsNetwork
  const net=[{q:terrainNetwork,limit:preset.terrainNet},{q:detailsNetwork,limit:separateBuildings?1:preset.detailNet},{q:imageryNetwork,limit:preset.imageNet}]
  if(separateBuildings)net.push({q:buildingNetwork,limit:2})
  function visualCache(minTiles,maxTiles,minMB,maxMB){
    const q=new LRUCache()
    q.unloadPriorityCallback=DEFAULT_LRU_CACHE.unloadPriorityCallback
    Object.assign(q,{minSize:minTiles,maxSize:maxTiles,minBytesSize:minMB*MB,maxBytesSize:maxMB*MB})
    return q
  }
  // Keep exact aggregate desktop and mobile byte/tile limits. This is a
  // reservation, not a larger graphics-memory budget.
  const reserved=separateBuildings?{minTiles:80,maxTiles:500,minCache:40,maxCache:96}:null
  const cache=visualCache(preset.minTiles-(reserved?.minTiles||0),preset.maxTiles-(reserved?.maxTiles||0),
    preset.minCache-(reserved?.minCache||0),preset.maxCache-(reserved?.maxCache||0))
  const buildingCache=separateBuildings?visualCache(reserved.minTiles,reserved.maxTiles,reserved.minCache,reserved.maxCache):cache
  let totalFrameMs=0
  const queueConfig=(time)=>{
    const dt=lastTime===null?16.67:time-lastTime
    lastTime=time
    if(dt>=0&&dt<500){ewma=.89*ewma+.11*dt;totalFrameMs=dt;slow=Math.max(0,Math.min(24,slow+(ewma>25?2:-1)))}
    // Leave terrain and visible photography available at ALL quality levels.
    // During slow frames, reduce new distant/background detail work, not image
    // resolution, tile depth, or required geometric detail.
    const pressured=slow>=6
    const detailOn=!pressured||frameId%3===0
    terrainParse.beginFrame(frameId,1)
    terrainNodes.beginFrame(frameId,pressured?4:(mobile?4:8))
    compose.beginFrame(frameId,1)
    if(separateBuildings){
      // One new model decode per frame across the two detail lanes; alternate
      // when both wait, and borrow the slot when only one has work.
      const room=detailOn&&detailsParse.currJobs+buildingParse.currJobs<preset.detailParse
      const buildTurn=buildingParse.items.length>0&&(!detailsParse.items.length||frameId%2===0)
      buildingParse.beginFrame(frameId,room&&buildTurn?1:0)
      detailsParse.beginFrame(frameId,room&&!buildTurn?1:0)
      buildingNodes.beginFrame(frameId,detailOn?2:0)
      detailsNodes.beginFrame(frameId,detailOn?2:0)
    }else{
      detailsParse.beginFrame(frameId,detailOn?1:0)
      detailsNodes.beginFrame(frameId,detailOn?2:0)
    }
    frameId++
  }
  queueConfig(clock())
  return {
    cache,
    get dracoWorkers(){return preset.dracoWorkers},
    bindTiles(tiles,kind='detail',fadeDuration=null){
      const land=kind==='terrain',building=kind==='building'&&separateBuildings
      tiles.lruCache=building?buildingCache:cache
      // Bound synchronous hierarchy preprocessing; the library defers remaining nodes.
      tiles.maxTilesProcessed=land?(mobile?90:140):(mobile?40:70)
      tiles.downloadQueue=land?terrainNetwork:building?buildingNetwork:detailsNetwork
      tiles.parseQueue=land?terrainParse:building?buildingParse:detailsParse
      tiles.processNodeQueue=land?terrainNodes:building?buildingNodes:detailsNodes
      // Keep the native parent/child REPLACE semantics. Fade only independent
      // visual building and foliage models; terrain keeps an opaque parent
      // until children are ready (no dither holes in ground).
      if(!land)tiles.registerPlugin(new TilesFadePlugin({
        fadeDuration:fadeDuration??preset.fadeDuration,fadeRootTiles:true,maximumFadeOutTiles:preset.fadeOuts,
      }))
    },
    bindImagery(overlay,overlayPlugin){
      overlay.downloadQueue=imageryNetwork
      // ImageOverlayPlugin initializes processQueue to a shared global in init().
      // Call this after plugin registration (but before first tiles.update()).
      overlayPlugin.processQueue=compose
    },
    beginFrame(time=clock()){
      if(active)queueConfig(time)
    },
    setActive(on){
      active=!!on
      if(active){lastTime=null;queueConfig(clock())}
      for(const {q,limit} of net){
        q.maxJobsPerOrigin=active?limit:0
        if(active)for(const originQueue of q.originQueues.values())if(originQueue.items.length)originQueue.scheduleJobRun()
      }
      for(const q of lanes)q.setEnabled(active)
    },
    status(){
      const stats=q=>({running:q.currJobs,queued:q.items.length,started:q.started,totalStarted:q.totalStarted})
      const network=q=>[...q.originQueues.values()].reduce((a,x)=>{a.running+=x.currJobs;a.queued+=x.items.length;return a},{running:0,queued:0})
      const combine=(a,b)=>Object.fromEntries(Object.keys(a).map(k=>[k,a[k]+(b[k]||0)]))
      const detailParse=separateBuildings?combine(stats(detailsParse),stats(buildingParse)):stats(detailsParse)
      const detailHierarchy=separateBuildings?combine(stats(detailsNodes),stats(buildingNodes)):stats(detailsNodes)
      const detailNetwork=separateBuildings?combine(network(detailsNetwork),network(buildingNetwork)):network(detailsNetwork)
      return {frameMs:totalFrameMs,meanFrameMs:ewma,pressured:slow>=6,active,
        terrainParse:stats(terrainParse),detailParse,imageryCompose:stats(compose),
        terrainHierarchy:stats(terrainNodes),detailHierarchy,
        terrainNetwork:network(terrainNetwork),detailNetwork,imageryNetwork:network(imageryNetwork),
        cacheTiles:cache.itemSet.size+(separateBuildings?buildingCache.itemSet.size:0),
        cacheBytes:cache.cachedBytes+(separateBuildings?buildingCache.cachedBytes:0)}
    },
  }
}
