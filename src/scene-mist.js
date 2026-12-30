import * as THREE from 'three'
// Decorative smoke drawn from existing game events. One bounded point batch,
// with perspective size and depth, avoids a collection of HUD stickers.
export function sceneMist(scene,limit=48){
 const geometry=new THREE.BufferGeometry(),positions=new Float32Array(limit*3),sizes=new Float32Array(limit),alphas=new Float32Array(limit)
 for(const [name,array,count] of [['position',positions,3],['effectSize',sizes,1],['effectAlpha',alphas,1]])geometry.setAttribute(name,new THREE.BufferAttribute(array,count).setUsage(THREE.DynamicDrawUsage))
 geometry.setDrawRange(0,0)
 const material=new THREE.ShaderMaterial({transparent:true,depthTest:true,depthWrite:false,uniforms:{screenHeight:{value:720}},
 vertexShader:`
 #include <common>
 #include <logdepthbuf_pars_vertex>
 attribute float effectSize;attribute float effectAlpha;uniform float screenHeight;varying float alpha;
 void main(){vec4 view=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*view;alpha=effectAlpha;gl_PointSize=clamp(effectSize*screenHeight*projectionMatrix[1][1]*.5/max(1.,-view.z),1.,96.);
 #include <logdepthbuf_vertex>
 }`,
 fragmentShader:`
 #include <common>
 #include <logdepthbuf_pars_fragment>
 varying float alpha;void main(){
 #include <logdepthbuf_fragment>
 vec2 p=gl_PointCoord*2.-1.;float a=max(0.,1.-dot(p,p));gl_FragColor=vec4(.79,.82,.85,alpha*a*a);}`})
 const points=new THREE.Points(geometry,material);points.name='Cosmetic atmospheric effects';points.frustumCulled=false;points.visible=false;scene.add(points)
 return (effects=[],enabled=false,height=720)=>{
  points.visible=enabled;if(!enabled)return
  material.uniforms.screenHeight.value=height
  let n=0
  for(let i=effects.length-1;i>=0&&n<limit;i--){const e=effects[i];if(e.kind!=='smoke'&&e.kind!=='trail')continue
   if(!e.p||!(e.max>0)||!(e.life>0))continue
   const life=THREE.MathUtils.clamp(e.life/e.max,0,1),age=1-life;e.p.toArray(positions,n*3)
   sizes[n]=Math.max(.2,(3+e.size*age)*2);alphas[n]=Math.min(.36,life*.36);n++
  }
  geometry.setDrawRange(0,n);for(const attr of Object.values(geometry.attributes))attr.needsUpdate=true
 }
}
