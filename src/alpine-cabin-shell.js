// Presentation-only lower cockpit continuation. The original panel atlas and
// its UV coordinates remain unchanged; the opaque shell joins its lower edge.
import * as THREE from 'three'

export function alpinePanelPoint(u,v){
  const x=(u-.5)*1.84,y=(.483-v)*1.075,d=.70
  return new THREE.Vector3(x*d,y*d,-d)
}
// Responsive photographic cabin framing only. The camera, flight dynamics,
 // field of view and exterior display remain unchanged. Position the lower
 // edge of the photo just below the screen at neutral portrait framing.
export function portraitCabinLowering(aspect,verticalFov){
  if(!Number.isFinite(aspect)||!Number.isFinite(verticalFov)||aspect>=.95)return 0
  const weight=1-THREE.MathUtils.smoothstep(aspect,.58,.95)
  const halfTan=Math.tan(THREE.MathUtils.degToRad(THREE.MathUtils.clamp(verticalFov,35,135))*.5)
  const seam=alpinePanelPoint(.5,1)
  const desired=-seam.z*1.04*halfTan+seam.y
  return THREE.MathUtils.clamp(desired,0,.48)*weight
}
export function lowerCabinPoint(u,t,profile=null){
  const oldU=profile?(u-profile.offsetX)/profile.scaleX:u
  const seamV=profile?(1-profile.offsetY)/profile.scaleY-.003:.997
  const p=alpinePanelPoint(oldU,seamV)
  // Keep the sill parallel to the aircraft and entirely below the eye.
  // A constant panel depth keeps the wide corners from folding back inward.
  return new THREE.Vector3(p.x,p.y-.085*Math.sin(t*Math.PI),p.z+1.68*t)
}
export function makeLowerCabinGeometry(profile=null){
  const positions=[],uvs=[],side=[],indices=[]
  const addGrid=(nu,nv,point,wall)=>{
    const start=positions.length/3
    for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
      const u=i/nu,v=j/nv,p=point(u,v)
      positions.push(p.x,p.y,p.z);uvs.push(u,v);side.push(wall)
    }
    for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){
      const a=start+j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1
      indices.push(a,c,b,b,c,d)
    }
  }
  addGrid(40,16,(u,t)=>lowerCabinPoint(u,t,profile),0)
  // Short side returns prevent seeing the exterior below the side consoles
  // when leaning or looking sideways. No extra geometry above the original sill.
  for(const sign of [-1,1]){
    const edge=sign<0?0:1
    addGrid(8,16,(u,t)=>{
      const p=lowerCabinPoint(edge,t,profile)
      p.x-=sign*u*.028
      const lip=profile?-.28:-.13
      p.y=THREE.MathUtils.lerp(p.y,THREE.MathUtils.lerp(lip,-.17,THREE.MathUtils.smoothstep(t,0,.20)),u)
      return p
    },sign)
  }
  // Bow the rear bulkhead inward at the seat, overlapping both rails.
  addGrid(40,16,(u,v)=>{
    const p=lowerCabinPoint(1-u,1,profile)
    p.y=-.62+v*.935
    p.z=.87-.17*Math.exp(-24*(u-.5)**2)
    return p
  },2)
  const geometry=new THREE.BufferGeometry()
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3))
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2))
  geometry.setAttribute('cabinSide',new THREE.Float32BufferAttribute(side,1))
  geometry.setIndex(indices);geometry.computeBoundingSphere()
  return geometry
}
export const CABIN_SHELL_VERTEX=`
attribute float cabinSide;
varying vec2 shellUV;
varying float shellSide;
void main(){
  shellUV=uv;shellSide=cabinSide;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`
export const CABIN_SHELL_FRAGMENT=`
uniform sampler2D panelMap;
uniform sampler2D pilotMap,rearMap,sidestickMap;
uniform float hasRear,hasStick,sideStick;
uniform sampler2D consoleMap;
uniform float hasPilot,hasConsole,cabinLight;
varying vec2 shellUV;
varying float shellSide;
float cabinHash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float cabinGrain(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(cabinHash(i),cabinHash(i+vec2(1.,0.)),f.x),
  mix(cabinHash(i+vec2(0.,1.)),cabinHash(i+1.),f.x),f.y);
}
void main(){
 float u=shellUV.x,t=shellUV.y;
 float side=abs(shellSide);
 float edgeU=mix(u,step(0.,shellSide),side);
 vec3 atlas=texture2D(panelMap,vec2(edgeU,.003)).rgb;
 // Neutral dark painted metal, with subdued panel joints and edge wear.
 float grain=cabinGrain(vec2(u*124.,t*108.));
 float broad=cabinGrain(vec2(u*7.,t*9.));
 float ribs=smoothstep(.375,.455,abs(u-.5));
 float centre=(1.-smoothstep(.08,.18,abs(u-.5)));
 float seam=(1.-smoothstep(.003,.014,abs(fract(u*4.)-.5)));
 float crossSeam=(1.-smoothstep(.005,.018,abs(t-.42)));
 vec3 floorCol=mix(vec3(.013,.017,.022),vec3(.036,.043,.050),ribs);
 floorCol=mix(floorCol,vec3(.022,.028,.035),centre*.38);
 floorCol*=.83+.28*broad+.12*grain-.20*max(seam,crossSeam);
 vec3 wall=mix(vec3(.016,.020,.026),vec3(.042,.049,.056),smoothstep(.25,1.,u));
 wall*=.90+.15*broad+.08*grain;
 // The knees start just under the trim. Continue behind the seat in shadow.
 vec2 lap=vec2(u,1.-min(1.,t*1.48));
 vec3 cloth=sideStick*hasStick>.5?texture2D(sidestickMap,lap).rgb:texture2D(pilotMap,lap).rgb;
 floorCol=mix(floorCol,cloth,hasPilot*(1.-smoothstep(.58,.68,t)));
 vec2 rail=vec2(shellSide<0.?1.-t:t,u);
 wall=mix(wall,texture2D(consoleMap,rail).rgb,hasConsole);
 vec3 shell=mix(floorCol,wall,side);
 // Exact source color at the seam, quick blend to a recess below it.
 vec3 color=mix(atlas,shell,smoothstep(.002,.023,t));
 if(shellSide>1.5){
   vec4 back=texture2D(rearMap,shellUV);
   if(t>.48&&(hasRear<.5||back.a<.55))discard;
   color=mix(floorCol,back.rgb,hasRear);
 }
 gl_FragColor=vec4(max(color,vec3(0.))*cabinLight,1.);
 #include <colorspace_fragment>
}`
export function makeLowerCabinShell(){
  const geometry=makeLowerCabinGeometry()
  const material=new THREE.ShaderMaterial({
    uniforms:{cabinLight:{value:1},rearMap:{value:null},sidestickMap:{value:null},sideStick:{value:0},hasRear:{value:0},hasStick:{value:0},panelMap:{value:null},pilotMap:{value:null},consoleMap:{value:null},hasPilot:{value:0},hasConsole:{value:0}},
    vertexShader:CABIN_SHELL_VERTEX,fragmentShader:CABIN_SHELL_FRAGMENT,
    side:THREE.DoubleSide,transparent:true,blending:THREE.NoBlending,
    depthTest:false,depthWrite:false,toneMapped:false,fog:false,
  })
  const mesh=new THREE.Mesh(geometry,material)
  mesh.name='alpine-opaque-lower-cabin'
  mesh.frustumCulled=false
  mesh.renderOrder=9999 // after atmospheric effects, before the original panel
  return mesh
}
