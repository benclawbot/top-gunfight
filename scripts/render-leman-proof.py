"""Native GLES3 regression for the actual visual shader, on an intentionally mismatched tile surface.
Not a game screenshot: no streamed terrain is used.
Run EGL_PLATFORM=surfaceless python scripts/render-leman-proof.py output.png
"""
import ctypes as ct, json, subprocess, sys
from PIL import Image, ImageDraw
import numpy as np
from pathlib import Path
source=json.loads(subprocess.check_output(['node','--input-type=module','-e',
 "import {SKY_COMMON} from './src/cloud-volume.js';import {makeLemanWater,LEMAN_WATER_GLSL,decodeLemanMask,lemanMaskInfo} from './src/leman-water.js';console.log(JSON.stringify({glsl:SKY_COMMON+LEMAN_WATER_GLSL,slopes:Buffer.from(makeLemanWater().waves.image.data).toString('base64'),info:lemanMaskInfo,data:Buffer.from(decodeLemanMask()).toString('base64')}))"],text=True))
import base64
mask=base64.b64decode(source['data']);meta=source['info']
EGL=ct.CDLL('libEGL.so.1');GL=ct.CDLL('libGLESv2.so.2')
I=ct.c_int;U=ct.c_uint;P=ct.c_void_p;F=ct.c_float;S=ct.c_char_p;ptr=ct.POINTER
def bind(lib,name,r,*args):
    fn=getattr(lib,name);fn.restype=r;fn.argtypes=args;return fn
def E(name,r,*args):return bind(EGL,'egl'+name,r,*args)
def G(name,r,*args):return bind(GL,'gl'+name,r,*args)
W,H=1024,580
d=E('GetDisplay',P,P)(None);ma=I();mi=I()
assert d and E('Initialize',U,P,ptr(I),ptr(I))(d,ct.byref(ma),ct.byref(mi))
assert E('BindAPI',U,U)(0x30a0)
props=(I*13)(0x3033,1,0x3040,0x40,0x3024,8,0x3023,8,0x3022,8,0x3021,8,0x3038)
cfg=P();n=I();assert E('ChooseConfig',U,P,ptr(I),ptr(P),I,ptr(I))(d,props,ct.byref(cfg),1,ct.byref(n)) and n.value
surf=E('CreatePbufferSurface',P,P,P,ptr(I))(d,cfg,(I*5)(0x3057,W,0x3056,H,0x3038))
ctx=E('CreateContext',P,P,P,P,ptr(I))(d,cfg,None,(I*3)(0x3098,3,0x3038))
assert E('MakeCurrent',U,P,P,P,P)(d,surf,surf,ctx)
vert='''#version 300 es
out vec2 v;void main(){vec2 p=vec2(float(gl_VertexID&1),float(gl_VertexID>>1));v=p;gl_Position=vec4(p*2.-1.,0.,1.);}'''
frag='''#version 300 es
precision highp float;
in vec2 v;out vec4 outColor;uniform int variant;
'''+source['glsl']+'''
void main(){
 vec2 uv=v;vec2 pt=lemanBounds.xy+uv*lemanBounds.zw;
 float mask=texture(lemanMask,uv).r;
 // Deliberately discontinuous imagery to expose any tile seam.
 float tile=mod(floor(uv.x*9.)+floor(uv.y*6.),2.);
 vec3 land=vec3(.104,.145,.078)*(1.+.05*sin(uv.x*63.)*cos(uv.y*54.));
 vec3 a=mix(vec3(.017,.073,.12),vec3(.085,.12,.16),tile);
 vec3 b=mix(vec3(.15,.026,.025),vec3(.04,.28,.055),tile);
 vec3 base=mix(land,variant==2?b:a,step(.5,mask));
 vec3 ws=vec3(pt.x,0.,pt.y);
 vec3 eye=vec3(pt.x,4000.,pt.y-4000.);
 vec3 color=variant==0?base:lemanWaterColor(base,ws,eye);
 outColor=vec4(pow(max(color,vec3(0.)),vec3(1./2.2)),1.);
}'''
p=G('CreateProgram',U)()
for kind,src in [(0x8b31,vert),(0x8b30,frag)]:
    sh=G('CreateShader',U,U)(kind);val=S(src.encode());G('ShaderSource',None,U,I,ptr(S),P)(sh,1,ct.byref(val),None);G('CompileShader',None,U)(sh)
    ok=I();G('GetShaderiv',None,U,U,ptr(I))(sh,0x8b81,ct.byref(ok))
    if not ok.value:
        log=ct.create_string_buffer(8192);G('GetShaderInfoLog',None,U,I,P,P)(sh,8192,None,log);raise RuntimeError(log.value)
    G('AttachShader',None,U,U)(p,sh)
G('LinkProgram',None,U)(p);ok=I();G('GetProgramiv',None,U,U,ptr(I))(p,0x8b82,ct.byref(ok));assert ok.value
G('UseProgram',None,U)(p);loc=G('GetUniformLocation',I,U,S)
texture=U();G('GenTextures',None,I,ptr(U))(1,ct.byref(texture));G('BindTexture',None,U,U)(0x0de1,texture)
for attr,val in [(0x2800,0x2601),(0x2801,0x2703),(0x2802,0x812f),(0x2803,0x812f)]:G('TexParameteri',None,U,U,I)(0x0de1,attr,val)
G('PixelStorei',None,U,I)(0xcf5,1)
G('TexImage2D',None,U,I,I,I,I,I,U,U,P)(0x0de1,0,0x8229,meta['width'],meta['height'],0,0x1903,0x1401,mask)
G('GenerateMipmap',None,U)(0x0de1)
G('Uniform1i',None,I,I)(loc(p,b'lemanMask'),0);G('Uniform4f',None,I,F,F,F,F)(loc(p,b'lemanBounds'),*meta['bounds'])
for unit,name,w,h,data,fmt,channels in [
    (1,b'lemanSlopes',256,256,base64.b64decode(source['slopes']),0x822b,0x8227),
    (2,b'lemanSky',1,1,bytes([60]),0x8229,0x1903)]:
    G('ActiveTexture',None,U)(0x84c0+unit)
    tex=U();G('GenTextures',None,I,ptr(U))(1,ct.byref(tex));G('BindTexture',None,U,U)(0x0de1,tex)
    G('TexImage2D',None,U,I,I,I,I,I,U,U,P)(0x0de1,0,fmt,w,h,0,channels,0x1401,data)
    G('GenerateMipmap',None,U)(0x0de1)
    G('Uniform1i',None,I,I)(loc(p,name),unit)
G('Uniform1f',None,I,F)(loc(p,b'lemanTime'),0.);G('Viewport',None,I,I,I,I)(0,0,W,H)
def render(variant):
    G('Uniform1i',None,I,I)(loc(p,b'variant'),variant)
    G('DrawArrays',None,U,I,I)(0x5,0,4);arr=np.zeros((H,W,4),np.uint8)
    G('ReadPixels',None,I,I,I,I,U,U,P)(0,0,W,H,0x1908,0x1401,arr.ctypes.data)
    assert G('GetError',U)()==0
    return arr[:,:,:3].copy()
before,after,forced=map(render,[0,1,2])
# Downsample mask in the same orientation. Exclude narrow shoreline blend.
maskImg=Image.frombytes('L',(meta['width'],meta['height']),mask)
m=np.array(maskImg.resize((W,H),Image.Resampling.BILINEAR))
from PIL import ImageFilter
deep=np.array(Image.fromarray(m).filter(ImageFilter.MinFilter(7)))>253
land=np.array(Image.fromarray(m).filter(ImageFilter.MaxFilter(7)))<2
assert deep.sum()>100000 and land.sum()>100000
# Mesa's interpolated edge can differ by one RGB code at one nominally
# deep texel even on the original shader. Preserve that baseline tolerance.
delta=np.max(np.abs(after[deep].astype(np.int16)-forced[deep].astype(np.int16)),axis=1)
assert delta.max()<=1 and np.count_nonzero(delta)<=1,'deep water depends on imagery tile'
assert np.array_equal(before[land],after[land]),'land changed'
# Orient north up, west left.
canvas=Image.new('RGB',(W,2*H+70),(12,21,28))
for idx,(arr,label) in enumerate([(before,'BEFORE — deliberately mismatched imagery tiles'),(after,'AFTER — actual geographically registered water shader')]):
    y=idx*(H+35);ImageDraw.Draw(canvas).text((14,y+10),label,fill='white')
    canvas.paste(Image.fromarray(arr[::-1,::-1]),(0,y+35))
canvas.save(Path(sys.argv[1]))
print('GPU:',G('GetString',S,U)(0x1f01).decode())
print(f'{deep.sum()} deep-water pixels agree (at most one single-code difference) on different tile colors; {land.sum()} land pixels unchanged; no GL errors')
