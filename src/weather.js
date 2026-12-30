import {cloudbank,sat,clamp} from './sim.js'
import {getCloudBake,NX,NY,NZ,VARIANTS,cloudVS,cloudFS,projectCloud,cloudShape,sampleFootprint} from './cloud-volume.js'
export {NX,NY,NZ,VARIANTS} from './cloud-volume.js'

export function makeWeather(){
 const {pixels,maps}=getCloudBake(),SX=.754/.592,SZ=-.283/.592
 // Rasterize the matching solar footprints in a world-space texture.
 const size=768,shade=new Uint8Array(size*size)
 for(let i=0;i<cloudbank.length;i++){
  const {pos:p,w}=cloudbank[i],map=maps[i%VARIANTS]
  const x0=size*(.5+(p.x-p.y*SX)/40000),z0=size*(.5+(p.z-p.y*SZ)/40000),k=size*w/(40000*NX)
  for(let z=Math.max(0,Math.floor(z0-55*k));z<Math.min(size,z0+55*k);z++)
  for(let x=Math.max(0,Math.floor(x0-55*k));x<Math.min(size,x0+55*k);x++){
   const dark=sampleFootprint(map,(x-x0)/k,(z-z0)/k,cloudShape(i))
   const idx=x+size*z
   shade[idx]+=Math.round((255-shade[idx])*dark)
  }
 }
 return {pixels,shade,size}
}

export function skyPass(gl,compile,weather){
 const prog=compile('#version 300 es\n'+cloudVS,'#version 300 es\n'+cloudFS)
 const U={}
 for(let k of ['lens','rect','toWorld','cloud','style','volume','depthCodec','solarEnabled','solarDirection','solarDay','solarTwilight','solarDirect'])U[k]=gl.getUniformLocation(prog,k)
 const T=gl.TEXTURE_3D
 gl.activeTexture(gl.TEXTURE6);gl.bindTexture(T,gl.createTexture())
 for(let x of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T,gl.TEXTURE_WRAP_R])gl.texParameteri(T,x,gl.CLAMP_TO_EDGE)
 for(let x of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(T,x,gl.LINEAR)
 gl.texImage3D(T,0,gl.RG8,NX,NY,NZ*VARIANTS,0,gl.RG,gl.UNSIGNED_BYTE,weather.pixels)
 gl.activeTexture(gl.TEXTURE0)
 const basis=new Float32Array(9)
 return (camera,fx,fy,detail,solar=null)=>{
  const m=camera.elements,draw=[]
  basis.set([m[0],m[1],m[2],m[4],m[5],m[6],m[8],m[9],m[10]])
  gl.useProgram(prog)
  if(solar){gl.uniform1f(U.solarEnabled,1);gl.uniform3fv(U.solarDirection,solar.direction);gl.uniform1f(U.solarDay,solar.day);gl.uniform1f(U.solarTwilight,solar.twilight);gl.uniform1f(U.solarDirect,solar.direct)}
  gl.uniformMatrix3fv(U.toWorld,false,basis)
  gl.uniform2f(U.lens,fx,fy)
  gl.uniform1i(U.volume,6);gl.uniform3f(U.depthCodec,.8,1e6,0)
  for(let i=0;i<cloudbank.length;i++){
   const {pos,w}=cloudbank[i],cell=projectCloud(pos,w,m,fx,fy,18500,4600,cloudShape(i))
   if(cell)draw.push({...cell,i})
  }
  draw.sort((a,b)=>b.d-a.d)
  for(let {i,d,x,y,z,w,l,r,b,t} of draw){
   gl.uniform4f(U.rect,Math.max(-1,l),Math.max(-1,b),Math.min(1,r),Math.min(1,t))
   gl.uniform4f(U.cloud,x/w,y/w,z/w,w)
   gl.uniform4f(U.style,i%VARIANTS,sat((18500-d)/4600),detail*(d>6*w?22:36),cloudShape(i))
   gl.drawArrays(gl.TRIANGLE_STRIP,0,4)
  }
 }
}

// Decorative glass moisture pass, composited before cockpit meshes and instruments.
// This is screen-space artwork, not a weather or aircraft-physics simulator.
const rainVS=`#version 300 es
precision highp float;
out vec2 uv;
void main(){
 vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
 uv=p*.5+.5;
 gl_Position=vec4(p,0.,1.);
}`
const rainFS=`#version 300 es
precision highp float;
in vec2 uv;
uniform vec4 rain; // time, aspect, visible airflow, intensity
out vec4 result;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float drop(vec2 p,float scale,float seed){
 float drift=mix(.17,1.3,rain.z);
 p.x+=(p.y-.5)*mix(.05,.28,rain.z);
 p*=vec2(scale,scale*.40);
 p.y+=rain.x*drift;
 vec2 id=floor(p),f=fract(p);
 float r=h(id+seed),x=.20+.60*h(id+seed+2.17);
 if(r>.54)return 0.;
 float d=abs(f.x-x+.014*sin(f.y*16.+r*6.28));
 float width=mix(.052,.029,rain.z)*(.65+r);
 float y=f.y-.14-.58*h(id+13.2+seed);
 float length=mix(.25,.86,rain.z)*(.68+r);
 float tail=smoothstep(-length,-.01,y)*(1.-smoothstep(.015,.08,y));
 float core=exp(-pow(d/max(width,.005),2.));
 float head=exp(-pow(d/(width*1.9),2.)-pow(y/.055,2.));
 return clamp((core*tail*.62+head*.73),0.,1.);
}
void main(){
 vec2 p=vec2((uv.x-.5)*rain.y+.5,uv.y);
 float a=drop(p,21.,1.)*.68+drop(p+vec2(.071,.23),37.,7.)*.46;
 float shadow=drop(p-vec2(.0024,0.),21.,1.)*.38+drop(p+vec2(.0686,.23),37.,7.)*.23;
 float inAir=1.-.34*rain.z;
 // Highlights and faint trails, no opaque white dots and no cabin-side overlay.
 float opacity=clamp((a+shadow)*rain.w*inAir,0.,.47);
 if(opacity<.006)discard;
 result=vec4(mix(vec3(.16,.24,.31),vec3(.88,.95,.99),a/max(.001,a+shadow)),opacity);
}`
export function canopyRainPass(gl,compile){
 const prog=compile(rainVS,rainFS),u=gl.getUniformLocation(prog,'rain');
 return (time,w,h,speed,intensity)=>{
  gl.useProgram(prog);
  gl.uniform4f(u,time,w/Math.max(1,h),sat((speed-25)/260),sat(intensity));
  gl.drawArrays(gl.TRIANGLES,0,3);
 };
}

// Software fallback uses a bounded streak raster directly into the scene pixel
// buffer before solid panels, so rain never paints over dials and buttons.
export function paintCanopyRain(data,w,h,time,speed,intensity=1){
 const drift=sat((speed-25)/260),rand=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
 if(intensity<=0||!data||w<2||h<2)return;
 const blendPixel=(x,y,k,shade)=>{
  if(x<0||x>=w||y<0||y>=h)return;
  const i=4*(x+y*w);
  for(let c=0;c<3;c++)data[i+c]=Math.round(data[i+c]*(1-k)+shade[c]*k);
 };
 const count=Math.round(Math.min(180,88*w/h)),dark=[38,56,73],bright=[219,239,249];
 for(let i=0;i<count;i++){
  const phase=(time*(.13+.48*drift)*(.75+.5*rand(i+700))+rand(i+300))%1;
  const y=Math.round((1-phase)*h);
  const x=Math.round((rand(i+9)+(.19+.08*rand(i+200))*phase)%1*w);
  const len=Math.max(3,Math.round(h*(.017+.042*drift)*(.45+rand(i+1))));
  const fade=Math.min(1,phase*8,(1-phase)*8)*intensity*(1-.31*drift)*(.13+.17*rand(i+51));
  for(let k=0;k<len;k++){
   const t=k/len,yy=y+k,xx=x-Math.round(k*(.14+.12*drift));
   const opacity=fade*(1-t);
   blendPixel(xx-1,yy,opacity*.52,dark);
   blendPixel(xx,yy,opacity,bright);
   if(k<2)blendPixel(xx+1,yy,opacity*.48,bright);
  }
 }
}
