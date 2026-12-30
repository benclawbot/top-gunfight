import * as T from 'three'
export function canopy({panelMap,consoleMap}){
 const mesh=new T.Mesh(new T.SphereGeometry(1.6,48,32),new T.ShaderMaterial({
  uniforms:{panelMap,consoleMap,lightDirection:{value:new T.Vector3(.754,.592,-.283)},daylight:{value:1}},side:T.BackSide,transparent:true,depthTest:false,depthWrite:false,
  vertexShader:`
   varying vec3 cabin,world;
   void main(){
    cabin=position;
    vec4 p=modelMatrix*vec4(position,1.);
    world=p.xyz-cameraPosition;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
  fragmentShader:`
   varying vec3 cabin,world;
   uniform sampler2D panelMap,consoleMap;
   uniform vec3 lightDirection;uniform float daylight;
   void main(){
    vec3 d=normalize(cabin);
    float sun=pow(max(0.,dot(normalize(world),normalize(lightDirection))),9.)*daylight;
    vec2 uv=vec2(.5+d.x*.62,.13+.48*d.y+.15*d.x*d.x);
    vec3 ghost=mix(texture2D(consoleMap,vec2(.5+d.z*.45,.7-d.y)).rgb,
      texture2D(panelMap,uv).rgb,smoothstep(.15,.7,-d.z));
    float line=abs(fract(158.*d.y+29.*d.x*d.x+17.*d.z)-.5);
    float scratch=(1.-smoothstep(.0,.095,line))*smoothstep(.87,1.,sin(175.*d.x+28.*d.z))
      *(1.-smoothstep(.05,.45,fwidth(line)));
    float fade=smoothstep(-.22,.15,d.y)*(1.-smoothstep(.38,.86,d.y));
    gl_FragColor=vec4(vec3(.08,.15,.21)*daylight+ghost*1.9*daylight+sun*.49+scratch*.35*daylight,
       fade*(.046+.065*abs(d.x)+.12*sun));
    #include <colorspace_fragment>
   }`
 }))
 mesh.renderOrder=9998;mesh.frustumCulled=false
 return mesh
}
