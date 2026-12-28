import {random,cloudbank,sat,clamp} from './sim.js'

// Three local volumes share a sun direction with the lighting in gpu.js.
// Bake density and direct-light transmittance once. The eye ray is integrated
// at render time. The world stays registered to the simulation's cloudbank.
export const NX=72,NY=36,NZ=72,VARIANTS=3
const SX=.754/.592,SZ=-.283/.592
const smooth=x=>x*x*(3-2*x)
export function makeWeather(){
 const rand=random(719),field=Float32Array.from({length:32768},()=>rand()-.5)
 function noise(x,y,z){
  const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z)
  const u=smooth(x-i),v=smooth(y-j),w=smooth(z-k)
  const a=i&31,b=(i+1)&31,c=(j&31)*32,d=((j+1)&31)*32,e=(k&31)*1024,f=((k+1)&31)*1024
  return ((field[a+c+e]*(1-u)+field[b+c+e]*u)*(1-v)+(field[a+d+e]*(1-u)+field[b+d+e]*u)*v)*(1-w)+
   ((field[a+c+f]*(1-u)+field[b+c+f]*u)*(1-v)+(field[a+d+f]*(1-u)+field[b+d+f]*u)*v)*w
 }
 const pixels=new Uint8Array(NX*NY*NZ*VARIANTS*2),maps=[]
 const stride=NX*NY
 for(let variant=0;variant<VARIANTS;variant++){
  const start=variant*stride*NZ,cores=[]
  // A low shelf, a taller center, and smaller billows on the perimeter.
  const profile=[{spread:1,depth:.86,top:.50,base:.17},{spread:.92,depth:1,top:.63,base:.15},{spread:1.15,depth:1.06,top:.43,base:.22}][variant]
  cores.push([.47,profile.top,.52,.136],[.53,.35,.45,.154])
  // Smaller secondary turrets make the silhouettes less like repeated puffs.
  for(let k=0;k<11;k++){
   let theta=k*2.39996+variant*.85,r=.19+.13*rand()
   cores.push([.5+Math.cos(theta)*r*profile.spread,.30+rand()*.21,.5+Math.sin(theta)*r*profile.depth,.045+.036*rand()])
  }
  for(let k=0;k<29;k++){
   let t=rand()*6.283,r=.09+.31*rand()
   let x=.5+r*Math.cos(t)*profile.spread,z=.5+r*Math.sin(t)*profile.depth
   let h=.25+rand()*(profile.top+.08-.81*r)
   cores.push([x,h,z,.045+rand()*(.156-.25*r)])
  }
  let density=new Float32Array(stride*NZ),projection=new Float32Array(112*112)
  for(let z=1;z<NZ-1;z++)for(let y=2;y<NY-1;y++)for(let x=1;x<NX-1;x++){
   let u=x/NX,v=y/NY,w=z/NZ,base=-1
   for(let j=0;j<cores.length;j++){
    const c=cores[j],a=u-c[0],b=(v-c[1])*.58,d=w-c[2]
    base=Math.max(base,c[3]-Math.sqrt(a*a+b*b+d*d))
   }
   if(base<-.1)continue
   let i=x+NX*y+stride*z,U=u*5+variant*7,V=v*2.7,W=w*5
   let warp=.42*noise(U*.86+7,V*.91,W*.86-4)
   let n=.155*noise(U+warp,V,W-warp)+.105*noise(2.23*U,2.38*V,2.23*W)+.073*noise(U*5,V*5,W*5)
   let erosion=.078*(Math.abs(noise(U*8.2,V*8.2,W*8.2))+.48*Math.abs(noise(U*14,V*14,W*14)))
   let body=Math.min(base+n-erosion,(v-profile.base)*.48+n*.36,(.88-v)*.51+n*.52)
   let val=sat((body+.022)*13)*sat(Math.min(u,1-u,w,1-w,v,1-v)*7.5)**1.5
   density[i]=val
   pixels[(start+i)*2]=Math.round(255*val)
   const xx=Math.round(x+20-(y-18)*SX),zz=Math.round(z+20-(y-18)*SZ)
   if(xx>=0&&xx<112&&zz>=0&&zz<112)projection[xx+zz*112]+=val*.16
  }
  for(let z=0;z<NZ;z++)for(let y=0;y<NY;y++)for(let x=0;x<NX;x++){
   let optical=0
   for(let j=1;y+j<NY;j+=1+(j>>3)){
    let a=Math.round(x+j*SX),b=Math.round(z+j*SZ)
    if(a>=NX||b<0)break
    optical+=density[a+NX*(y+j)+stride*b]*(1+(j>>3))
   }
   pixels[2*(start+x+y*NX+z*stride)+1]=Math.round(255*Math.exp(-.331*optical))
  }
  maps.push(projection)
 }
 // Rasterize the matching solar footprints in a world-space texture.
 const size=768,shade=new Uint8Array(size*size)
 for(let i=0;i<cloudbank.length;i++){
  const {pos:p,w}=cloudbank[i],map=maps[i%VARIANTS]
  const x0=size*(.5+(p.x-p.y*SX)/40000),z0=size*(.5+(p.z-p.y*SZ)/40000),k=size*w/(40000*NX)
  for(let z=Math.max(0,Math.floor(z0-55*k));z<Math.min(size,z0+55*k);z++)
  for(let x=Math.max(0,Math.floor(x0-55*k));x<Math.min(size,x0+55*k);x++){
   const j=clamp(Math.round((x-x0)/k)+56,1,110)+112*clamp(Math.round((z-z0)/k)+56,1,110)
   const dark=1-Math.exp(-.2*(map[j]+map[j+1]+map[j-1]+map[j-112]+map[j+112]))
   const idx=x+size*z
   shade[idx]+=Math.round((255-shade[idx])*dark)
  }
 }
 return {pixels,shade,size}
}

// A conservative screen rectangle bounds the rays for each cloud. This
// avoids marching empty sky, particularly expensive on mobile GPUs.
const cloudVS=`#version 300 es
precision highp float;
uniform vec4 rect;
uniform mat3 toWorld;
uniform vec2 lens;
out vec3 direction;
void main(){
 vec2 uv=vec2(gl_VertexID%2,gl_VertexID/2);
 vec2 p=mix(rect.xy,rect.zw,uv);
 direction=toWorld*vec3(p/lens,-1.);
 gl_Position=vec4(p,0.,1.);
}`
const cloudFS=`#version 300 es
precision highp float;
precision highp sampler3D;
in vec3 direction;
uniform sampler3D volume;
uniform vec4 cloud;
uniform vec3 style;
out vec4 result;
void main(){
 vec3 n=normalize(direction);
 vec3 h=vec3(.5,.25,.5),inv=1./(n+vec3(1e-7));
 vec3 a=(cloud.xyz-h)*inv,b=(cloud.xyz+h)*inv;
 vec3 lo=min(a,b),hi=max(a,b);
 float t=max(max(lo.x,lo.y),max(lo.z,0.)),end=min(hi.x,min(hi.y,hi.z));
 if(end<=t)discard;
 float mu=clamp(dot(n,vec3(.754,.592,-.283)),-1.,1.);
 float forwardScatter=pow(max(0.,mu),8.);
 float backScatter=pow(max(0.,-mu),3.);
 // Low amplitude static interleaving avoids a noisy screen-door appearance.
 float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 float steps=clamp(ceil((end-t)*style.z),5.,32.);
 float dt=(end-t)/steps;
 float rate=dt*16.5,transmit=1.,depth=0.,sun=0.,ambient=0.,powder=0.;
 vec3 p=n*(t+dt*(.4+.20*jitter))-cloud.xyz;
 for(int k=0;k<32;k++){
  if(float(k)>=steps||transmit<.018)break;
  vec3 tc=vec3(p.x+.5,p.y*2.+.5,(p.z+.5+style.x)/3.);
  vec2 sampleRG=textureLod(volume,tc,0.).rg;
  float weight=transmit*(1.-exp2(-rate*sampleRG.r));
  depth+=weight*(t+dt*(float(k)+.5));
  sun+=weight*sampleRG.g;
  ambient+=weight*clamp(p.y*2.+.5,0.,1.);
  powder+=weight*(1.-exp(-2.8*sampleRG.r));
  transmit-=weight;
  p+=dt*n;
 }
 float alpha=1.-transmit;
 if(alpha<.005)discard;
 float z=max(1.,depth*cloud.w/(alpha*length(direction)));
 gl_FragDepth=.9999995-.8/z;
 // Warm direct sunlight and a cooler sky-filled underside. The powder term
 // approximates multiple scattering, avoiding both black cores and clipped white blobs.
 float up=ambient/alpha,lit=sun/alpha,dense=powder/alpha;
 vec3 c=mix(vec3(.36,.46,.59),vec3(.69,.77,.87),up);
 c+=vec3(.13,.145,.155)*dense;
 c+=vec3(.48,.445,.38)*lit*(.91+.37*forwardScatter+.09*backScatter);
 c+=vec3(.10,.075,.04)*forwardScatter*(1.-dense);
 c=mix(c,vec3(.67,.80,.93),1.-exp(-.000035*z));
 // Roll off highlights softly; preserve texture in the sunlit tops.
 c=c/(1.+max(vec3(0.),c-.88)*.55);
 result=vec4(clamp(c,0.,1.),alpha*style.y);
}`
export function skyPass(gl,compile,weather){
 const prog=compile(cloudVS,cloudFS)
 const U={}
 for(let k of ['lens','rect','toWorld','cloud','style','volume'])U[k]=gl.getUniformLocation(prog,k)
 const T=gl.TEXTURE_3D
 gl.activeTexture(gl.TEXTURE6);gl.bindTexture(T,gl.createTexture())
 for(let x of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T,gl.TEXTURE_WRAP_R])gl.texParameteri(T,x,gl.CLAMP_TO_EDGE)
 for(let x of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(T,x,gl.LINEAR)
 gl.texImage3D(T,0,gl.RG8,NX,NY,NZ*VARIANTS,0,gl.RG,gl.UNSIGNED_BYTE,weather.pixels)
 gl.activeTexture(gl.TEXTURE0)
 const basis=new Float32Array(9)
 return (camera,fx,fy,detail)=>{
  const m=camera.elements,draw=[]
  basis.set([m[0],m[1],m[2],m[4],m[5],m[6],m[8],m[9],m[10]])
  gl.useProgram(prog)
  gl.uniformMatrix3fv(U.toWorld,false,basis)
  gl.uniform2f(U.lens,fx,fy)
  gl.uniform1i(U.volume,6)
  for(let i=0;i<cloudbank.length;i++){
   let {pos,w}=cloudbank[i],x=pos.x-m[12],y=pos.y-m[13],z=pos.z-m[14],d=Math.hypot(x,y,z)
   if(d>18500)continue
   let depth=-(x*m[8]+y*m[9]+z*m[10])
   if(depth<-.76*w)continue
   let l=1,r=-1,b=1,t=-1
   for(let k=0;k<8;k++){
    let u=x+((k&1)-.5)*w,v=y+((k&2)-1)*w*.25,q=z+((k&4)-2)*w*.25
    let div=Math.max(.1,-(u*m[8]+v*m[9]+q*m[10]))
    let s=fx*(u*m[0]+v*m[1]+q*m[2])/div,h=fy*(u*m[4]+v*m[5]+q*m[6])/div
    l=Math.min(l,s);r=Math.max(r,s);b=Math.min(b,h);t=Math.max(t,h)
   }
   if(l<r&&b<t)draw.push({i,d,x,y,z,w,l,r,b,t})
  }
  draw.sort((a,b)=>b.d-a.d)
  for(let {i,d,x,y,z,w,l,r,b,t} of draw){
   gl.uniform4f(U.rect,Math.max(-1,l),Math.max(-1,b),Math.min(1,r),Math.min(1,t))
   gl.uniform4f(U.cloud,x/w,y/w,z/w,w)
   gl.uniform3f(U.style,i%VARIANTS,sat((18500-d)/4600),detail*(d>6*w?22:36))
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
