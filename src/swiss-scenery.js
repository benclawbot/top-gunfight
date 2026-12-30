import * as THREE from 'three'
import {SCANNED_GLSL} from './scanned-scenery.js'
import {BUILDING_PALETTE_GLSL} from './building-material-palette.js'
import {getFoliagePattern,isBarkMaterial,FOLIAGE_VARYING,FOLIAGE_GLSL} from './foliage-material.js'

// Blend distant 3D detail into the orthophoto before the finite scenery
// frustum clips it. Near scenery keeps the full original visual density.
export const sceneryRanges=Object.freeze({building:[5700,7800],vegetation:[1900,2750]})
export function sceneryFade(distance,forest){
 const [start,end]=forest?sceneryRanges.vegetation:sceneryRanges.building
 return 1-THREE.MathUtils.smoothstep(distance,start,end)
}
export function sceneryDistanceGLSL(forest){
 const [start,end]=forest?sceneryRanges.vegetation:sceneryRanges.building
 return `
  float sceneryDistance=length(worldPoint-cameraPosition);
  float sceneryVisibility=1.-smoothstep(${start}.,${end}.,sceneryDistance);
  if(sceneryVisibility<1.){
   vec2 px=floor(gl_FragCoord.xy);
   float threshold=randCell(px+vec2(7.,31.));
   if(threshold>=sceneryVisibility)discard;
  }
 `
}

// Swiss Buildings 3D supplies footprints, walls and roof planes. Use the actual
// face normal and world-space metres to keep window rows stable through turns.
const common=`
 varying vec3 worldPoint;
 float randCell(vec2 p){
  vec3 h=fract(p.xyx*vec3(.1031,.103,.0973));
  h+=dot(h,h.yzx+33.33);
  return fract((h.x+h.y)*h.z);
 }
 float weather(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(randCell(i),randCell(i+vec2(1,0)),f.x),
             mix(randCell(i+vec2(0,1)),randCell(i+1.),f.x),f.y);
 }
 float band(float x,float width,float aa){
  return 1.-smoothstep(width-aa,width+aa,abs(x));
 }
`
const buildings=(scanned,palette)=>`
 vec3 dpdx=dFdx(worldPoint),dpdy=dFdy(worldPoint);
 vec3 face=normalize(cross(dpdx,dpdy));

 float footprint=max(length(dpdx),length(dpdy));

 float roof=smoothstep(.38,.66,face.y);
 float y=worldPoint.y+dot(worldPoint.xz,worldPoint.xz)/12736000.;
 vec2 ground=worldPoint.xz;
 vec2 along=abs(face.x)>abs(face.z)?vec2(0.,1.):vec2(1.,0.);
 vec2 uv=vec2(dot(ground,along),y);
 float seed=weather(ground*.026);
 float age=weather(uv*vec2(.45,.23));
 float closeUp=1.-smoothstep(.12,1.1,footprint);
 float detail=1.-smoothstep(.65,3.25,footprint);
 vec3 stucco=mix(vec3(.25,.235,.215),vec3(.58,.55,.49),seed);
 ${scanned?'stucco*=scanDetail(uv/2.3,2.,scanWeight(footprint,.18,1.15));':''}
 ${palette?'stucco=scanFacadePalette(stucco,uv,ground,footprint,roof);':''}
 float timber=smoothstep(.69,.89,seed);
 stucco=mix(stucco,vec3(.21,.155,.112),timber);
 stucco*=1.+closeUp*(.23*(age-.5)-timber*.16*band(fract(y*4.)-.5,.04,.035));
 vec2 repeatUV=uv/mix(vec2(3.15,2.85),vec2(4.6,3.65),seed);
 vec2 f=fract(repeatUV)-.5;
 float pane=randCell(floor(repeatUV));
 float aa=clamp(.24*footprint,.012,.24);
 float frame=band(f.x,.287,aa)*band(f.y,.325,aa);
 float window=band(f.x,.245,aa)*band(f.y,.261,aa);
 vec3 glass=mix(vec3(.028,.043,.054),vec3(.15,.18,.195),pane*pane);
 glass=mix(glass,stucco*.65,step(.77,pane)*smoothstep(.06,.09,f.y+pane-.84));
 glass*=.7+.3*smoothstep(-.27,.12,-f.y);
 vec3 wall=mix(stucco,vec3(.125,.11,.1),frame);
 wall=mix(wall,glass,window*(1.-band(f.x,.014,aa)));
 float shutters=band(abs(f.x)-.369,.071,aa)*band(f.y,.29,aa);
 wall=mix(wall,vec3(.034,.082,.071),shutters*closeUp*smoothstep(.38,.55,seed));
 wall*=1.-.3*band(f.y+.31,.025,aa);
 wall=mix(stucco*.75,wall,detail);
 vec3 shingles=mix(vec3(.095,.102,.108),vec3(.255,.128,.081),smoothstep(.32,.72,seed));
 if(face.y>.982)shingles=mix(vec3(.092,.115,.13),vec3(.31,.295,.265),.5+.5*sin(y*2.));
 shingles*=mix(vec3(.78,.81,.88),vec3(1.14,1.06,.94),weather(ground*.16));
 vec2 tile=ground*vec2(2.8,4.);
 float seams=band(fract(tile.y)-.5,.042,.038);
 shingles*=1.+(.18*(randCell(floor(tile))-.5)-.26*seams)*(1.-smoothstep(.12,.65,footprint));
 ${scanned?'shingles*=scanDetail(ground/2.,3.,scanWeight(footprint,.20,1.15));':''}
 ${palette?`
  vec3 slopeDirection=normalize(vec3(face.x,0.,face.z)+vec3(.000001,0.,.000001));
  vec2 roofAlong=vec2(-slopeDirection.z,slopeDirection.x);
  vec2 roofUv=vec2(dot(ground,roofAlong),dot(worldPoint,slopeDirection)*max(.25,face.y)-y*sqrt(max(0.,1.-face.y*face.y)));
  shingles=scanRoofPalette(shingles,roofUv,ground,footprint,face.y,roof);
 `:''}

 vec3 facade=mix(wall,shingles,roof);
 float facadeGlass=(1.-roof)*window*detail;
 diffuseColor.rgb=facade;
`
const trees=`
 vec2 cell=floor(worldPoint.xz/6.);
 float noise=weather(worldPoint.xz*.048);
 vec2 crown=worldPoint.xz+worldPoint.y*vec2(.41,.58);
 float fleck=weather(crown*1.45);
 float nearLeaf=1.-smoothstep(.23,1.6,length(fwidth(crown)));
 vec3 leaf=mix(vec3(.017,.039,.024),vec3(.072,.116,.045),noise);
 leaf*=.68+.61*weather(crown*.32)+nearLeaf*.46*(fleck-.5);
 vec3 n=normalize(cross(dFdx(worldPoint),dFdy(worldPoint)));
 float sun=max(dot(n,normalize(vec3(.754,.592,-.283))),0.);
 leaf+=vec3(.038,.049,.008)*max(n.y,0.)*noise;
 diffuseColor.rgb=leaf;
`

export function dressScenery(tiles,forest,scanned,{baselineFoliage=false}={}){
 const newFoliage=forest&&!baselineFoliage
 const buildingPalette=!forest?scanned?.buildingPalette:null
 const foliagePattern=newFoliage?getFoliagePattern():null
 tiles.registerPlugin({name:'SWISS_SURFACES',processTileModel(scene){
  const materials=new Map()
  scene.traverse(node=>{
   if(!node.isMesh)return
   function surface(source){
    if(materials.has(source))return materials.get(source)
    const m=forest?new THREE.MeshLambertMaterial({side:source.side,fog:true}):new THREE.MeshStandardMaterial({side:source.side,fog:true,roughness:.86,flatShading:true})
    m.customProgramCacheKey=()=>forest?(newFoliage?'trees-cc0-v33':'trees-distance-v28'):buildingPalette?'facades-cc0-variety-v34':scanned?'facades-scanned-candidate':'facades-distance-v28'
    m.onBeforeCompile=shader=>{
     shader.vertexShader='varying vec3 worldPoint;\n'+shader.vertexShader.replace(
      '#include <project_vertex>',`#include <project_vertex>
       worldPoint=cameraPosition+mvPosition.xyz*mat3(viewMatrix);${newFoliage?`
       vec3 foliageObjectNormal=normal;
       #ifdef USE_INSTANCING
        // Same inverse-transpose for orthogonal scaled instance matrices as
        // Three's defaultnormal_vertex, before object/view normal conversion.
        mat3 fim=mat3(instanceMatrix);
        foliageObjectNormal/=max(vec3(dot(fim[0],fim[0]),dot(fim[1],fim[1]),dot(fim[2],fim[2])),vec3(1.e-10));
        foliageObjectNormal=fim*foliageObjectNormal;
       #endif
       foliageNormal=(normalMatrix*foliageObjectNormal)*mat3(viewMatrix);
       `:''}`)
     if(newFoliage){
      shader.vertexShader=FOLIAGE_VARYING+shader.vertexShader
      shader.uniforms.foliagePattern={value:foliagePattern}
      shader.uniforms.foliageBark={value:isBarkMaterial(source)?1:0}
     }
     if(!forest&&scanned) Object.assign(shader.uniforms,scanned.uniforms)
     if(buildingPalette) Object.assign(shader.uniforms,buildingPalette.uniforms)
     shader.fragmentShader=(forest?'':'#define SWISS_FACADE\n')+common+(newFoliage?FOLIAGE_GLSL:'')+(!forest&&scanned?SCANNED_GLSL:'')+(buildingPalette?BUILDING_PALETTE_GLSL:'')+shader.fragmentShader.replace('#include <color_fragment>',forest?(newFoliage?'diffuseColor.rgb=foliageColor(worldPoint,foliageNormal);':trees):buildings(!!scanned,!!buildingPalette)).replace('#include <dithering_fragment>',sceneryDistanceGLSL(forest)+'\n#include <dithering_fragment>')
     if(!forest)shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor=mix(roughnessFactor,.28,facadeGlass);')
    }
    materials.set(source,m)
    return m
   }
   node.material=Array.isArray(node.material)?node.material.map(surface):surface(node.material)
   node.castShadow=node.receiveShadow=true
  })
 }})
}

