"""Render the exact production density field, GLSL and Swiss adapter's uniforms in an EGL pbuffer.
The background is the production calibrated sky above the horizon; below it is a neutral deep-blue
test surface with NO terrain. This is a renderer test scene, not a gameplay screenshot or FPS benchmark.
Usage: node scripts/render-cloud-proof.mjs /tmp/cloud-proof
       EGL_PLATFORM=surfaceless python scripts/render-cloud-proof.py /tmp/cloud-proof dist/sky.png
"""
import ctypes as ct, json, os, sys, math
from pathlib import Path
from PIL import Image
import numpy as np
dir=Path(sys.argv[1]);panorama=sys.argv[2]
data=json.loads((dir/'uniforms.json').read_text());pix=(dir/'density.rg8').read_bytes()
egl=ct.CDLL('libEGL.so.1');gl=ct.CDLL('libGLESv2.so.2')
I=ct.c_int;U=ct.c_uint;V=ct.c_void_p;F=ct.c_float;S=ct.c_char_p;P=ct.POINTER
def bind(lib,name,r,*arg):
 f=getattr(lib,name);f.restype=r;f.argtypes=arg;return f
def G(name,r,*arg): return bind(gl,'gl'+name,r,*arg)
def E(name,r,*arg): return bind(egl,'egl'+name,r,*arg)
di=E('GetDisplay',V,V)(None);ma=I();mi=I()
assert di and E('Initialize',U,V,P(I),P(I))(di,ct.byref(ma),ct.byref(mi));assert E('BindAPI',U,U)(0x30a0)
at=(I*15)(0x3033,1,0x3040,0x40,0x3024,8,0x3023,8,0x3022,8,0x3021,8,0x3025,24,0x3038)
cfg=V();n=I();assert E('ChooseConfig',U,V,P(I),P(V),I,P(I))(di,at,ct.byref(cfg),1,ct.byref(n)) and n.value
wmax=max(x['w'] for x in data['views'].values());hmax=max(x['h'] for x in data['views'].values())
sur=E('CreatePbufferSurface',V,V,V,P(I))(di,cfg,(I*5)(0x3057,wmax,0x3056,hmax,0x3038))
co=E('CreateContext',V,V,V,V,P(I))(di,cfg,None,(I*3)(0x3098,3,0x3038))
assert E('MakeCurrent',U,V,V,V,V)(di,sur,sur,co)
def program(v,f):
 p=G('CreateProgram',U)();
 for st,src in [(0x8b31,v),(0x8b30,f)]:
  s=G('CreateShader',U,U)(st);ss=S(('#version 300 es\n'+src).encode())
  G('ShaderSource',None,U,I,P(S),P(I))(s,1,ct.byref(ss),None);G('CompileShader',None,U)(s)
  ok=I();G('GetShaderiv',None,U,U,P(I))(s,0x8b81,ct.byref(ok))
  if not ok.value:
   b=ct.create_string_buffer(4096);G('GetShaderInfoLog',None,U,I,P(I),V)(s,4096,None,b);raise ValueError(b.value)
  G('AttachShader',None,U,U)(p,s)
 G('LinkProgram',None,U)(p);ok=I();G('GetProgramiv',None,U,U,P(I))(p,0x8b82,ct.byref(ok));assert ok.value
 return p
cloud=program(data['cloudVS'],data['cloudFS'])
skyfs='''precision highp float;in vec3 direction;uniform sampler2D skyMap;uniform float altitude;
uniform vec3 eye;out vec4 result;'''+data['sky']+data['shadow']+'''
void main(){vec3 n=normalize(direction);vec3 c=visualSky(n,skyMap,altitude);
if(n.y<0.){vec3 ws=eye+n*(-eye.y/n.y); c=mix(vec3(.070,.300,.530)*weatherGroundShade(ws),visualHorizon(n),exp(n.y*11.));}
result=vec4(c,1.);}
'''
bg=program(data['cloudVS'],skyfs)
bindtex=G('BindTexture',None,U,U);tp=G('TexParameteri',None,U,U,I);active=G('ActiveTexture',None,U)
def inittex(id,target):
 active(0x84c0+id);t=U();G('GenTextures',None,I,P(U))(1,ct.byref(t));bindtex(target,t)
 for a in (0x2800,0x2801):tp(target,a,0x2601)
 for a in ((0x2802,0x2803,0x8072) if target==0x806f else (0x2802,0x2803)):tp(target,a,0x812f)
 return t.value
inittex(1,0x806f);G('PixelStorei',None,U,I)(0xcf5,1)
G('TexImage3D',None,U,I,I,I,I,I,I,U,U,V)(0x806f,0,0x822b,72,36,216,0,0x8227,0x1401,pix)
img=Image.open(panorama).convert('RGB');inittex(0,0x0de1)
G('TexImage2D',None,U,I,I,I,I,I,U,U,V)(0xde1,0,0x8051,*img.size,0,0x1907,0x1401,img.tobytes())
shadowTex=inittex(2,0xde1)
use=G('UseProgram',None,U);loc=G('GetUniformLocation',I,U,S);draw=G('DrawArrays',None,U,I,I)
disable=G('Disable',None,U);enable=G('Enable',None,U)
def v(p,name,*x):
 n=len(x); G('Uniform%df'%n,None,I,*([F]*n))(loc(p,name.encode()),*x)
def i(p,name,x):G('Uniform1i',None,I,I)(loc(p,name.encode()),x)
def mat(p,x): G('UniformMatrix3fv',None,I,I,ct.c_ubyte,P(F))(loc(p,b'toWorld'),1,0,(F*9)(*x))
def capture(w,h):
 img=np.zeros((h,w,4),np.uint8);G('ReadPixels',None,I,I,I,I,U,U,V)(0,0,w,h,0x1908,0x1401,img.ctypes.data);return img[::-1,:,:3].copy()
summary={}
for name,view in data['views'].items():
 w,h=view['w'],view['h'];G('Viewport',None,I,I,I,I)(0,0,w,h)
 disable(0x0b71);disable(0x0be2);G('ClearColor',None,F,F,F,F)(0,0,0,1);G('Clear',None,U)(0x4000|0x100)
 use(bg);mat(bg,view['basis']);v(bg,'lens',*view['lens']);v(bg,'rect',-1,-1,1,1);i(bg,'skyMap',0);v(bg,'altitude',view['eye'][1]);draw(5,0,4)
 active(0x84c2);bindtex(0xde1,shadowTex);G('TexImage2D',None,U,I,I,I,I,I,U,U,V)(0xde1,0,0x8229,512,512,0,0x1903,0x1401,(dir/(name+'.r8')).read_bytes())
 i(bg,'weatherShadowMap',2);v(bg,'weatherPage',*view['page']);v(bg,'eye',*view['eye']);draw(5,0,4)
 before=capture(w,h);use(cloud);mat(cloud,view['basis']);v(cloud,'lens',*view['lens']);i(cloud,'volume',1)
 enable(0x0be2);G('BlendFunc',None,U,U)(0x0302,0x0303);enable(0xb71);G('DepthMask',None,ct.c_ubyte)(0)
 for sub in view['cells']:
  for k,n in [('rect','rect'),('cloud','cloud'),('style','style'),('depth','depthCodec')]: v(cloud,n,*sub[k])
  draw(5,0,4)
 result=capture(w,h);Image.fromarray(result).save(dir/(name+'.png'));diff=np.max(abs(result.astype(float)-before),axis=2)
 summary[name]={'visible_volumes':view['count'],'changed_pixels_pct':round((diff>3).mean()*100,2),'p99_delta':float(np.percentile(diff,99))}
 assert summary[name]['changed_pixels_pct']>.3,name
 G('DepthMask',None,ct.c_ubyte)(1);assert G('GetError',U)()==0
print('Renderer:',G('GetString',S,U)(0x1f01).decode());print(json.dumps(summary,indent=2));(dir/'render.json').write_text(json.dumps(summary,indent=2))
