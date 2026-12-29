// HDR scene target with multisample resolve, a compact bloom pyramid and a final highlight shoulder.
const quad=`#version 300 es
out vec2 uv;
void main(){
 vec2 v=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
 uv=v*.5+.5;gl_Position=vec4(v,0.,1.);
}`
const blur=`#version 300 es
precision highp float;
in vec2 uv;
uniform sampler2D src;
uniform vec2 texel;
uniform float cut;
out vec4 result;
void main(){
 vec3 c=(texture(src,uv+texel*vec2(-1,-1)).rgb+texture(src,uv+texel*vec2(1,-1)).rgb
        +texture(src,uv+texel*vec2(-1,1)).rgb+texture(src,uv+texel*vec2(1,1)).rgb)*.25;
 if(cut>0.)c=min(max(c-cut,0.),vec3(8.));
 result=vec4(c,1.);
}`
// Preserve the renderer's existing display-space grade while rolling off highlights above white.
const grade=`#version 300 es
precision highp float;
in vec2 uv;
uniform sampler2D src,glow;
uniform float strength;
out vec4 result;
vec3 shoulder(vec3 c){
 float peak=max(c.r,max(c.g,c.b));
 if(peak<=.8)return c;
 float top=1.-.04/(peak-.6);
 c*=top/peak;
 return mix(c,vec3(top),1.-1./(.15*(peak-top)+1.));
}
void main(){
 vec3 c=texture(src,uv).rgb+texture(glow,uv).rgb*strength;
 // Cool the shadows, keep sunlit whites warm and soften the corners.
 float l=dot(c,vec3(.2126,.7152,.0722));
 c=mix(vec3(l),c,.93);
 c=(c-.42)*1.12+.417;
 c+=mix(vec3(-.013,.004,.023),vec3(.022,.007,-.014),smoothstep(.18,.86,l));
 vec2 r=uv-.5;
 c=shoulder(max(c,vec3(.0)))*(1.-.26*dot(r,r));
 float noise=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 result=vec4(c+(noise-.5)/255.,1.);
}`
function program(gl,fs){
 const p=gl.createProgram()
 for(const [type,src] of [[gl.VERTEX_SHADER,quad],[gl.FRAGMENT_SHADER,fs]]){
  const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s)
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
  gl.attachShader(p,s)
 }
 gl.linkProgram(p)
 if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p))
 return p
}
export function postfx(gl){
 if(!gl.getExtension('EXT_color_buffer_float'))return null
 // Texture 7 belongs to the sky, 8 and 9 hold depth maps.
 const LEVELS=4,UNIT=10
 const down=program(gl,blur),out=program(gl,grade),vao=gl.createVertexArray()
 const loc=(p,n)=>gl.getUniformLocation(p,n)
 const U={src:loc(down,'src'),texel:loc(down,'texel'),cut:loc(down,'cut'),
  scene:loc(out,'src'),glow:loc(out,'glow'),strength:loc(out,'strength')}
 const samples=Math.max(1,Math.min(4,gl.getParameter(gl.MAX_SAMPLES)))
 let W=0,H=0,msaa,color,depth,resolved,mips=[]
 function target(w,h){
  const tex=gl.createTexture(),fb=gl.createFramebuffer()
  gl.activeTexture(gl.TEXTURE0+UNIT);gl.bindTexture(gl.TEXTURE_2D,tex)
  gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA16F,w,h)
  for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],
   [gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v)
  gl.bindFramebuffer(gl.FRAMEBUFFER,fb)
  gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0)
  return {tex,fb,w,h}
 }
 function drop(t){gl.deleteTexture(t.tex);gl.deleteFramebuffer(t.fb)}
 function resize(w,h){
  if(w===W&&h===H)return
  if(msaa){gl.deleteFramebuffer(msaa);gl.deleteRenderbuffer(color);gl.deleteRenderbuffer(depth);drop(resolved);mips.forEach(drop)}
  W=w;H=h
  msaa=gl.createFramebuffer();color=gl.createRenderbuffer();depth=gl.createRenderbuffer()
  gl.bindFramebuffer(gl.FRAMEBUFFER,msaa)
  gl.bindRenderbuffer(gl.RENDERBUFFER,color)
  gl.renderbufferStorageMultisample(gl.RENDERBUFFER,samples,gl.RGBA16F,w,h)
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,color)
  gl.bindRenderbuffer(gl.RENDERBUFFER,depth)
  gl.renderbufferStorageMultisample(gl.RENDERBUFFER,samples,gl.DEPTH_COMPONENT24,w,h)
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,depth)
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('HDR scene target')
  resolved=target(w,h)
  mips=Array.from({length:LEVELS},(_,i)=>target(Math.max(1,w>>(i+1)),Math.max(1,h>>(i+1))))
  gl.activeTexture(gl.TEXTURE0)
 }
 function pass(from,to,cut){
  gl.bindFramebuffer(gl.FRAMEBUFFER,to.fb);gl.viewport(0,0,to.w,to.h)
  gl.bindTexture(gl.TEXTURE_2D,from.tex)
  gl.uniform2f(U.texel,1/from.w,1/from.h);gl.uniform1f(U.cut,cut)
  gl.drawArrays(gl.TRIANGLES,0,3)
 }
 return {
  begin(w,h){resize(w,h);gl.bindFramebuffer(gl.FRAMEBUFFER,msaa)},
  end(bloom){
   gl.bindFramebuffer(gl.READ_FRAMEBUFFER,msaa);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,resolved.fb)
   gl.blitFramebuffer(0,0,W,H,0,0,W,H,gl.COLOR_BUFFER_BIT,gl.NEAREST)
   gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE)
   gl.bindVertexArray(vao);gl.activeTexture(gl.TEXTURE0+UNIT)
   if(bloom){
    gl.useProgram(down);gl.uniform1i(U.src,UNIT)
    pass(resolved,mips[0],.92)
    for(let i=1;i<LEVELS;i++)pass(mips[i-1],mips[i],0)
    gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE)
    for(let i=LEVELS-1;i>0;i--)pass(mips[i],mips[i-1],0)
    gl.disable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA)
   }
   gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H)
   gl.useProgram(out);gl.uniform1i(U.scene,UNIT);gl.uniform1i(U.glow,UNIT+1)
   gl.uniform1f(U.strength,bloom?.16:0)
   gl.activeTexture(gl.TEXTURE0+UNIT);gl.bindTexture(gl.TEXTURE_2D,resolved.tex)
   gl.activeTexture(gl.TEXTURE0+UNIT+1);gl.bindTexture(gl.TEXTURE_2D,mips[0].tex)
   gl.drawArrays(gl.TRIANGLES,0,3)
   gl.activeTexture(gl.TEXTURE0)
  }
 }
}
