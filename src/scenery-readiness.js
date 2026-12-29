// Presentation-only loading gate. A timeout is a visible error state, never a
// reason to expose incomplete scenery. All work is scoped to the current view.
export function createSceneryGate({settleMs=650,timeoutMs=60000}={}){
  let start=null,stableSince=null,signature=null
  return {
    reset(time){start=time;stableSince=null;signature=null},
    update(time,sample){
      if(start===null)start=time
      const ready=!!sample?.covered && !!sample?.terrainSettled && !!sample?.detailsSettled && !!sample?.photosSettled && !!sample?.frameRendered
      const next=sample?.signature??''
      if(!ready){stableSince=null;signature=null}
      else if(stableSince===null||signature!==next){stableSince=time;signature=next}
      const settled=ready&&time-stableSince>=settleMs
      return {settled,timedOut:!settled&&time-start>=timeoutMs,elapsed:Math.max(0,time-start)}
    },
  }
}
export function visualBusy(tiles){
  if(!tiles)return 0
  const s=tiles.stats||{}
  return (s.queued||0)+(s.downloading||0)+(s.parsing||0)
}
export function sceneryLayerFailures(tiles){
  return Math.max(0,tiles?.stats?.failed||0)+(tiles?.rootLoadingState===-1?1:0)
}
export function sceneryLayerSettled(tiles){
  return !tiles || (!!tiles.root && visualBusy(tiles)===0 && sceneryLayerFailures(tiles)===0)
}
// Insert a nonblocking fence after the final hidden scene draw. It is polled
// on later frames, never blocking the UI or reporting a ready frame early.
export function beginVisualFence(renderer){
  const gl=renderer?.getContext?.()
  if(!gl||typeof gl.fenceSync!=='function')return {poll:()=>true,dispose(){}}
  let sync=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0)
  if(!sync)return {poll:()=>true,dispose(){}}
  gl.flush()
  return {
    poll(){
      if(!sync)return true
      const result=gl.clientWaitSync(sync,0,0)
      if(result===gl.WAIT_FAILED)throw Error('Graphics frame not ready')
      return result===gl.ALREADY_SIGNALED||result===gl.CONDITION_SATISFIED
    },
    dispose(){if(sync){gl.deleteSync(sync);sync=null}},
  }
}
