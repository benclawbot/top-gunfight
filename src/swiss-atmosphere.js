// Renderer adapter only. Coordinates, camera matrices, time and quality in; no aircraft or gameplay state.
import * as THREE from 'three'
import {solarTime,solarUniforms,updateSolarUniforms} from './lighting-cycle.js'
import {makeLemanWater, LEMAN_WATER_GLSL} from './leman-water.js'
import {SKY_COMMON, GROUND_SHADOW_GLSL, SKY_SUN, getCloudBake, cloudVS, cloudFS, projectCloud, makeSwissWeatherField, makeSwissShadowPage, SwissCloudGrid, NX,NY,NZ,VARIANTS} from './cloud-volume.js'

export function createSwissAtmosphere(scene,renderer,skyUrl='sky.png'){
  // Both maps sample exactly the same cirrus bytes in display space. Raw visual
  // shader already emits display-space sRGB, so do not apply Three's ACES/sRGB a second time.
  const panorama=new THREE.TextureLoader().load(skyUrl)
  panorama.flipY=false;panorama.colorSpace=THREE.NoColorSpace;panorama.generateMipmaps=false
  panorama.minFilter=THREE.LinearFilter
  const solar=solarUniforms()
  const skyMaterial=new THREE.ShaderMaterial({
    side:THREE.BackSide,depthWrite:false,depthTest:false,fog:false,toneMapped:false,
    uniforms:{...solar,skyMap:{value:panorama},eyeHeight:{value:0}},
    vertexShader:`varying vec3 skyRay;void main(){skyRay=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 skyRay;uniform sampler2D skyMap;uniform float eyeHeight;
      ${SKY_COMMON}
      void main(){gl_FragColor=vec4(visualSky(normalize(skyRay),skyMap,eyeHeight),1.);}`,
  })
  const sky=new THREE.Mesh(new THREE.SphereGeometry(120000,32,20),skyMaterial)
  sky.name='daylight-atmosphere';sky.frustumCulled=false;sky.renderOrder=-1000;scene.add(sky)
  const texture=new THREE.Data3DTexture(getCloudBake().pixels,NX,NY,NZ*VARIANTS)
  texture.format=THREE.RGFormat;texture.type=THREE.UnsignedByteType;
  texture.wrapS=texture.wrapT=texture.wrapR=THREE.ClampToEdgeWrapping
  texture.minFilter=texture.magFilter=THREE.LinearFilter;texture.unpackAlignment=1
  texture.generateMipmaps=false;texture.needsUpdate=true;
  const geo=new THREE.BufferGeometry()
  geo.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3))
  geo.setIndex([0,1,2,2,1,3])
  const basis=new THREE.Matrix3(),lens=new THREE.Vector2(),codec=new THREE.Vector3()
  const slots=[],draw=[],weather=makeSwissWeatherField(),shadowPage=makeSwissShadowPage()
  let shadowRevision=0,shadeTex=null
  const origin={value:new THREE.Vector3()},shadowMap={value:null},wrapped=new WeakSet()
  const lake=makeLemanWater()
  lake.uniforms.lemanSky={value:panorama}
  function shadeModel(root,terrain=true){
    root?.traverse?.(obj=>{
      if(obj.isMesh)obj.receiveShadow=true
      if(terrain&&obj.isMesh)obj.castShadow=true
      const mats=Array.isArray(obj.material)?obj.material:[obj.material]
      for(const m of mats){
        if(!m||wrapped.has(m)||m.isShaderMaterial||m.isRawShaderMaterial)continue
        wrapped.add(m)
        const prev=m.onBeforeCompile,priorKey=m.customProgramCacheKey,baseKey=priorKey.call(m)
        m.onBeforeCompile=function(shader,renderer){
          prev.call(this,shader,renderer)
          if(!shader.vertexShader.includes('#include <project_vertex>')||!shader.fragmentShader.includes('#include <opaque_fragment>'))return
          shader.uniforms.weatherShadowMap=shadowMap;shader.uniforms.weatherPage=origin;
          Object.assign(shader.uniforms,solar);
          if(terrain)Object.assign(shader.uniforms,lake.uniforms);
          shader.vertexShader='varying vec3 cloudGroundWS;\n'+shader.vertexShader.replace('#include <project_vertex>',
            '#include <project_vertex>\n cloudGroundWS=cameraPosition+mvPosition.xyz*mat3(viewMatrix);')
          shader.fragmentShader='varying vec3 cloudGroundWS;\n'+SKY_COMMON+'\n'+GROUND_SHADOW_GLSL+(terrain?LEMAN_WATER_GLSL:'')+'\n'+shader.fragmentShader.replace('#include <opaque_fragment>',
            (terrain?'outgoingLight=lemanWaterColor(outgoingLight,cloudGroundWS,cameraPosition);\n':'')+'outgoingLight*=weatherGroundShade(cloudGroundWS);\n#include <opaque_fragment>')
          if(terrain)shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
            float photoLuma=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(photoLuma),.10)*.90;
            roughnessFactor=max(roughnessFactor,.92);`)
          else shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
            #ifdef SWISS_FACADE
              totalEmissiveRadiance+=vec3(.95,.51,.19)*facadeGlass*step(.83,pane)*(.42+.14*seed)*(1.-skyDay());
            #endif`)
        }
        // Keep overlay material's own shader key, never alias with unmodified material.
        m.customProgramCacheKey=()=>baseKey+'|solar51'+(terrain?'terrain':'structure');m.needsUpdate=true
      }
    })
  }
  function addSlot(){
    const material=new THREE.RawShaderMaterial({
      glslVersion:THREE.GLSL3,vertexShader:cloudVS,fragmentShader:cloudFS,uniforms:{
        ...solar,rect:{value:new THREE.Vector4()},toWorld:{value:basis},lens:{value:lens},
        cloud:{value:new THREE.Vector4()},style:{value:new THREE.Vector4()},volume:{value:texture},depthCodec:{value:codec},
      },transparent:true,depthWrite:false,depthTest:true,toneMapped:false,blending:THREE.NormalBlending,
    })
    const mesh=new THREE.Mesh(geo,material);mesh.name='bounded-cloud-volume';mesh.frustumCulled=false;mesh.matrixAutoUpdate=false
    scene.add(mesh);slots.push(mesh);return mesh
  }
  return {
    shadeModel,
    sunDirection:new THREE.Vector3(...SKY_SUN).normalize(),
    update(camera,time=0,quality=1){
      const sunlight=solarTime(time)
      updateSolarUniforms(solar,sunlight)
      const m=camera.matrixWorld.elements,p=camera.projectionMatrix.elements;let count=0;draw.length=0
      lake.uniforms.lemanTime.value=time
      const page=shadowPage(camera.position,time,sunlight.direction)
      if(!shadeTex){shadeTex=new THREE.DataTexture(page.data,page.size,page.size,THREE.RedFormat);
        shadeTex.minFilter=shadeTex.magFilter=THREE.LinearFilter;shadeTex.generateMipmaps=false;shadowMap.value=shadeTex}
      if(shadowRevision!==page.revision){shadeTex.needsUpdate=true;shadowRevision=page.revision}
      origin.value.set(page.x,page.z,page.span)
      sky.position.copy(camera.position);skyMaterial.uniforms.eyeHeight.value=camera.position.y
      lens.set(p[0],p[5]);basis.setFromMatrix4(camera.matrixWorld);
      codec.set(camera.near,camera.far,renderer.capabilities.logarithmicDepthBuffer?2:1)
      for(const bank of weather(camera.position,time)){
        const c=projectCloud(bank.pos,bank.w,m,p[0],p[5],SwissCloudGrid.far,SwissCloudGrid.fade,bank.shape)
        if(c){c.kind=bank.kind;c.shape=bank.shape;draw.push(c)}
      }
      draw.sort((a,b)=>b.d-a.d)
      for(const c of draw){
        const mesh=slots[count]||addSlot(),u=mesh.material.uniforms;
        mesh.visible=true;mesh.renderOrder=10+count++;u.rect.value.set(c.l,c.b,c.r,c.t)
        u.cloud.value.set(c.x/c.w,c.y/c.w,c.z/c.w,c.w)
        u.style.value.set(c.kind,c.opacity,Math.min(1.15,Math.max(.55,quality))*(c.d>6*c.w?22:36),c.shape)
      }
      for(let i=count;i<slots.length;i++)slots[i].visible=false
    },
    dispose(){scene.remove(sky);sky.geometry.dispose();skyMaterial.dispose();panorama.dispose();shadeTex?.dispose();lake.texture.dispose();lake.waves.dispose();geo.dispose();texture.dispose();
      for(const mesh of slots){scene.remove(mesh);mesh.material.dispose()}slots.length=0}
  }
}
