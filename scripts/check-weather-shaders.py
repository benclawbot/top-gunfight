"""Compile the exact GLSL ES weather programs using an optional EGL/GLES3 driver.
This checks graphics programs only; no game simulation is started.
Run: EGL_PLATFORM=surfaceless python3 scripts/check-weather-shaders.py
"""
from ctypes import CDLL, CFUNCTYPE, c_float, POINTER, byref, c_char_p, c_int, c_uint, c_void_p, create_string_buffer
from pathlib import Path
import json, re, subprocess
visual=json.loads(subprocess.check_output(["node","--input-type=module","-e","import {cloudVS,cloudFS,SKY_COMMON} from './src/cloud-volume.js';console.log(JSON.stringify({cloudVS,cloudFS,SKY_COMMON}));"],text=True))

egl = CDLL("libEGL.so.1")
gl = CDLL("libGLESv2.so.2")

def bind(lib, name, restype, *argtypes):
    f = getattr(lib, name)
    f.restype, f.argtypes = restype, argtypes
    return f

P, I, U = c_void_p, c_int, c_uint
display = bind(egl, "eglGetDisplay", P, P)(None)
initialize = bind(egl, "eglInitialize", U, P, POINTER(I), POINTER(I))
major, minor = I(), I()
assert display and initialize(display, byref(major), byref(minor)), "EGL display unavailable"
assert bind(egl, "eglBindAPI", U, U)(0x30A0)
attrs = (I*13)(0x3033, 1, 0x3040, 0x0040, 0x3024, 8, 0x3023, 8, 0x3022, 8, 0x3021, 8, 0x3038)
cfg, n = P(), I()
assert bind(egl, "eglChooseConfig", U, P, POINTER(I), POINTER(P), I, POINTER(I))(display, attrs, byref(cfg), 1, byref(n)) and n.value
surface = bind(egl, "eglCreatePbufferSurface", P, P, P, POINTER(I))(display, cfg, (I*5)(0x3057,32,0x3056,32,0x3038))
ctx = bind(egl, "eglCreateContext", P, P, P, P, POINTER(I))(display,cfg,None,(I*3)(0x3098,3,0x3038))
assert surface and ctx and bind(egl,"eglMakeCurrent",U,P,P,P,P)(display,surface,surface,ctx)
create = bind(gl,"glCreateShader",U,U)
source = bind(gl,"glShaderSource",None,U,I,POINTER(c_char_p),POINTER(I))
compile = bind(gl,"glCompileShader",None,U)
getiv = bind(gl,"glGetShaderiv",None,U,U,POINTER(I))
info = bind(gl,"glGetShaderInfoLog",None,U,I,POINTER(I),P)
newprog = bind(gl,"glCreateProgram",U)
attach = bind(gl,"glAttachShader",None,U,U)
link = bind(gl,"glLinkProgram",None,U)
getprog = bind(gl,"glGetProgramiv",None,U,U,POINTER(I))
proginfo = bind(gl,"glGetProgramInfoLog",None,U,I,POINTER(I),P)
def check(path,vertex,fragment):
    text=Path(path).read_text()
    program=newprog()
    for name,kind in [(vertex,0x8B31),(fragment,0x8B30)]:
        if name in ("cloudVS","cloudFS"):
            code="#version 300 es\n"+visual[name]
        else:
            code=re.search(r"const "+name+r"=`(.*?)`",text,re.S)[1].replace("${SKY_COMMON}",visual["SKY_COMMON"])
        src=code.encode()
        shader=create(kind); pointer=c_char_p(src)
        source(shader,1,byref(pointer),None);compile(shader)
        ok=I();getiv(shader,0x8B81,byref(ok))
        if not ok.value:
            b=create_string_buffer(4096);info(shader,4096,None,b)
            raise AssertionError(name+": "+b.value.decode())
        attach(program,shader)
    link(program);ok=I();getprog(program,0x8B82,byref(ok))
    if not ok.value:
        b=create_string_buffer(4096);proginfo(program,4096,None,b)
        raise AssertionError(b.value.decode())
    print(f"{vertex}/{fragment}: compiled and linked")
check("src/cloud-volume.js","cloudVS","cloudFS")
check("src/weather.js","rainVS","rainFS")
check("src/gpu.js","vs","fs")

# Native offscreen test of the exact visual scenery cutoff function.
scenery=json.loads(subprocess.check_output(["node","--input-type=module","-e",
    "import {sceneryDistanceGLSL,sceneryRanges} from './src/swiss-scenery.js';console.log(JSON.stringify([sceneryDistanceGLSL(false),sceneryDistanceGLSL(true),sceneryRanges]));"],text=True))
bind(gl,'glViewport',None,I,I,I,I)(0,0,32,32)
use=bind(gl,'glUseProgram',None,U);draw=bind(gl,'glDrawArrays',None,U,I,I)
clearcolor=bind(gl,'glClearColor',None,c_float,c_float,c_float,c_float)
clear=bind(gl,'glClear',None,U)
read=bind(gl,'glReadPixels',None,I,I,I,I,U,U,P)
loc=bind(gl,'glGetUniformLocation',I,U,c_char_p)
u1=bind(gl,'glUniform1f',None,I,c_float)
for label,fn,lim in [('building',scenery[0],scenery[2]['building']),('vegetation',scenery[1],scenery[2]['vegetation'])]:
    v='#version 300 es\nvoid main(){vec2 p=vec2(float(gl_VertexID&1),float(gl_VertexID>>1));gl_Position=vec4(p*2.-1.,0.,1.);}'
    f='''#version 300 es
precision highp float;
uniform float testDistance;out vec4 result;
float randCell(vec2 p){vec3 h=fract(p.xyx*vec3(.1031,.103,.0973));h+=dot(h,h.yzx+33.33);return fract((h.x+h.y)*h.z);}
void main(){vec3 worldPoint=vec3(testDistance,0.,0.);vec3 cameraPosition=vec3(0.);'''+fn+'\nresult=vec4(1.);}'
    program=newprog()
    for code,kind in [(v,0x8B31),(f,0x8B30)]:
        shader=create(kind);pointer=c_char_p(code.encode());source(shader,1,byref(pointer),None);compile(shader)
        ok=I();getiv(shader,0x8B81,byref(ok))
        if not ok.value:
            b=create_string_buffer(4096);info(shader,4096,None,b);raise AssertionError(b.value.decode())
        attach(program,shader)
    link(program);ok=I();getprog(program,0x8B82,byref(ok));assert ok.value
    use(program);pixels=[]
    for distance in [lim[0]-100,(lim[0]+lim[1])/2,lim[1]+100]:
        clearcolor(0,0,0,1);clear(0x4000);u1(loc(program,b'testDistance'),distance);draw(5,0,4)
        buf=create_string_buffer(32*32*4);read(0,0,32,32,0x1908,0x1401,buf)
        pixels.append(sum(1 for i in range(0,len(buf.raw),4) if buf.raw[i]>127))
    assert pixels[0]==1024 and 360<pixels[1]<680 and pixels[2]==0,pixels
    print(f"{label} distance fade: near/mid/far {pixels}")
# Exact cosmetic mist point shader, with Three's WebGL2-style preamble and
# resolved stock chunks. Compile both conventional and logarithmic depth.
mist=json.loads(subprocess.check_output(['node','--input-type=module','-e', '''import * as T from 'three';import {sceneMist} from './src/scene-mist.js';const group=new T.Group();sceneMist(group);const m=group.children[0].material;const expand=s=>s.replace(/#include <(\\w+)>/g,(_,k)=>expand(T.ShaderChunk[k]));console.log(JSON.stringify([expand(m.vertexShader),expand(m.fragmentShader)]))'''],text=True))
for depth in [False,True]:
    program=newprog()
    for n,kind in [(0,0x8B31),(1,0x8B30)]:
        prefix='#version 300 es\nprecision highp float;\nprecision highp int;\n'+('#define USE_LOGDEPTHBUF\n' if depth else '')
        prefix+=('#define attribute in\n#define varying out\nuniform mat4 projectionMatrix;uniform mat4 modelViewMatrix;in vec3 position;\n' if n==0 else '#define varying in\nout highp vec4 pc_fragColor;\n#define gl_FragColor pc_fragColor\n')
        code=prefix+mist[n];shader=create(kind);pointer=c_char_p(code.encode());source(shader,1,byref(pointer),None);compile(shader)
        ok=I();getiv(shader,0x8B81,byref(ok))
        if not ok.value:
            b=create_string_buffer(4096);info(shader,4096,None,b);raise AssertionError(b.value.decode())
        attach(program,shader)
    link(program);ok=I();getprog(program,0x8B82,byref(ok));assert ok.value
    print('Cosmetic mist shader linked, log depth:',depth)
