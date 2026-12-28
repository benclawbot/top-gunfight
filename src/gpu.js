// WebGL 2 pipeline sharing the same triangle lists and scene graph as the CPU path.
const vs=`#version 300 es
precision highp float;
layout(location=0) in vec3 position;
layout(location=1) in vec2 uv;
layout(location=2) in vec4 paint;
uniform mat4 matrix;
uniform vec2 lens;
uniform int mode;
out vec3 ray;
out vec2 st;
out vec4 color;
void main(){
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
in vec2 st;
in vec4 color;
uniform sampler2D skin,grass,rock,noiseMap,mirrorView;
uniform float height,clock;
uniform vec2 lighting;
uniform int mode;
uniform vec3 sunlight;
out vec4 result;
const vec3 sun=vec3(.754,.592,-.283), distant=vec3(.604,.784,.918),sea=vec3(.04,.198,.426);
float sat(float t){return clamp(t,0.,1.);}
vec3 mist(vec3 surface,float d){return mix(surface,distant,1.-exp(-.000038*max(0.,d-500.)));}
void main(){
 vec3 n=normalize(ray);
 vec3 c=color.rgb;
 float a=1.;
 if(mode==-1){
  float u=.5+atan(n.x,-n.z)*.15915494,v=.948-.727*asin(clamp(n.y,-1.,1.));
  if(n.y<0.)c=mist(sea,max(1.,height)/(-n.y));
  else{
   vec2 t=vec2(.015+u*.97,v);
   c=textureLod(skin,t,0.).rgb;
   c=mix(c,textureLod(skin,vec2(1.-t.x,v),0.).rgb,.5*sat(1.-min(u,1.-u)/.048));
   c=mix(c,vec3(.043,.229,.508),sat((.29-v)*5.));
   c=mix(c,distant,sat((v-.91)/.038));
   float l=max(0.,dot(n,sun));c+=vec3(1.,.844,.63)*(.25*pow(l,18.)+.38*pow(l,217.)+1.1*pow(l,4780.));
  }
 }else if(mode==3){
  float d=length(ray);
  c=texture(skin,st,-.6).rgb;
  vec3 turf=texture(grass,st*368.).rgb;
  vec3 stone=texture(rock,st*243.).rgb;
  vec2 oceanUV=vec2(91.,178.)*st;
  float w=texture(grass,oceanUV+clock*vec2(.003,.007)).g;
  float e=texture(rock,st*vec2(51.,88.)-clock*vec2(.004,.006)).g;
  if(c.b>c.r*1.68&&c.g>c.r*1.28){
    c=mix(c,sea,sat((.38-c.g)*5.8));
    c*=1.+(w+e-.75)*.37*sat(1.-d/8000.);
    c+=vec3(.014,.029,.054)*texture(noiseMap,st*4.85).r;
    vec3 pert=normalize(vec3(.114*(w-.43),1.,.128*(e-.41)));
    float light=max(0.,dot(reflect(n,pert),sunlight));
    c+=vec3(1.,.944,.78)*(.17*pow(light,38.)+1.24*pow(light,522.));
  }else{
    c*=1.+((c.g>c.r+.02?turf:stone)-vec3(.42))*.99*sat(1.-d/3700.);
  }
  float shade=texture(noiseMap,st*1.79+vec2(clock*.0016,0.)).r;
  c=mix(c,vec3(.018,.1,.24),.46*smoothstep(.32,.98,shade));
  c=mix(c,sea,smoothstep(.433,.499,max(abs(st.x-.5),abs(st.y-.5))));
  c=mist(c,d);
 }else if(mode==1||mode==2){
  vec4 v=texture(skin,st,-.5);
  if(v.a<.47)discard;
  c=v.rgb/max(.82,v.a);
  vec2 m=(st-vec2(.402,.081))*vec2(5.12,9.85);
  if(mode==1&&all(greaterThan(m,vec2(0)))&&all(lessThan(m,vec2(1)))&&c.b>c.r+.15&&c.b>c.g+.093)
    c=mix(c,texture(mirrorView,1.-m).rgb,.89);
  if(c.g<c.r*1.5)c*=lighting.x+lighting.y*(st.x-.5);
 }else if(mode==7||mode==8){
  vec4 t=texture(skin,st);c=t.rgb;a=t.a*color.r;
 }else if(mode==9){a=color.a;}
 else if(mode==13){
  vec3 norm=normalize(cross(dFdx(ray),dFdy(ray)));
  float sheen=pow(max(0.,dot(reflect(n,norm),sunlight)),19.);
  c*=lighting.x*(texture(skin,st,-.2).r+.204);
  c+=vec3(lighting.y/255.)+.22*sheen+vec3(.035,.05,.077)*pow(1.-abs(dot(n,norm)),4.);
 }else if(mode>=11)c*=texture(skin,st).rgb*1.25;
 else if(mode!=10)c=mist(c,length(ray));
 result=vec4(c,a);
}`
export function pipeline(gl,mem,textures,world){
 let pr=gl.createProgram()
 for(let [type,src] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
  let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s)
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
  gl.attachShader(pr,s)
 }
 gl.linkProgram(pr)
 if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr))
 gl.useProgram(pr)
 const U={}
 for(let key of 'skin grass rock noiseMap mirrorView matrix lens mode lighting clock height sunlight'.split(' '))U[key]=gl.getUniformLocation(pr,key)
 const G=gl.TEXTURE_2D,bind=t=>gl.bindTexture(G,t)
 function texture(w,h,p,wrap=false,mip=true){
  let t=gl.createTexture();bind(t)
  gl.texImage2D(G,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,p)
  for(let a of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(G,a,wrap?gl.REPEAT:gl.CLAMP_TO_EDGE)
  gl.texParameteri(G,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR)
  gl.texParameteri(G,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
  if(mip)gl.generateMipmap(G)
  return t
 }
 let tex=textures.map(({w,h,p},i)=>texture(w,h,new Uint8Array(mem,p,w*h*4),[4,5,6,13,14].includes(i)))
 let rear=texture(192,64,null,false,false),fb=gl.createFramebuffer()
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb)
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,G,rear,0)
 let dep=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,dep)
 gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,192,64)
 gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,dep)
 if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('mirror buffer')
 gl.bindFramebuffer(gl.FRAMEBUFFER,null)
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
   buffer(gl.ARRAY_BUFFER,new Uint8Array(raw))
   gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,4,gl.UNSIGNED_BYTE,true,24,20)
  }
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,idx?20:24,0)
  gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,idx?20:24,12)
  let m={vao,idx};cache.set(b,m);return m
 }
 let trans=false
 return {
 start(w,h,f,time,alt,reflect=false){
  gl.activeTexture(gl.TEXTURE4);bind(reflect?tex[0]:rear);gl.activeTexture(gl.TEXTURE0)
  gl.bindFramebuffer(gl.FRAMEBUFFER,reflect?fb:null)
  gl.viewport(0,0,w,h)
  gl.disable(gl.BLEND);trans=false;gl.depthMask(true)
  gl.clear(gl.DEPTH_BUFFER_BIT)
  gl.disable(gl.DEPTH_TEST)
  gl.uniform2f(U.lens,2*f/w,2*f/h)
  gl.uniformMatrix4fv(U.matrix,false,world)
  gl.uniform1i(U.mode,-1);gl.uniform1f(U.clock,time);gl.uniform1f(U.height,alt)
  let dot=i=>world[i]*.754+world[i+1]*.592-world[i+2]*.283
  gl.uniform3f(U.sunlight,dot(0),dot(4),dot(8))
  bind(tex[0]);gl.bindVertexArray(vaoSky);gl.drawArrays(gl.TRIANGLES,0,3)
  gl.enable(gl.DEPTH_TEST)
 },
 capture(){},
 draw(a,count,b,num,mode,light,hi){
  let m=cache.get(b)||mesh(a,count,b,num,mode)
  let alpha=mode>=7&&mode<=9
  if(alpha!==trans){trans=alpha;gl.depthMask(!alpha);if(alpha)gl.enable(gl.BLEND);else gl.disable(gl.BLEND)}
  gl.uniformMatrix4fv(U.matrix,false,world);gl.uniform1i(U.mode,mode);gl.uniform2f(U.lighting,light,hi)
  bind(tex[mode]||tex[0]);gl.bindVertexArray(m.vao)
  if(m.idx)gl.drawElements(gl.TRIANGLES,num*3,gl.UNSIGNED_INT,0)
  else gl.drawArrays(gl.TRIANGLES,0,num*3)
 }}
}
