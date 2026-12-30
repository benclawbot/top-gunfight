import {WAKE_SAMPLES} from './sim.js'
import {makeWeather,skyPass,canopyRainPass} from './weather.js'
import {SKY_COMMON} from './cloud-volume.js'
import {solarTime,SOLAR_GLSL} from './lighting-cycle.js'
import {postfx} from './post.js'
// WebGL 2 pipeline sharing the same triangle lists and scene graph as the CPU path.
const vs=`#version 300 es
precision highp float;
layout(location=0) in vec3 position;
layout(location=1) in vec2 uv;
layout(location=2) in vec4 paint;
layout(location=3) in vec3 localNormal;
out vec3 normal;
out vec3 pos;
uniform mat4 matrix;
uniform vec2 lens;
uniform int mode;
out vec3 ray;
out vec2 st;
out vec4 color;
void main(){
 pos=position;normal=mat3(matrix)*localNormal;
 if(mode==-1){
   vec2 v=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
   ray=mat3(matrix)*vec3(v/lens,-1.);
   gl_Position=vec4(v,1.,1.);
   st=vec2(0);color=vec4(1);
 }else{
   ray=(matrix*vec4(position,1.)).xyz;
   float z=-ray.z;
   gl_Position=vec4(lens*ray.xy,(mode==1||mode==2||mode==10||mode==11||mode==12)?-.09*z-.04:.999999*z-1.6,z);
   st=uv;color=paint;
 }
}`
const fs=`#version 300 es
precision highp float;
precision highp int;
in vec3 ray;
in vec3 pos;
in vec3 normal;
in vec2 st;
in vec4 color;
uniform highp sampler2DShadow cityDepth,jetDepth;
uniform mat4 lightProj;
uniform sampler2D skin,grass,rock,noiseMap,mirrorView,skyShade,skyTex,cliff,cliffNormal;
uniform float cliffReady,spectrumReady;
uniform highp sampler3D oceanSpectral;
uniform float height,clock;
uniform vec2 lighting;
uniform int mode;
uniform vec3 sunlight;
uniform mat3 toWorld;
uniform vec3 eye;
out vec4 result;
const vec3 sea=vec3(.019,.151,.363);
${SOLAR_GLSL}
float sat(float t){return clamp(t,0.,1.);}
float jetLight(vec3 p){
 vec3 uv=(lightProj*vec4(p,1.)).xyz*.5+.5;
 if(any(greaterThan(abs(uv.xy-.5),vec2(.497)))||uv.z<.0||uv.z>24.)return 1.;
 uv.z=min(.999,uv.z-.0049);
 float light=texture(jetDepth,uv);
 return mix(light,1.,smoothstep(4.,24.,(lightProj*vec4(p,1.)).z*.5));
}
float cityLight(vec3 p,float bias){
 vec2 uv=.5+(p.xz-(p.y-9.)*vec2(1.27365,-.47804)-vec2(-340.,1040.))/vec2(1024.,3072.);
 if(any(greaterThan(abs(uv-.5),vec2(.499)))||p.y>104.)return 1.;
 float depth=1.-(p.y+bias)/128.;
 return mix(1.,texture(cityDepth,vec3(uv,depth)),pow(max(0.,dot(solarEnabled>.5?solarDirection:vec3(.754,.592,-.283),vec3(.754,.592,-.283))),8.)*(solarEnabled>.5?solarDirect:1.));
}
float shade(vec3 p){
 vec2 uv=.5+(p.xz-p.y*vec2(1.27365,-.47804))/40000.;
 return (solarEnabled>.5?solarDirect:1.)*textureLod(skyShade,uv,1.3).r*(1.-smoothstep(.46,.5,max(abs(uv.x-.5),abs(uv.y-.5))))*(1.-smoothstep(1850.,3050.,p.y));
}
${SKY_COMMON.replace(SOLAR_GLSL,'')}
#define sun visualSun
vec3 skyColor(vec3 n){return visualSkyBase(n,skyTex,height);}
vec3 horizon(vec3 n){return visualHorizon(n);}
vec3 mist(vec3 surface,vec3 n,float d){
 // Analytically integrate an exponential aerosol layer along the visible
 // ray instead of marching dozens of samples through empty air.
 float altitude=max(0.,height),endHeight=max(0.,altitude+n.y*d);
 float span=abs(endHeight-altitude)/1650.;
 float density=exp(-min(altitude,endHeight)/1650.)*(span<.001?1.:(1.-exp(-span))/span);
 float range=max(0.,d-160.);
 // Separate height-dependent aerosol from the weaker molecular extinction;
 // composite transmittance in approximate linear light, not display RGB.
 vec3 optical=range*(vec3(.000007,.000012,.000021)+vec3(.000027)*density);
 vec3 transmittance=exp(-optical);
 float mu=max(0.,dot(n,sun));
 vec3 haze=mix(horizon(n),vec3(.99,.84,.62),.30*pow(mu,12.)*density);
 return sqrt(max(vec3(0.),surface*surface*transmittance+haze*haze*(1.-transmittance)));
}
// Band-limited directional swell. Display only: the water mesh and depth
// remain unchanged. Fade subpixel waves by their phase footprint, not distance.
vec2 swellSlope(vec2 p,vec2 direction,float length,float steep,float t,float warp,vec2 dx,vec2 dy,out float crest){
 float phase=6.2831853*dot(p,direction)/length-sqrt(61.638/length)*t+warp;
 float footprint=6.2831853*(abs(dot(dx,direction))+abs(dot(dy,direction)))/length;
 float visible=1.-smoothstep(.55,2.8,footprint);
 crest=visible*cos(phase);
 return -steep*visible*sin(phase)*direction;
}
vec3 ocean(vec3 p,vec3 n,vec3 col,float d,float shadow,vec2 dx,vec2 dy){
 vec2 q=p.xz;
 vec2 drift=clock*vec2(.72,.41);
 vec2 a=texture(noiseMap,(q+drift)*.0091).gb-.5;
 vec2 b=texture(noiseMap,(q.yx-drift)*vec2(.0013,.0021)).bg-.5;
 vec2 g=texture(noiseMap,q*vec2(.00018,.00041)+a*.012+drift*.0006).gb-.5;
 float c0,c1,c2;
 vec2 swellGrad=swellSlope(q,vec2(.88,.475),34.,.145,clock,4.8*g.x+1.5*b.x,dx,dy,c0);
 swellGrad+=swellSlope(q,vec2(.62,.785),15.5,.115,clock,5.2*g.y-2.1*b.y,dx,dy,c1);
 swellGrad+=swellSlope(q,vec2(.96,-.28),6.8,.065,clock,4.5*b.x+1.4*a.y,dx,dy,c2);
 vec2 slope=.19*a+.21*b+.12*g+swellGrad;
 float crest=.60*c0+.29*c1+.11*c2;
 if(spectrumReady>.5){
   // The baked spectrum already combines sixty dispersive directional modes.
   // Spatial gradient selects a mip level, temporal coordinate interpolates
   // adjacent frames with periodic wrap. Micro chop uses the old noise map.
   float footprint=max(length(dx),length(dy));
   float lod=clamp(log2(max(1.,footprint*48./72.)),0.,4.);
   vec3 waveData=textureLod(oceanSpectral,vec3(q/72.,clock/20.+.5/32.),lod).rgb;
   vec2 spectral=(waveData.rg*2.-1.)*.68;
   float resolved=1.-smoothstep(1.,4.,lod);
   slope=.17*a+.18*b+.12*g+swellGrad*.52+spectral*1.22*resolved;
   crest=mix(crest,(waveData.b*2.-1.)*resolved,.65);
 }
 vec3 norm=normalize(vec3(slope.x,1.,slope.y));
 vec3 refl=reflect(n,norm);
 float wave=slope.x-.53*slope.y;
 float shore=smoothstep(.31,.67,col.g);
 float deep=1.-smoothstep(.242,.46,col.g);
 float swell=texture(noiseMap,q*.00037+drift*.00028).r;
 vec3 body=mix(col,sea,deep);
 body+=vec3(.008,.066,.122)*(.5+swell)*deep;
 body*=1.+wave*.93+(swell-.42)*(.14+.24*shore);
 float fres=.021+.91*pow(1.-clamp(dot(norm,-n),0.,1.),5.);
 vec3 sky=skyColor(refl);
 vec3 c=mix(body,sky,fres);
 // Wide reflection lobe, individual wave glints and surf around the reef.
 float l=max(0.,dot(refl,sun));
 float spec=.06*pow(l,24.)+.28*pow(l,135.)+.85*pow(l,1050.);
 float foam=smoothstep(.68,.96,crest+.85*(swell-.5))*(.045+.29*shore);
 float surf=smoothstep(.775,.95,col.g)*smoothstep(.15,.55,col.r);
 foam+=surf*(.46+.47*sat(sin(68.*col.r+11.*swell-clock*1.6)+wave*4.));
 c=mix(c,vec3(.92,.997,.986),sat(foam));
 c*=1.-shadow*vec3(.58,.46,.39);
 c+=vec3(1.,.959,.822)*spec*(1.-.94*shadow);
 return c;
}
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void main(){
 vec3 n=normalize(ray);
 vec3 view=mode==-1?n:toWorld*n;
 vec3 c=color.rgb;
 float a=1.;
 if(mode==-1){
  if(n.y<0.){
   float d=max(1.,height)/(-n.y);
   c=mist(sea+vec3(.01,.12,.19)*pow(1.+n.y,3.),n,min(d,32500.+.24*d));
   float horizontal=length(n.xz*d);
   if(horizontal>12900.&&d<84000.)c+=vec3(.15,.128,.096)*pow(max(0.,dot(vec3(n.x,-n.y,n.z),sun)),27.)*exp(-.00004*d);
  }else{
   c=visualSky(n,skyTex,height);
  }
 }else if(mode==3){
  float d=length(ray),shadow=shade(pos);
  c=texture(skin,st,-.6).rgb;
  vec3 turf=texture(grass,st*357.,-.42).rgb;
  vec3 stone=texture(rock,st*216.,-.42).rgb;
  float canopy=texture(noiseMap,st*35.).r;
  vec3 dx=dFdx(pos),dy=dFdy(pos);
  vec3 slopeCross=cross(dx,dy);
  vec3 slopeN=slopeCross/max(length(slopeCross),.00001);
  if(pos.y<3.8&&c.b>c.r*1.36&&c.g>c.r*1.18){
    c=ocean(pos,view,c,d,shadow,dx.xz,dy.xz);
  }else{
    // The underlying baked albedo already contains terrain illumination.
    // Add a slope-driven material mask, not another bulk directional shadow.
    float slope=1.-abs(slopeN.y);
    float exposed=smoothstep(.16,.48,slope)*smoothstep(36.,165.,pos.y);
    float forest=smoothstep(-.018,.083,c.g-c.r)*(1.-.90*exposed);
    vec2 mountainUV=st*71.+pos.y*vec2(.00067,.0029);
    vec3 outcrop=texture(rock,mountainUV,-.68).rgb;
    vec3 detail=mix(stone,turf,forest);
    // Downhill mineral bands use height as a third coordinate; the mask
    // restricts them to rocky faces rather than painting green valley floors.
    vec3 weights=pow(abs(slopeN),vec3(4.));
    weights/=max(.001,weights.x+weights.y+weights.z);
    vec3 rockX=texture(rock,vec2(pos.z*.0071,pos.y*.0071),-.25).rgb;
    vec3 rockZ=texture(rock,vec2(pos.x*.0071,pos.y*.0071)+.37,-.25).rgb;
    vec3 stratum=rockX*weights.x+stone*weights.y+rockZ*weights.z;
    float cliffDetail=cliffReady*smoothstep(.06,.38,slope)*smoothstep(90.,350.,pos.y)*(1.-smoothstep(12000.,21000.,d));
    if(cliffDetail>.005){
     // Real photogrammetric rock-face scan, projected onto the two most
     // relevant side planes plus the top. RG stores normal XY, B stores AO.
     vec2 cx=vec2(pos.z,pos.y)*.0096,cz=vec2(pos.x,pos.y)*.0096+.37,cy=pos.xz*.0096+.63;
     vec3 albedo=texture(cliff,cx).rgb*weights.x+texture(cliff,cy).rgb*weights.y+texture(cliff,cz).rgb*weights.z;
     vec3 nx=texture(cliffNormal,cx).rgb,ny=texture(cliffNormal,cy).rgb,nz=texture(cliffNormal,cz).rgb;
     vec2 tx=nx.rg*2.-1.,ty=ny.rg*2.-1.,tz=nz.rg*2.-1.;
     vec3 perturb=vec3(ty.x*weights.y+tz.x*weights.z,tx.y*weights.x+tz.y*weights.z,tx.x*weights.x+ty.y*weights.y);
     vec3 normal=normalize(slopeN*(slopeN.y<0.?-1.:1.)+perturb*.58);
     float light=clamp((.48+.52*max(0.,dot(normal,sun)))/(.48+.52*max(0.,dot(slopeN*(slopeN.y<0.?-1.:1.),sun))),.62,1.4);
     float occlusion=dot(vec3(nx.b,ny.b,nz.b),weights);
     float luminance=dot(albedo,vec3(.22,.67,.11));
     vec3 material=mix(albedo,vec3(luminance)*vec3(1.04,1.00,.93),.69);
     stratum=mix(stratum,material*light*(.70+.30*occlusion),cliffDetail);
    }
    detail=mix(detail,stratum,exposed*.78);
    vec3 grain=texture(grass,st*52.+.28,-.43).rgb;
    float hills=smoothstep(13.,83.,pos.y);
    c*=1.+(detail-vec3(.46,.45,.39))*1.13*sat(1.16-d/4800.);
    c*=1.+(grain.g-.4)*.84+(canopy-.3)*.17;
    vec3 crags=texture(rock,mountainUV*.29+vec2(.4,.1),-.6).rgb;
    float relief=clamp(.015+1.02*outcrop.g+1.09*crags.g,.54,1.44);
    c*=mix(1.,relief,hills*(1.-forest*.64)*(1.-cliffDetail*.42));
    float mineral=dot(stratum,vec3(.22,.67,.11));
    c*=mix(1.,clamp(.69+.75*mineral,.68,1.23),exposed*.62);
    float mineralLuma=dot(c,vec3(.22,.67,.11));
    c=mix(c,mineralLuma*vec3(1.05,1.0,.93),exposed*.30);
    // Mineral color replaces the green cliff wash without removing the
    // authored topographic shadow. High ridges hold irregular snow pockets.
    float baseShade=clamp(dot(c,vec3(.22,.67,.11))/.37,.38,1.24);
    vec3 cliffTone=vec3(.52,.485,.435)*baseShade*(.62+.93*mineral);
    c=mix(c,cliffTone,cliffDetail*.52);
    float snow=smoothstep(1720.,2470.,pos.y+180.*(outcrop.g-.45)-470.*slope);
    float snowLight=.48+.48*clamp(dot(slopeN*(slopeN.y<0.?-1.:1.),sun),0.,1.);
    vec3 snowColor=vec3(.89,.92,.94)*snowLight*(.8+.2*grain.g);
    c=mix(c,snowColor,snow*.93);
    c*=mix(1.,clamp(.26+grain.g*1.58+.14*outcrop.g,.42,1.3),forest*hills);
    c=mix(c,c*vec3(.895,.956,1.08),hills*(1.-forest));
    c*=mix(vec3(1.037,1.,.923),vec3(.88,1.018,.79),forest*hills);
    // Layer a calibrated warm direct / cool indirect fill response over
    // existing baked topographic illumination; no new sun or geometry.
    vec3 geomN=slopeN*(slopeN.y<0.?-1.:1.);
    float sunFacing=smoothstep(-.15,.82,dot(geomN,sun));
    vec3 incident=mix(vec3(.59,.71,.86),vec3(1.38,1.23,1.02),sunFacing);
    float reliefWeight=hills*mix(.78,1.,exposed)*(1.-snow*.3);
    c*=mix(vec3(1.),incident,reliefWeight);
    // Cloud shadows attenuate direct light but retain the blue hemispheric fill.
    c*=mix(vec3(1.),vec3(.53,.65,.79),shadow);
    c*=mix(vec3(.45,.54,.66),vec3(1.),cityLight(pos,.65));
  }
  c*=1.-vec3(.54,.44,.34)*(1.-jetLight(pos));
  float edge=smoothstep(.41,.499,max(abs(st.x-.5),abs(st.y-.5)));
  c=mix(c,sea+vec3(.01,.12,.19)*pow(sat(1.+view.y),3.),edge);
  c=mist(c,view,min(32500.+.24*d,d));
 }else if(mode==1||mode==2){
  vec4 v=texture(skin,st,-.39);
  a=clamp((v.a-.47)/max(fwidth(v.a),.001)+.5,0.,1.);
  if(a<=0.)discard;
  c=v.rgb/max(.82,v.a);
  float mirrorMask=smoothstep(.035,.18,c.b-c.r)*smoothstep(.028,.102,c.b-c.g);
  vec2 m=(st-vec2(.402,.081))*vec2(5.12,9.85);
  if(mode==1&&st.y>.16&&st.y<.56&&abs(st.x-.5)>.261){
    float side=sign(st.x-.5);
    vec2 sideUV=vec2(.5+side*.27-(st.x-.5-side*.335)*2.12,.52-(st.y-.38)*2.54);
    c=mix(c,texture(mirrorView,clamp(sideUV,.015,.985)).rgb,.67*mirrorMask);
  }
  if(mode==1&&all(greaterThan(m,vec2(0)))&&all(lessThan(m,vec2(1))))
    c=mix(c,texture(mirrorView,1.-m).rgb,.91*mirrorMask);
  float lit=lighting.x+lighting.y*(st.x-.5);
  float shiny=smoothstep(.18,.77,max(c.r,c.b));
  float light=1.-.43*shade(eye);
  if(c.g<c.r*1.5){
   float high=(1.-smoothstep(.15,.62,st.y));
   c*=mix(vec3(.847,.932,1.079),vec3(1.094,1.016,.908),sat(lit-.32))*lit*(.64+.36*light);
   float glint=pow(max(0.,dot(sunlight,normalize(vec3(n.xy*.87,-.74)))),7.);
   c+=vec3(1.,.826,.601)*light*(.036+.41*glint)*shiny*high;
   c+=vec3(.012,.019,.032)*high*(1.-shiny);
  }
 }else if(mode==7||mode==8){
  vec4 t=texture(skin,st);c=t.rgb;a=t.a*color.r;
 }else if(mode==9){
   a=color.a;
   if(lighting.y<0.)a*=1.-smoothstep(.0,.51,abs(st.x-.5));
 }
 else if(mode==4){
  vec3 p=eye+toWorld*ray,dir=normalize(toWorld*ray);
  vec3 nw=normalize(cross(dFdx(p),dFdy(p)));if(dot(nw,dir)>0.)nw=-nw;
  bool wall=abs(nw.y)<.5;
  float facade=step(.55,dot(c,vec3(.3,.6,.1)))*step(12.5,p.y);
  c*=.80+.30*max(dot(nw,sun),0.);
  c*=.92+.16*texture(noiseMap,p.xz*.9+p.y*.7).r;
  c*=.93+.14*texture(noiseMap,p.xz*.07+p.y*.05).r;
  if(wall&&facade>0.){
   float t=abs(nw.x)>abs(nw.z)?p.z:p.x;
   vec2 cell=vec2(t/2.1,p.y/3.8),f=fract(cell);
   float w=step(.18,f.x)*step(f.x,.82)*step(.28,f.y)*step(f.y,.78);
   float blurAmount=sat(max(fwidth(cell.x),fwidth(cell.y))*2.-.5);
   w=mix(w,.32,blurAmount);
   c=mix(c,vec3(.10,.17,.23)+.06*hash(floor(cell)),w);
   if(w>.5){
    vec3 refl=reflect(dir,nw);
    float fres=.08+.92*pow(1.-max(dot(-dir,nw),0.),5.);
    c=mix(c,skyColor(refl),fres*.48);
    c+=vec3(1.,.9,.72)*pow(max(dot(refl,sun),0.),300.)*2.2;
   }
  }
  c=mist(c,dir,length(ray));
 }
 else if(mode==13){
  vec3 norm=normalize(normal);
  if(dot(norm,n)>0.)norm=-norm;
  vec3 R=reflect(n,norm),r=toWorld*R;
  float l=max(0.,dot(R,sunlight)),up=(toWorld*norm).y;
  float spec=pow(l,41.),rim=pow(sat(1.+dot(n,norm)),3.);
  vec3 point=eye+toWorld*ray;
  float direct=jetLight(point);
  float light=(1.-.74*shade(point))*direct;
  float diff=max(0.,dot(norm,sunlight))*light;
  vec3 env=mix(vec3(.03,.167,.30),skyColor(vec3(r.x,max(.0,r.y),r.z)),smoothstep(-.13,.14,r.y));
  float skinValue=texture(skin,st,-.36).r;
  if(color.a<.6){
    c=mix(vec3(.015,.05,.083),env,.41+.42*rim);
    c+=vec3(1.,.93,.79)*light*(.24*spec+2.9*pow(l,440.));
  }else{
    float ambient=.564+.122*up-.055*(1.-direct);
    float ao=1.-.235*(1.-smoothstep(.01,.94,abs(pos.x)))*smoothstep(-2.,.84,pos.z)*(1.-smoothstep(5.6,7.7,pos.z));
    c*=(.24+skinValue*.932)*ao;
    c*=vec3(.885,.945,1.014)*ambient+vec3(1.,.969,.891)*(.574*diff);
    c+=env*(.032+.21*rim)+vec3(1.,.937,.79)*light*(.19*spec+.41*pow(l,190.))*(.4+skinValue);
  }
  c=mist(c,view,length(ray));
 }else if(mode==15){
  float leaves=texture(grass,(pos.xz+pos.y*vec2(.55,.41))*.031,-.45).g;
  float canopy=texture(noiseMap,pos.xz*.011).g;
  c*=clamp(.17+1.41*leaves+.44*canopy,.38,1.48);
  c*=1.-.33*shade(pos);
  c=mist(c,view,length(ray));
 }else if(mode==14){
  c*=texture(skin,st).rgb*1.24;
  c*=1.-vec3(.61,.53,.42)*(1.-cityLight(pos,.47));
  c=mist(c*(1.-.4*shade(pos))*(.51+.49*jetLight(pos)),view,length(ray));
 }else if(mode==12||mode==11){
  c*=texture(skin,st).rgb*mix(.68,1.08,smoothstep(-.8,-.25,pos.y));
  c+=vec3(.008,.015,.022);
 }else if(mode==10){
  c*=.81+.16*sat(dot(normalize(cross(dFdx(ray),dFdy(ray))),sunlight));
  c+=vec3(.01,.014,.023);
 }
 else if(mode!=10){
   if(mode==0){
    vec3 wp=eye+toWorld*ray;
    c*=(1.-.4*shade(wp))*(.56+.44*jetLight(wp));
    c*=1.-vec3(.48,.412,.30)*(1.-cityLight(wp,1.18));
   }
   c=mist(c,view,length(ray));
 }
 if(mode>=0&&mode!=7&&mode!=8&&mode!=9){
  vec3 night=(mode==1||mode==2||mode==11||mode==12)?vec3(.32,.38,.50):vec3(.16,.22,.35);
  c*=mix(night,vec3(1.),skyDay());
 }else if(mode==-1&&n.y<0.)c*=mix(vec3(.16,.22,.35),vec3(1.),skyDay());
 result=vec4(c,a);
}`
export function pipeline(gl,mem,textures,world,land,cliffMaps=null,seaSpectrum=null){
 function compile(vs,fs){
 let pr=gl.createProgram()
 for(let [type,src] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
  let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s)
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
  gl.attachShader(pr,s)
 }
 gl.linkProgram(pr)
 if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr))
 return pr
 }
 const pr=compile(vs,fs),weather=makeWeather(),sky=skyPass(gl,compile,weather),rain=canopyRainPass(gl,compile)
 const rot=new Float32Array(9)
 gl.useProgram(pr)
 const U={}
 for(let key of 'skin grass rock noiseMap mirrorView matrix lens mode lighting clock height sunlight skyShade skyTex toWorld eye cityDepth jetDepth lightProj cliff cliffNormal cliffReady spectrumReady oceanSpectral solarEnabled solarDirection solarDay solarTwilight solarDirect'.split(' '))U[key]=gl.getUniformLocation(pr,key)
 const G=gl.TEXTURE_2D,bind=t=>gl.bindTexture(G,t)
 const aniso=gl.getExtension('EXT_texture_filter_anisotropic')
 const maxAniso=aniso?Math.min(8,gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)):1
 function texture(w,h,p,wrap=false,mip=true){
  let t=gl.createTexture();bind(t)
  gl.texImage2D(G,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,p)
  for(let a of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(G,a,wrap?gl.REPEAT:gl.CLAMP_TO_EDGE)
  gl.texParameteri(G,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR)
  gl.texParameteri(G,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
  if(mip){
   gl.generateMipmap(G)
   if(aniso)gl.texParameterf(G,aniso.TEXTURE_MAX_ANISOTROPY_EXT,maxAniso)
  }
  return t
 }
 let tex=textures.map(({w,h,p},i)=>texture(w,h,new Uint8Array(mem,p,w*h*4),[4,5,6,13,14].includes(i)))
 gl.activeTexture(gl.TEXTURE5)
 bind(gl.createTexture())
 gl.texImage2D(G,0,gl.R8,weather.size,weather.size,0,gl.RED,gl.UNSIGNED_BYTE,weather.shade)
 gl.generateMipmap(G)
 gl.texParameteri(G,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
 for(let key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(G,key,gl.CLAMP_TO_EDGE)
 gl.uniform1i(U.skyShade,5)
 gl.uniform1f(U.cliffReady,cliffMaps?1:0)
 for(let i=0;i<2;i++){
  gl.activeTexture(gl.TEXTURE0+12+i)
  const map=cliffMaps?.[i]
  texture(map?.w||1,map?.h||1,map?.pixels||new Uint8Array([128,128,255,255]),true)
  gl.uniform1i(i?U.cliffNormal:U.cliff,12+i)
 }
 gl.activeTexture(gl.TEXTURE7);bind(tex[0]);gl.uniform1i(U.skyTex,7);gl.activeTexture(gl.TEXTURE0)
 gl.activeTexture(gl.TEXTURE0+14)
 const waveTarget=gl.TEXTURE_3D;gl.bindTexture(waveTarget,gl.createTexture())
 gl.pixelStorei(gl.UNPACK_ALIGNMENT,1)
 gl.texImage3D(waveTarget,0,gl.RGB8,seaSpectrum?48:1,seaSpectrum?48:1,seaSpectrum?32:1,0,gl.RGB,gl.UNSIGNED_BYTE,seaSpectrum||new Uint8Array([128,128,128]))
 gl.pixelStorei(gl.UNPACK_ALIGNMENT,4)
 for(const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T,gl.TEXTURE_WRAP_R])gl.texParameteri(waveTarget,axis,gl.REPEAT)
 gl.texParameteri(waveTarget,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(waveTarget,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
 gl.generateMipmap(waveTarget)
 gl.uniform1i(U.oceanSpectral,14);gl.uniform1f(U.spectrumReady,seaSpectrum?1:0)
 gl.activeTexture(gl.TEXTURE0)
 let rear=texture(192,64,null,false,false),fb=gl.createFramebuffer()
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb)
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,G,rear,0)
 let dep=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,dep)
 gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,192,64)
 gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,dep)
 if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('mirror buffer')
 gl.bindFramebuffer(gl.FRAMEBUFFER,null)
 const post=postfx(gl)
 ;['skin','grass','rock','noiseMap','mirrorView'].forEach((key,i)=>{
  gl.uniform1i(U[key],i);gl.activeTexture(gl.TEXTURE0+i);bind([tex[0],tex[4],tex[5],tex[6],rear][i])
 });gl.activeTexture(gl.TEXTURE0)
 gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA)
 let cache=new Map,vaoSky=gl.createVertexArray()
 function buffer(id,a){gl.bindBuffer(id,gl.createBuffer());gl.bufferData(id,a,gl.STATIC_DRAW)}
 function mesh(a,count,b,num,mode){
  let vao=gl.createVertexArray(),idx=mode===3||mode===1||mode===2
  gl.bindVertexArray(vao)
  let t=new Uint32Array(mem,b,num*4),v=new Float32Array(mem,a,5*count)
  if(idx){
   let ix=new Uint32Array(num*3)
   for(let j=0;j<num*3;j++)ix[j]=t[j+Math.floor(j/3)]
   buffer(gl.ARRAY_BUFFER,v);buffer(gl.ELEMENT_ARRAY_BUFFER,ix)
  }else{
   let raw=new ArrayBuffer(num*72),dst=new Float32Array(raw),colors=new Uint32Array(raw)
   for(let i=0,k=0;i<t.length;i+=4)for(let j=i;j<i+3;j++){
    let first=5*t[j]
    for(let n=0;n<5;n++)dst[k++]=v[first+n]
    colors[k++]=t[i+3]
   }
   if(mode===13){
    // Accumulate smooth normals on connected patches only. Separate wing
    // faces retain hard edges, while curved nacelles catch travelling highlights.
    const normals=new Float32Array(3*count)
    for(let i=0;i<t.length;i+=4){
     const x=t[i]*5,y=t[i+1]*5,z=t[i+2]*5
     let ax=v[y]-v[x],ay=v[y+1]-v[x+1],az=v[y+2]-v[x+2]
     let bx=v[z]-v[x],by=v[z+1]-v[x+1],bz=v[z+2]-v[x+2]
     let nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx
     let f=1/(Math.hypot(nx,ny,nz)||1)
     for(let j=i;j<i+3;j++){let p=t[j]*3;normals[p]+=nx*f;normals[p+1]+=ny*f;normals[p+2]+=nz*f}
    }
    const attr=new Float32Array(num*9)
    for(let i=0,k=0;i<t.length;i+=4)for(let j=i;j<i+3;j++){
     let p=t[j]*3,f=1/(Math.hypot(normals[p],normals[p+1],normals[p+2])||1)
     attr[k++]=normals[p]*f;attr[k++]=normals[p+1]*f;attr[k++]=normals[p+2]*f
    }
    buffer(gl.ARRAY_BUFFER,attr)
    gl.enableVertexAttribArray(3);gl.vertexAttribPointer(3,3,gl.FLOAT,false,12,0)
   }
   buffer(gl.ARRAY_BUFFER,new Uint8Array(raw))
   gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,4,gl.UNSIGNED_BYTE,true,24,20)
  }
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,idx?20:24,0)
  gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,idx?20:24,12)
  let m={vao,idx};cache.set(b,m);return m
 }
 // Static depth atlas. Reproject roofs, parked cars, palms and trees onto
 // the same light plane used to look up occlusion on roads and buildings.
 const shadowProgram=compile(`#version 300 es
 precision highp float;
 layout(location=0) in vec3 position;
 void main(){
  vec2 p=position.xz-(position.y-9.)*vec2(1.27365,-.47804);
  gl_Position=vec4((p-vec2(-340.,1040.))/vec2(512.,1536.),1.-position.y/64.,1.);
 }`,`#version 300 es
 precision highp float;
 void main(){}`)
 gl.useProgram(shadowProgram)
 const shadowFbo=gl.createFramebuffer()
 gl.bindFramebuffer(gl.FRAMEBUFFER,shadowFbo)
 gl.activeTexture(gl.TEXTURE8)
 const lightMap=gl.createTexture()
 bind(lightMap)
 gl.texImage2D(G,0,gl.DEPTH_COMPONENT16,1024,3072,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_SHORT,null)
 for(const a of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(G,a,gl.CLAMP_TO_EDGE)
 for(const a of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(G,a,gl.LINEAR)
 gl.texParameteri(G,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE)
 gl.texParameteri(G,gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL)
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,G,lightMap,0)
 gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE)
 if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Shadow atlas')
 gl.enable(gl.DEPTH_TEST)
 gl.viewport(0,0,1024,3072);gl.clear(gl.DEPTH_BUFFER_BIT)
 for(const {a,count,b,n,mode} of [land.city,land.palms,land.trees]){
  const m=mesh(a,count,b,n,mode)
  gl.bindVertexArray(m.vao);gl.drawArrays(gl.TRIANGLES,0,n*3)
 }
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(shadowFbo);gl.deleteProgram(shadowProgram)
 gl.useProgram(pr);gl.uniform1i(U.cityDepth,8);gl.activeTexture(gl.TEXTURE0)
 // One small moving map covers the player's aircraft, including wing sweep.
 const jetProgram=compile(`#version 300 es
 precision highp float;
 layout(location=0) in vec3 position;
 uniform mat4 xform;
 void main(){gl_Position=xform*vec4(position,1.);}`,`#version 300 es
 precision highp float;
 void main(){}`)
 const xform=gl.getUniformLocation(jetProgram,'xform')
 const jetFbo=gl.createFramebuffer()
 gl.bindFramebuffer(gl.FRAMEBUFFER,jetFbo);gl.activeTexture(gl.TEXTURE9)
 const jetMap=gl.createTexture()
 bind(jetMap)
 gl.texImage2D(G,0,gl.DEPTH_COMPONENT16,512,512,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_SHORT,null)
 for(const a of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(G,a,gl.CLAMP_TO_EDGE)
 for(const a of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(G,a,gl.LINEAR)
 gl.texParameteri(G,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE)
 gl.texParameteri(G,gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL)
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,G,jetMap,0)
 gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE)
 if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Airframe depth map')
 gl.bindFramebuffer(gl.FRAMEBUFFER,null)
 gl.uniform1i(U.jetDepth,9);gl.activeTexture(gl.TEXTURE0)
 const trailVao=gl.createVertexArray(),trailBuffer=gl.createBuffer()
 gl.bindVertexArray(trailVao);gl.bindBuffer(gl.ARRAY_BUFFER,trailBuffer)
 gl.bufferData(gl.ARRAY_BUFFER,4*WAKE_SAMPLES*72,gl.DYNAMIC_DRAW)
 gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0)
 gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,24,12)
 gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,4,gl.UNSIGNED_BYTE,true,24,20)
 const trailData=new Float32Array(4*WAKE_SAMPLES*18),trailPaint=new Uint32Array(trailData.buffer)
 let trans=false,solar=solarTime(0)
 return {
 start(w,h,f,time,alt,reflect=false){
  gl.activeTexture(gl.TEXTURE4);bind(reflect?tex[0]:rear);gl.activeTexture(gl.TEXTURE0)
  if(reflect||!post)gl.bindFramebuffer(gl.FRAMEBUFFER,reflect?fb:null)
  else post.begin(w,h)
  gl.viewport(0,0,w,h)
  // postfx.end() leaves its grade program active. Restore the scene program
  // before writing uniforms and drawing the sky, so uncovered pixels never go black.
  gl.useProgram(pr)
  gl.disable(gl.BLEND);trans=false;gl.depthMask(true)
  gl.clear(gl.DEPTH_BUFFER_BIT)
  gl.disable(gl.DEPTH_TEST)
  rot.set([world[0],world[1],world[2],world[4],world[5],world[6],world[8],world[9],world[10]])
  gl.uniformMatrix3fv(U.toWorld,false,rot)
  gl.uniform3f(U.eye,world[12],world[13],world[14])
  gl.uniform2f(U.lens,2*f/w,2*f/h)
  gl.uniformMatrix4fv(U.matrix,false,world)
  gl.uniform1i(U.mode,-1);gl.uniform1f(U.clock,time);gl.uniform1f(U.height,alt)
  solar=solarTime(time)
  gl.uniform1f(U.solarEnabled,1);gl.uniform3fv(U.solarDirection,solar.direction);gl.uniform1f(U.solarDay,solar.day);gl.uniform1f(U.solarTwilight,solar.twilight);gl.uniform1f(U.solarDirect,solar.direct)
  let dot=i=>world[i]*solar.direction[0]+world[i+1]*solar.direction[1]+world[i+2]*solar.direction[2]
  gl.uniform3f(U.sunlight,dot(0),dot(4),dot(8))
  bind(tex[0]);gl.bindVertexArray(vaoSky);gl.drawArrays(gl.TRIANGLES,0,3)
  gl.enable(gl.DEPTH_TEST)
 },
 capture(){},
 jetShadow(projection,parts){
  gl.bindFramebuffer(gl.FRAMEBUFFER,jetFbo)
  gl.useProgram(jetProgram)
  gl.viewport(0,0,512,512);gl.enable(gl.DEPTH_TEST)
  gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.4,1.)
  gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT)
  for(const [{a,count,b,n,mode},model] of parts){
   const m=cache.get(b)||mesh(a,count,b,n,mode)
   gl.bindVertexArray(m.vao)
   gl.uniformMatrix4fv(xform,false,projection.clone().multiply(model).elements)
   gl.drawArrays(gl.TRIANGLES,0,n*3)
  }
  gl.disable(gl.POLYGON_OFFSET_FILL)
  gl.useProgram(pr)
  gl.uniformMatrix4fv(U.lightProj,false,projection.elements)
 },
 clouds(camera,fx,fy,detail){
  gl.enable(gl.BLEND);gl.depthMask(false);trans=true
  gl.bindVertexArray(vaoSky)
  sky(camera,fx,fy,detail,solar)
  gl.useProgram(pr)
 },
 canopyRain(time,w,h,speed,intensity){
  if(intensity<=0)return;
  gl.enable(gl.BLEND);gl.depthMask(false);trans=true;
  gl.disable(gl.DEPTH_TEST);gl.bindVertexArray(vaoSky);
  rain(time,w,h,speed,intensity);
  gl.enable(gl.DEPTH_TEST);gl.useProgram(pr);
 },
 finish(bloom){post?.end(bloom)},
 draw(a,count,b,num,mode,light,hi,dynamic=false){
  let m
  if(dynamic){
   const triangles=new Uint32Array(mem,b,4*num),vtx=new Float32Array(mem,a,5*count)
   for(let i=0,k=0;i<num*4;i+=4)for(let j=i;j<i+3;j++){
    const p=triangles[j]*5
    trailData[k]=vtx[p];trailData[k+1]=vtx[p+1];trailData[k+2]=vtx[p+2]
    trailData[k+3]=vtx[p+3];trailData[k+4]=vtx[p+4]
    trailPaint[k+5]=triangles[i+3];k+=6
   }
   gl.bindBuffer(gl.ARRAY_BUFFER,trailBuffer)
   gl.bufferSubData(gl.ARRAY_BUFFER,0,new Uint8Array(trailData.buffer,0,num*72))
   m={vao:trailVao,idx:false}
  }else m=cache.get(b)||mesh(a,count,b,num,mode)
  let alpha=mode>=7&&mode<=9
  if(alpha!==trans){trans=alpha;gl.depthMask(!alpha);if(alpha)gl.enable(gl.BLEND);else gl.disable(gl.BLEND)}
  if(mode===1||mode===2)gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);else gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE)
  gl.uniformMatrix4fv(U.matrix,false,world);gl.uniform1i(U.mode,mode);gl.uniform2f(U.lighting,light,hi)
  bind(tex[mode]||tex[0]);gl.bindVertexArray(m.vao)
  if(m.idx)gl.drawElements(gl.TRIANGLES,num*3,gl.UNSIGNED_INT,0)
  else gl.drawArrays(gl.TRIANGLES,0,num*3)
 }}
}
