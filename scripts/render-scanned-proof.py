"""Native GLES3 art fixture for the actual scanned-surface GLSL.
This is cosmetic terrain/material sampling on synthetic surfaces, not gameplay.
"""
import ctypes as ct, json, subprocess, sys, gzip
from PIL import Image, ImageDraw, ImageFont
import numpy as np
from pathlib import Path
shader=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {SCANNED_GLSL} from './src/scanned-scenery.js'; console.log(JSON.stringify(SCANNED_GLSL))"],text=True))
EGL=ct.CDLL('libEGL.so.1');GL=ct.CDLL('libGLESv2.so.2')
I=ct.c_int;U=ct.c_uint;P=ct.c_void_p;F=ct.c_float;S=ct.c_char_p;ptr=ct.POINTER
def bind(lib,name,r,*args):
 fn=getattr(lib,name);fn.restype=r;fn.argtypes=args;return fn
def E(name,r,*args):return bind(EGL,'egl'+name,r,*args)
def G(name,r,*args):return bind(GL,'gl'+name,r,*args)
W,H=960,600
d=E('GetDisplay',P,P)(None);ma=I();mi=I()
assert d and E('Initialize',U,P,ptr(I),ptr(I))(d,ct.byref(ma),ct.byref(mi))
assert E('BindAPI',U,U)(0x30a0)
props=(I*13)(0x3033,1,0x3040,0x40,0x3024,8,0x3023,8,0x3022,8,0x3021,8,0x3038)
cfg=P();n=I();assert E('ChooseConfig',U,P,ptr(I),ptr(P),I,ptr(I))(d,props,ct.byref(cfg),1,ct.byref(n)) and n.value
surf=E('CreatePbufferSurface',P,P,P,ptr(I))(d,cfg,(I*5)(0x3057,W,0x3056,H,0x3038))
ctx=E('CreateContext',P,P,P,P,ptr(I))(d,cfg,None,(I*3)(0x3098,3,0x3038))
assert E('MakeCurrent',U,P,P,P,P)(d,surf,surf,ctx)
vert="""#version 300 es
out vec2 v;void main(){vec2 p=vec2(float(gl_VertexID&1),float(gl_VertexID>>1));v=p;gl_Position=vec4(p*2.-1.,0.,1.);}"""
frag="""#version 300 es
precision highp float;
in vec2 v;out vec4 outColor;uniform float sizeMeters;
"""+shader+"""
void main(){
 // Identical virtual terrain base and material samples; top half ground,
 // bottom-left plaster, bottom-right clay. No real location represented.
 vec2 u=vec2(v.x*2.,v.y*2.);
 vec3 c;
 if(v.y>=.5){
  vec2 coord=v*sizeMeters; float h=sin(coord.x*.45)+cos(coord.y*.7);
  vec3 p=vec3(coord.x,h,coord.y);
  vec3 base=mix(vec3(.135,.17,.084),vec3(.23,.19,.12),.5+.5*sin(coord.x*.24)*cos(coord.y*.25));
  c=scannedGround(base,p);
 }else{
  vec2 uv=vec2(fract(u.x),u.y)*sizeMeters*.5;
  float footprint=max(length(dFdx(uv)),length(dFdy(uv)));
  if(v.x<.5){
    vec3 base=vec3(.47,.43,.36);
    vec2 f=fract(uv/vec2(3.45,3.12))-.5;
    float win=(1.-smoothstep(.24,.28,abs(f.x)))*(1.-smoothstep(.27,.31,abs(f.y)));
    c=mix(base*scanDetail(uv/2.3,2.,scanWeight(footprint,.18,1.15)),vec3(.035,.062,.085),win);
  }else{
    c=vec3(.31,.105,.053)*scanDetail(uv/2.,3.,scanWeight(footprint,.20,1.15));
  }
 }
 outColor=vec4(pow(max(c,vec3(0.)),vec3(1./2.2)),1.);
}"""
p=G('CreateProgram',U)()
for kind,src in [(0x8b31,vert),(0x8b30,frag)]:
 sh=G('CreateShader',U,U)(kind);val=S(src.encode());G('ShaderSource',None,U,I,ptr(S),P)(sh,1,ct.byref(val),None);G('CompileShader',None,U)(sh)
 ok=I();G('GetShaderiv',None,U,U,ptr(I))(sh,0x8b81,ct.byref(ok))
 if not ok.value:
  log=ct.create_string_buffer(8192);G('GetShaderInfoLog',None,U,I,P,P)(sh,8192,None,log);raise RuntimeError(log.value)
 G('AttachShader',None,U,U)(p,sh)
G('LinkProgram',None,U)(p);ok=I();G('GetProgramiv',None,U,U,ptr(I))(p,0x8b82,ct.byref(ok));assert ok.value
G('UseProgram',None,U)(p);loc=G('GetUniformLocation',I,U,S)
texture=U();G('GenTextures',None,I,ptr(U))(1,ct.byref(texture));G('BindTexture',None,U,U)(0x8c1a,texture)
for attr,val in [(0x2800,0x2601),(0x2801,0x2703),(0x2802,0x2901),(0x2803,0x2901)]:G('TexParameteri',None,U,U,I)(0x8c1a,attr,val)
raw=b''.join(gzip.decompress(Path(f'public/scenery/scanned-{i}.rgba.gz').read_bytes()) for i in range(4))
assert len(raw)==512*512*4*4
G('TexImage3D',None,U,I,I,I,I,I,I,U,U,P)(0x8c1a,0,0x8058,512,512,4,0,0x1908,0x1401,raw)
G('GenerateMipmap',None,U)(0x8c1a)
G('Uniform1i',None,I,I)(loc(p,b'scannedSurfaces'),0);G('Viewport',None,I,I,I,I)(0,0,W,H)
def render(strength,size):
 G('Uniform1f',None,I,F)(loc(p,b'scannedStrength'),strength);G('Uniform1f',None,I,F)(loc(p,b'sizeMeters'),size)
 G('DrawArrays',None,U,I,I)(0x5,0,4)
 a=np.zeros((H,W,4),np.uint8);G('ReadPixels',None,I,I,I,I,U,U,P)(0,0,W,H,0x1908,0x1401,a.ctypes.data)
 assert G('GetError',U)()==0
 return a[:,:,:3].copy()
before,after=render(0,12),render(1,12)
far0,far1=render(0,4800),render(1,4800)
assert np.array_equal(far0,far1),'distant surfaces changed'
assert np.mean(np.abs(before.astype(float)-after))>1,'detail not sampled'
canvas=Image.new('RGB',(W*2+25, H+110),(15,23,28));draw=ImageDraw.Draw(canvas)
font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',22)
draw.text((12,8),'Mote-inspired terrain and architectural detail | native shader fixture',font=font,fill='white')
for i,(a,label) in enumerate([(before,'Before — procedural base'),(after,'After — CC0 scanned microdetail')]):
 x=i*(W+25);draw.text((x+8,45),label,font=font,fill=(190,222,216));canvas.paste(Image.fromarray(a[::-1]),(x,83))
canvas.save(sys.argv[1])
print('Renderer:',G('GetString',S,U)(0x1f01).decode())
print('Mean absolute near RGB change:',round(float(np.mean(np.abs(before.astype(float)-after))),3),'far RGB exact parity')
