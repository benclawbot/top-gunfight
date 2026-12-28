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
  cores.push([.47,.53,.52,.136],[.53,.39,.45,.154])
  for(let k=0;k<29;k++){
   let t=rand()*6.283,r=.09+.31*rand()
   let x=.5+r*Math.cos(t)*(variant===1?.79:1),z=.5+r*Math.sin(t)*(variant===0?.68:1)
   let h=.27+rand()*(.44-.97*r)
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
   let n=.165*noise(U,V,W)+.111*noise(2.23*U,2.38*V,2.23*W)+.087*noise(U*5,V*5,W*5)+.066*noise(U*11,V*11,W*11)
   let body=Math.min(base+n, (v-.18)*.45+n*.48,(.86-v)*.51+n*.6)
   let val=sat((body+.012)*12)*sat(Math.min(u,1-u,w,1-w,v,1-v)*7.5)**1.5
   density[i]=val
   pixels[(start+i)*2]=Math.round(255*val)
   const xx=Math.round(x+20-(y-18)*SX),zz=Math.round(z+20-(y-18)*SZ)
   if(xx>=0&&xx<112)projection[xx+zz*112]+=val*.16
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
 float mu=clamp(dot(n,vec3(.754,.592,-.283)),0.,1.);
 float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 float steps=clamp(ceil((end-t)*style.z),5.,32.);
 float dt=(end-t)/steps;
 float rate=dt*16.5,transmit=1.,depth=0.,sun=0.,ambient=0.;
 vec3 p=n*(t+dt*(.31+.38*jitter))-cloud.xyz;
 for(int k=0;k<32;k++){
  if(float(k)>=steps||transmit<.018)break;
  vec3 tc=vec3(p.x+.5,p.y*2.+.5,(p.z+.5+style.x)/3.);
  vec2 sampleRG=textureLod(volume,tc,0.).rg;
  float weight=transmit*(1.-exp2(-rate*sampleRG.r));
  depth+=weight*(t+dt*(float(k)+.5));
  sun+=weight*sampleRG.g;
  ambient+=weight*(p.y+.25);
  transmit-=weight;
  p+=dt*n;
 }
 float alpha=1.-transmit;
 if(alpha<.005)discard;
 float z=max(1.,depth*cloud.w/(alpha*length(direction)));
 gl_FragDepth=.9999995-.8/z;
 vec3 c=vec3(.454,.561,.717)+vec3(.545,.53,.461)*(ambient/alpha)
         +vec3(.485,.433,.342)*(sun/alpha)*(.843+.566*pow(mu,7.));
 c+=vec3(.078,.068,.053)*transmit;
 c=mix(c,vec3(.656,.807,.954),1.-exp(-.000042*z));
 result=vec4(min(vec3(1.),c),alpha*style.y);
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
