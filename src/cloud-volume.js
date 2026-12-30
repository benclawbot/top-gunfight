// One display-referred daylight look for both WebGL2 renderers. No simulation dependencies.
// Calibrated in sRGB to the existing island art: fixed sun, warm forward horizon, rich blue zenith.
// Only a narrow high-cirrus strip of the existing sky artwork is used, so low cumulus is never painted on the skybox.
// This is the same projector used in the Swiss tile material and in the optical render check.
import {SOLAR_GLSL} from './lighting-cycle.js'
export const GROUND_SHADOW_GLSL=`
uniform sampler2D weatherShadowMap;uniform vec3 weatherPage;
vec3 weatherGroundShade(vec3 ws){
 vec2 solarSlope=clamp(visualSun.xz/max(.16,visualSun.y),vec2(-4.),vec2(4.));
 vec2 uv=(ws.xz-ws.y*solarSlope-weatherPage.xy)/max(1.,weatherPage.z);
 float edge=1.-smoothstep(.39,.49,max(abs(uv.x-.5),abs(uv.y-.5)));
 float cn=texture(weatherShadowMap,uv).r*edge*(1.-smoothstep(2400.,4250.,ws.y));
 return 1.-cn*vec3(.46,.39,.28)*sunDirect();
}`;
export const SKY_SUN = Object.freeze([.754,.592,-.283])
export const SKY_COMMON = `
${SOLAR_GLSL}
vec3 visualHorizon(vec3 n){
 float f=max(0.,dot(n,visualSun));
 // A Rayleigh-like blue horizon plus a warm, directional aerosol lobe.
 // Shared by reflections and the cloud renderer; neutral opposite the sun.
 // Broad molecular scattering and a narrower forward aerosol phase.
 float aerosol=pow(f,5.)*.52+pow(f,32.)*.31;
 vec3 dayHorizon=mix(vec3(.593,.736,.889),vec3(.99,.903,.755),aerosol);
 vec3 dusk=mix(vec3(.13,.19,.32),vec3(.94,.45,.19),pow(f,6.)*twilightGlow());
 return mix(dusk,dayHorizon,skyDay())*mix(.3,1.,max(skyDay(),twilightGlow()));
}
vec3 visualSkyBase(vec3 n, sampler2D skyMap, float altitude){
 float y=clamp(n.y,0.,1.),a=smoothstep(1600.,10900.,altitude);
 vec3 zenith=mix(vec3(.090,.337,.665),vec3(.044,.188,.442),a);
 zenith=mix(vec3(.018,.031,.073),zenith,skyDay());
 vec3 h=visualHorizon(n);
 float molecular=1.-exp(-3.65*y);
 float sunward=pow(max(0.,dot(n,visualSun)),6.);
 vec3 c=mix(h,zenith,molecular);
 c=mix(c,vec3(.89,.794,.65),.10*sunward*exp(-6.*y)*skyDay());
 float u=.5+atan(n.x,-n.z)*.15915494;
 vec2 st=vec2(.015+u*.97,.026+(1.-y)*.176);
 float g=textureLod(skyMap,st,0.).r;
 if(u<.045||u>.955)g=mix(g,textureLod(skyMap,vec2(1.-st.x,st.y),0.).r,.5*(1.-smoothstep(0.,.045,min(u,1.-u))));
 float w=smoothstep(.098,.57,g)*.35*smoothstep(.03,.22,y)*(1.-smoothstep(.85,1.,y))*(1.-.75*a);
 return mix(c,vec3(.84,.893,.952),w*skyDay());
}
vec3 visualSky(vec3 n,sampler2D skyMap,float altitude){
 vec3 c=visualSkyBase(n,skyMap,altitude);
 float l=max(0.,dot(n,visualSun));
 // Broad aerosol halo and narrow angular solar disk, not an oversized glow.
 float angularWidth=max(.000008,fwidth(l));
 float disk=smoothstep(.999975-angularWidth,.999975+angularWidth,l);
 float starSeed=fract(sin(dot(floor(n*850.),vec3(79.17,137.39,271.13)))*43758.5453);
 float stars=smoothstep(.9987,1.,starSeed)*smoothstep(.06,.35,n.y)*(1.-skyDay())*(1.-twilightGlow());
 float moonDot=dot(n,-visualSun);
 float moon=smoothstep(.99996-max(.000004,fwidth(moonDot)),.99996+max(.000004,fwidth(moonDot)),moonDot)*(1.-skyDay());
 return c+vec3(.58,.68,.90)*moon+vec3(.48,.60,.86)*stars+vec3(1.,.865,.655)*(.13*pow(l,24.)+.17*pow(l,320.)+1.12*disk)*sunDirect();
}
`

export const NX=72,NY=36,NZ=72,VARIANTS=3
const SX=.754/.592,SZ=-.283/.592
const smooth=x=>x*x*(3-2*x)
let sharedBake
export function getCloudBake(){
 if(sharedBake)return sharedBake
 const sat=x=>Math.min(1,Math.max(0,x))
 let seed=719; const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const field=Float32Array.from({length:32768},()=>rand()-.5)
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
    if(a<0||a>=NX||b<0||b>=NZ)break
    optical+=density[a+NX*(y+j)+stride*b]*(1+(j>>3))
   }
   pixels[2*(start+x+y*NX+z*stride)+1]=Math.round(255*Math.exp(-.331*optical))
  }
  maps.push(projection)
 }
 return sharedBake={pixels,maps}
}

export const cloudVS=`precision highp float;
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
export const cloudFS=`precision highp float;
precision highp sampler3D;
in vec3 direction;
uniform sampler3D volume;
uniform vec4 cloud;
uniform vec4 style; // variant, visibility, sampling budget, perpendicular shape factor
uniform vec3 depthCodec; // near, far, encoding: 0=island, 1=perspective, 2=logarithmic
${SOLAR_GLSL}

out vec4 result;
void main(){
 vec3 n=normalize(direction);
 const vec2 side=vec2(.351394,.936228);float aShape=1./style.w-1.;
 vec2 hd=.5*(abs(vec2(1.)+aShape*side*side)+abs(aShape*side.x*side.y));
 vec3 h=vec3(hd.x,.25,hd.y),inv=1./(n+vec3(1e-7));
 vec3 a=(cloud.xyz-h)*inv,b=(cloud.xyz+h)*inv;
 vec3 lo=min(a,b),hi=max(a,b);
 float t=max(max(lo.x,lo.y),max(lo.z,0.)),end=min(hi.x,min(hi.y,hi.z));
 if(end<=t)discard;
 float mu=clamp(dot(n,visualSun),-1.,1.);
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
  // Compress/mirror only PERPENDICULAR to sunlight: outgoing sun rays still see the baked light direction.
  vec2 xz=p.xz+side*dot(p.xz,side)*(style.w-1.);
  vec2 uv=xz+.5;
  if(any(lessThanEqual(uv,vec2(0.)))||any(greaterThanEqual(uv,vec2(1.)))){p+=dt*n;continue;}
  // The variants touch in a single 3D atlas; stay within the padded voxel centers of this one.
  vec3 tc=vec3(uv.x,p.y*2.+.5,(clamp(uv.y,.5/72.,1.-.5/72.)+style.x)/3.);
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
 float f=depthCodec.y,q=depthCodec.x;
 if(depthCodec.z<.5)gl_FragDepth=.9999995-.8/z;
 else if(depthCodec.z>1.5)gl_FragDepth=log2(1.+z)/log2(1.+f);
 else gl_FragDepth=f/(f-q)-f*q/((f-q)*z);
 // Warm direct sunlight and a cooler sky-filled underside. The powder term
 // approximates multiple scattering, avoiding both black cores and clipped white blobs.
 float up=ambient/alpha,lit=sun/alpha,dense=powder/alpha;
 vec3 c=mix(vec3(.282,.357,.465),vec3(.598,.688,.803),up);
 c+=vec3(.127,.141,.157)*dense;
 float orientation=clamp(dot(visualSun,vec3(.754,.592,-.283)),0.,1.);
 lit=mix(up*.74,lit,orientation*orientation);
 c+=vec3(.565,.516,.424)*lit*(.91+.37*forwardScatter+.09*backScatter)*sunDirect();
 c+=vec3(.10,.075,.04)*forwardScatter*(1.-dense);
 float m=max(0.,mu);
 vec3 horizon=mix(vec3(.593,.736,.889),vec3(.99,.903,.755),pow(m,5.)*.52+pow(m,32.)*.31);
 c=mix(c,horizon,1.-exp(-.000030*z));
 c*=mix(vec3(.18,.23,.36),vec3(1.),skyDay());
 c+=vec3(.23,.08,.025)*twilightGlow()*forwardScatter;
 // Roll off highlights softly; preserve texture in the sunlit tops.
 c=c/(1.+max(vec3(0.),c-.88)*.55);
 result=vec4(clamp(c,0.,1.),smoothstep(.0,.99,alpha)*style.y);
}`


// Screen bounds enclose the entire world-space cell, even if the camera enters the cloud.
// Matrices use Three's column-major camera.matrixWorld convention.
export function projectCloud(pos,w,m,fx,fy,far=18500,fade=4600,shape=1){
 const x=pos.x-m[12],y=pos.y-m[13],z=pos.z-m[14],d=Math.hypot(x,y,z);
 if(d>=far)return null;
 const depth=-(x*m[8]+y*m[9]+z*m[10]);
 const a=1/shape-1,off=Math.abs(a*SIDE_X*SIDE_Z),wx=Math.abs(1+a*SIDE_X*SIDE_X)+off,wz=Math.abs(1+a*SIDE_Z*SIDE_Z)+off;
 if(depth < -w*Math.sqrt(.25*(wx*wx+wz*wz)+.0625))return null;
 let l=1,r=-1,b=1,t=-1;
 for(let k=0;k<8;k++){
  const u=x+((k&1)-.5)*w*wx,v=y+((k&2)-1)*w*.25,q=z+((k&4)-2)*w*.25*wz;
  const div=Math.max(.1,-(u*m[8]+v*m[9]+q*m[10]));
  const s=fx*(u*m[0]+v*m[1]+q*m[2])/div,h=fy*(u*m[4]+v*m[5]+q*m[6])/div;
  l=Math.min(l,s);r=Math.max(r,s);b=Math.min(b,h);t=Math.max(t,h)
 }
 if(!(l<r&&b<t&&r>-1&&l<1&&t>-1&&b<1))return null;
 return {d,x,y,z,w,l:Math.max(-1,l),b:Math.max(-1,b),r:Math.min(1,r),t:Math.min(1,t),
  opacity:Math.min(1,(far-d)/fade)};
}
export const SwissCloudGrid=Object.freeze({cell:5200,far:22500,fade:5500,windX:2.6,windZ:1.1})
function hash(x,z,k){
 let n=Math.imul(x|0,374761393)^Math.imul(z|0,668265263)^Math.imul(k,1442695041);
 n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967296
}
// Field anchored to geographic coordinates, not a ring attached to the pilot.
// Crossing a 5.2-km cell only changes distant candidates already faded to zero.
export const cloudShape=n=>(n%2?-1:1)*(1+(n*29%13)*.029)
export function swissBank(gx,gz){
 const {cell}=SwissCloudGrid;
 if(hash(gx,gz,1)<.23)return null;
 const x=(gx+.18+.64*hash(gx,gz,2))*cell,z=(gz+.18+.64*hash(gx,gz,3))*cell;
 const y=3100+hash(gx,gz,4)*1400,w=2850+hash(gx,gz,5)*3000;
 return {x,z,pos:{x,y,z},w,kind:Math.floor(hash(gx,gz,6)*VARIANTS),shape:cloudShape(Math.floor(hash(gx,gz,7)*8192)),id:gx+':'+gz}
}
// Convert on-ground sampling axes using the same transform as the density shader.
const SIDE_X=.351394,SIDE_Z=.936228
export function sampleFootprint(map,x,z,shape){
 const delta=(x*SIDE_X+z*SIDE_Z)*(shape-1);
 const a=Math.round(x+SIDE_X*delta)+56,b=Math.round(z+SIDE_Z*delta)+56;
 if(a<1||a>110||b<1||b>110)return 0;
 const j=a+b*112;
 return 1-Math.exp(-.2*(map[j]+map[j+1]+map[j-1]+map[j-112]+map[j+112]))
}
export function makeSwissShadowPage(){
 const {maps}=getCloudBake(),{cell,windX,windZ}=SwissCloudGrid,size=512,texel=100,span=size*texel,half=span/2,jump=span/4;
 const data=new Uint8Array(size*size),out={data,size,span,x:0,z:0,revision:0};
 let lastX=NaN,lastZ=NaN,lastSX=NaN,lastSZ=NaN;
 return (p,time=0,direction=null)=>{
  const sxRatio=direction?Math.round(Math.max(-4,Math.min(4,direction[0]/Math.max(.16,direction[1])))*6)/6:SX
  const szRatio=direction?Math.round(Math.max(-4,Math.min(4,direction[2]/Math.max(.16,direction[1])))*6)/6:SZ
  const wx=time*windX,wz=time*windZ,cx=Math.round((p.x-wx)/jump)*jump,cz=Math.round((p.z-wz)/jump)*jump;
  out.x=cx-half+wx;out.z=cz-half+wz;
  if(lastX===cx&&lastZ===cz&&lastSX===sxRatio&&lastSZ===szRatio)return out;
  lastX=cx;lastZ=cz;lastSX=sxRatio;lastSZ=szRatio;data.fill(0);
  const left=cx-half,top=cz-half,margin=direction?24000:14000;
  for(let gz=Math.floor((top-margin)/cell);gz<=Math.floor((top+span+margin)/cell);gz++)
  for(let gx=Math.floor((left-margin)/cell);gx<=Math.floor((left+span+margin)/cell);gx++){
   const b=swissBank(gx,gz);if(!b)continue;
   const sx=b.x-b.pos.y*sxRatio,sz=b.z-b.pos.y*szRatio,k=b.w/NX,extent=68*k;
   for(let z=Math.max(0,Math.floor((sz-extent-top)/texel));z<Math.min(size,Math.ceil((sz+extent-top)/texel));z++)
   for(let x=Math.max(0,Math.floor((sx-extent-left)/texel));x<Math.min(size,Math.ceil((sx+extent-left)/texel));x++){
    const d=sampleFootprint(maps[b.kind],(left+(x+.5)*texel-sx)/k,(top+(z+.5)*texel-sz)/k,b.shape),i=x+z*size;
    data[i]+=Math.round((255-data[i])*d)
   }
  }
  out.revision++;return out
 }
}
export function makeSwissWeatherField(){
 const {cell,far,windX,windZ}=SwissCloudGrid,reach=Math.ceil(far/cell)+1;
 let lastX=NaN,lastZ=NaN;const field=[];
 return (position,time=0)=>{
  const wx=time*windX,wz=time*windZ,ix=Math.floor((position.x-wx)/cell),iz=Math.floor((position.z-wz)/cell);
  if(lastX!==ix||lastZ!==iz){
   lastX=ix;lastZ=iz;field.length=0;
   for(let dz=-reach;dz<=reach;dz++)for(let dx=-reach;dx<=reach;dx++){
    const gx=ix+dx,gz=iz+dz;
    const bank=swissBank(gx,gz);if(bank)field.push(bank)
   }
  }
  for(const bank of field){bank.pos.x=bank.x+wx;bank.pos.z=bank.z+wz}
  return field
 }
}
