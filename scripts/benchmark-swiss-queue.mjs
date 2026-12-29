// CPU-only synthetic visual scheduling benchmark. No fetches, tiles, simulation,
// actual GPU upload, or gameplay. Measures callback work under a burst of 100
// equally costly jobs per queue. This is not a network or FPS benchmark.
import {PriorityQueue} from '3d-tiles-renderer/core'
import {FrameLaunchQueue} from '../src/swiss-streaming.js'
let handles=new Map(),id=0
globalThis.requestAnimationFrame=cb=>{handles.set(++id,cb);return id}
globalThis.cancelAnimationFrame=n=>handles.delete(n)
const counts=[25,5,10],launches=[8,1,1]
function sample(bound){
 const queues=counts.map((maxJobs,i)=>bound?new FrameLaunchQueue({maxJobs:[12,2,3][i],starts:launches[i],priority:(a,b)=>a-b}):Object.assign(new PriorityQueue(),{maxJobs,priorityCallback:(a,b)=>a-b}))
 const starts=[],times=[]
 let remaining=300,n=0
 for(const q of queues)for(let i=0;i<100;i++)q.add(i,()=>{
   n++
   // Emulate bounded, repeatable synchronous CPU work (one millisecond).
   const until=performance.now()+1
   while(performance.now()<until){}
   remaining--
 })
 return (async()=>{
  let f=0
  while(remaining>0){
   n=0
   if(bound)for(let i=0;i<queues.length;i++)queues[i].beginFrame(f,launches[i])
   const start=performance.now()
   const list=[...handles.values()];handles.clear()
   for(const cb of list)cb()
   for(let i=0;i<20;i++)await Promise.resolve()
   starts.push(n);times.push(performance.now()-start)
   f++;if(f>350)throw Error('stuck')
  }
  const pct=(arr,p)=>[...arr].sort((a,b)=>a-b)[Math.floor((arr.length-1)*p)]
  return {syntheticFramesToDrain:f,maximumJobsInFrame:Math.max(...starts),p95WorkMs:+pct(times,.95).toFixed(2),worstWorkMs:+Math.max(...times).toFixed(2)}
 })()
}
const results=[]
for(const bound of [false,true,false,true])results.push({controller:bound?'bounded':'baseline native',...await sample(bound)})
console.log(JSON.stringify(results,null,2))
