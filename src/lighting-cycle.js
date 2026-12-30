import * as THREE from 'three'

// One hour of accumulated flight time advances the sun by a full day.
// A mid-afternoon summer departure provides daylight for the start of a sortie.
export const DAY_LENGTH_SECONDS=3600
export const START_HOUR=15
export function solarTime(seconds=0) {
 const hour=((START_HOUR+seconds*24/DAY_LENGTH_SECONDS)%24+24)%24
 const angle=(hour-12)*Math.PI/12
 const latitude=46.8*Math.PI/180,declination=15*Math.PI/180
 const x=Math.cos(declination)*Math.sin(angle)
 const y=Math.sin(latitude)*Math.sin(declination)+Math.cos(latitude)*Math.cos(declination)*Math.cos(angle)
 const z=Math.cos(latitude)*Math.sin(declination)-Math.sin(latitude)*Math.cos(declination)*Math.cos(angle)
 const day=THREE.MathUtils.smoothstep(y,-.12,.24)
 const twilight=THREE.MathUtils.smoothstep(y,-.23,-.035)*(1-THREE.MathUtils.smoothstep(y,.10,.50))
 const direct=THREE.MathUtils.smoothstep(y,-.015,.16)*(.50+.50*Math.sqrt(Math.max(0,y)))
 return {hour,direction:[x,y,z],day,twilight,direct}
}
export function solarClock(seconds) {
 const minutes=Math.floor(solarTime(seconds).hour*60+1e-6)%1440
 return String(Math.floor(minutes/60)).padStart(2,'0')+':'+String(minutes%60).padStart(2,'0')
}

// The same uniforms serve the terrain, skylight, cloud volumes and water.
// A zero enabled flag preserves the original daylight for offline shader tools.
export const SOLAR_GLSL=`
uniform float solarEnabled;
uniform vec3 solarDirection;
uniform float solarDay,solarTwilight,solarDirect;
#define visualSun (solarEnabled>.5?solarDirection:vec3(.754,.592,-.283))
float skyDay(){return solarEnabled>.5?solarDay:1.;}
float sunDirect(){return solarEnabled>.5?solarDirect:1.;}
float twilightGlow(){return solarEnabled>.5?solarTwilight:0.;}
`
export function solarUniforms(){
 return {solarEnabled:{value:1},solarDirection:{value:new THREE.Vector3()},solarDay:{value:1},
  solarTwilight:{value:0},solarDirect:{value:1}}
}
export function updateSolarUniforms(uniforms,solar){
 uniforms.solarDirection.value.fromArray(solar.direction)
 uniforms.solarDay.value=solar.day
 uniforms.solarTwilight.value=solar.twilight
 uniforms.solarDirect.value=solar.direct
}

// The shadow frustum tracks a local footprint near the aircraft. A smaller
// footprint at cruising altitude gives the aircraft finer self-shadowing.
export function createSwissLightRig(scene,renderer,mobile=false){
 const sun=new THREE.DirectionalLight(0xffead0,2.8)
 const bounce=new THREE.HemisphereLight(0xc4dfff,0x817864,.55)
 const moon=new THREE.DirectionalLight(0xa3bce9,0)
 const cold=new THREE.Color(0x6d83ae),blue=new THREE.Color(0xc8e2ff)
 const groundNight=new THREE.Color(0x32384a),groundDay=new THREE.Color(0x847a65)
 const warm=new THREE.Color(0xffb372),white=new THREE.Color(0xfff1de)
 const dawnFog=new THREE.Color(0xa58b87),dayFog=new THREE.Color(0xaec9e0),nightFog=new THREE.Color(0x14233d)
 const dir=new THREE.Vector3(),center=new THREE.Vector3(),forward=new THREE.Vector3()
 sun.shadow.mapSize.set(mobile?1024:2048,mobile?1024:2048)
 sun.shadow.camera.near=1
 sun.shadow.camera.far=9500
 sun.shadow.bias=-.000035
 sun.shadow.normalBias=.20
 sun.shadow.radius=2
 sun.castShadow=true
 scene.add(sun,sun.target,bounce,moon)
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=THREE.PCFSoftShadowMap
 let previousRadius=0,lastShadow=-Infinity
 sun.shadow.autoUpdate=false
 return {
  sun,
  update(solar,actor,agl,quality=0){
   dir.fromArray(solar.direction)
   sun.color.copy(warm).lerp(white,THREE.MathUtils.smoothstep(dir.y,.03,.58))
   sun.intensity=3.35*solar.direct
   bounce.color.copy(cold).lerp(blue,solar.day)
   bounce.groundColor.copy(groundNight).lerp(groundDay,solar.day)
   bounce.intensity=.15+.47*solar.day+.13*solar.twilight
   moon.intensity=.20*(1-solar.day)*(1-solar.twilight)
   moon.position.copy(dir).multiplyScalar(-6000)
   scene.environmentIntensity=.085+.43*solar.day+.07*solar.twilight
   if(scene.fog){
    scene.fog.color.copy(nightFog).lerp(dayFog,solar.day).lerp(dawnFog,solar.twilight*.46)
    scene.fog.density=.000027+.000009*solar.twilight
   }
   sun.castShadow=solar.direct>.06&&quality!==1
   if(!sun.castShadow){
    sun.position.copy(dir).multiplyScalar(6000)
    sun.target.position.set(0,0,0)
    return
   }
   const height=Math.max(0,agl)
   const radius=height>1500?95:Math.min(1050,Math.max(460,Math.ceil(height/180)*180+300))
   forward.set(0,0,-1).applyQuaternion(actor.q)
   center.copy(actor.p)
   if(height<=1500){
    center.y-=height*.48
    center.addScaledVector(forward,Math.min(radius*.35,220))
   }
   // Stabilize the frustum against subpixel camera movement.
   const step=2*radius/sun.shadow.mapSize.x
   center.set(Math.round(center.x/step)*step,Math.round(center.y/step)*step,Math.round(center.z/step)*step)
   const now=performance.now()
   const refreshShadow=radius!==previousRadius||now-lastShadow>=(mobile?100:55)||height<50
   if(radius!==previousRadius){
    const c=sun.shadow.camera
    c.left=c.bottom=-radius;c.right=c.top=radius;c.updateProjectionMatrix()
    previousRadius=radius
   }
   sun.target.position.copy(center)
   sun.position.copy(center).addScaledVector(dir,4700)
   if(refreshShadow){sun.shadow.needsUpdate=true;lastShadow=now}
  },
  dispose(){sun.shadow.dispose();scene.remove(sun,sun.target,bounce,moon)}
 }
}
