// Presentation-only lower cockpit continuation. The original panel atlas and
// its UV coordinates remain unchanged; the opaque shell joins its lower edge.
import * as THREE from 'three'

export function alpinePanelPoint(u,v){
  const x=(u-.5)*1.84,y=(.483-v)*1.075,d=.64-.24*x*x+(v>.53?.06:0)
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
  const s=t*t*(3-2*t)
  // The cockpit floor runs rearward under the pilot, rather than stretching
  // the photographic dashboard. Width increases into the lower side consoles.
  return new THREE.Vector3(THREE.MathUtils.lerp(p.x,(u-.5)*1.74,s),
    THREE.MathUtils.lerp(p.y,-.62,t),
    THREE.MathUtils.lerp(p.z,.90,t))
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
      const ramp=THREE.MathUtils.smoothstep(t,0,.16)
      p.x+=sign*u*(.20+.10*ramp)
      p.y+=u*(.035+.385*ramp)
      return p
    },sign)
  }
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
 vec3 shell=mix(floorCol,wall,side);
 // Exact source color at the seam, quick blend to a recess below it.
 vec3 color=mix(atlas,shell,smoothstep(.002,.023,t));
 gl_FragColor=vec4(max(color,vec3(0.)),1.);
 #include <colorspace_fragment>
}`
export function makeLowerCabinShell(){
  const geometry=makeLowerCabinGeometry()
  const material=new THREE.ShaderMaterial({
    uniforms:{panelMap:{value:null}},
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
