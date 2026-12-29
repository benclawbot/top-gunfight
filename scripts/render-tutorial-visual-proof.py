"""Render identical fictional-island terrain/lighting views with baseline and revised GLSL.
Actual shipped height grid and image textures; does not start flight or measure hardware FPS.
Usage: EGL_PLATFORM=surfaceless python scripts/render-tutorial-visual-proof.py <base-shader-dir> <output>
"""
from pathlib import Path
import ctypes as ct, math, re, subprocess, json, sys, base64
import numpy as np
from PIL import Image, ImageDraw
EGL=ct.CDLL('libEGL.so.1'); GL=ct.CDLL('libGLESv2.so.2')
I,U,P,F,S=ct.c_int,ct.c_uint,ct.c_void_p,ct.c_float,ct.c_char_p
ptr=ct.POINTER
def bind(lib,name,r,*args):
    fn=getattr(lib,name);fn.restype=r;fn.argtypes=args;return fn
def E(name,r,*args):return bind(EGL,'egl'+name,r,*args)
def G(name,r,*args):return bind(GL,'gl'+name,r,*args)
W,H=840,472
d=E('GetDisplay',P,P)(None);ma=I();mi=I()
assert d and E('Initialize',U,P,ptr(I),ptr(I))(d,ct.byref(ma),ct.byref(mi))
assert E('BindAPI',U,U)(0x30a0)
props=(I*15)(0x3033,1,0x3040,0x40,0x3024,8,0x3023,8,0x3022,8,0x3025,24,0x3038)
cfg=P();n=I();assert E('ChooseConfig',U,P,ptr(I),ptr(P),I,ptr(I))(d,props,ct.byref(cfg),1,ct.byref(n)) and n.value
surface=E('CreatePbufferSurface',P,P,P,ptr(I))(d,cfg,(I*5)(0x3057,W,0x3056,H,0x3038))
ctx=E('CreateContext',P,P,P,P,ptr(I))(d,cfg,None,(I*3)(0x3098,3,0x3038))
assert E('MakeCurrent',U,P,P,P,P)(d,surface,surface,ctx)
def shader_program(folder):
    g=(folder/'gpu.js').read_text()
    cloud=(folder/'cloud-volume.js').read_text()
    sky=re.search(r'export const SKY_COMMON = `(.*?)`',cloud,re.S)[1]
    p=G('CreateProgram',U)()
    for kind,name in [(0x8b31,'vs'),(0x8b30,'fs')]:
        src=re.search('const '+name+r'=`(.*?)`',g,re.S)[1].replace('${SKY_COMMON}',sky)
        sh=G('CreateShader',U,U)(kind);a=S(src.encode())
        G('ShaderSource',None,U,I,ptr(S),P)(sh,1,ct.byref(a),None);G('CompileShader',None,U)(sh)
        ok=I();G('GetShaderiv',None,U,U,ptr(I))(sh,0x8b81,ct.byref(ok))
        if not ok.value:
            b=ct.create_string_buffer(8192);G('GetShaderInfoLog',None,U,I,P,P)(sh,8192,None,b);raise RuntimeError(b.value)
        G('AttachShader',None,U,U)(p,sh)
    G('LinkProgram',None,U)(p);ok=I();G('GetProgramiv',None,U,U,ptr(I))(p,0x8b82,ct.byref(ok));assert ok.value
    return p
def texture(unit,img,repeat=False):
    G('ActiveTexture',None,U)(0x84c0+unit);tex=U();G('GenTextures',None,I,ptr(U))(1,ct.byref(tex));G('BindTexture',None,U,U)(0x0de1,tex)
    img=img.convert('RGBA')
    G('TexImage2D',None,U,I,I,I,I,I,U,U,P)(0x0de1,0,0x8058,*img.size,0,0x1908,0x1401,img.tobytes())
    for a,v in [(0x2800,0x2601),(0x2801,0x2703),(0x2802,0x2901 if repeat else 0x812f),(0x2803,0x2901 if repeat else 0x812f)]:G('TexParameteri',None,U,U,I)(0x0de1,a,v)
    G('GenerateMipmap',None,U)(0x0de1)
# Extract the exact noise generation block, not unrelated game state.
noise=subprocess.check_output(['node','--input-type=module','-e',"""import fs from 'node:fs';import {random,sat,blend} from './src/sim.js';import {rgb} from './src/art.js';let gen=fs.readFileSync('src/view.js','utf8').split('function gen(r){')[1].split(' make(14,')[0];const b=new ArrayBuffer(512*512*4),r={memory:{buffer:b},texture(){return 0}};const frac=v=>v-Math.floor(v);eval('(function(r){'+gen+'})')(r);process.stdout.write(Buffer.from(b));"""])
assert len(noise)==512*512*4
for u,name in [(0,'albedo.webp'),(1,'grass.jpg'),(2,'rock.jpg'),(6,'sky.png')]:texture(u,Image.open('dist/'+name),u in (1,2))
texture(3,Image.frombytes('RGBA',(512,512),noise),True)
weather=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {makeWeather} from './src/weather.js';const w=makeWeather();console.log(JSON.stringify({pixels:Buffer.from(w.pixels).toString('base64'),shade:Buffer.from(w.shade).toString('base64'),size:w.size}));"],text=True))
texture(5,Image.frombytes('L',(weather['size'],weather['size']),base64.b64decode(weather['shade'])))
G('ActiveTexture',None,U)(0x84c0+15);vol=U();G('GenTextures',None,I,ptr(U))(1,ct.byref(vol));G('BindTexture',None,U,U)(0x806f,vol)
for a,v in [(0x2800,0x2601),(0x2801,0x2601),(0x2802,0x812f),(0x2803,0x812f),(0x8072,0x812f)]:G('TexParameteri',None,U,U,I)(0x806f,a,v)
G('TexImage3D',None,U,I,I,I,I,I,I,U,U,P)(0x806f,0,0x822b,72,36,216,0,0x8227,0x1401,base64.b64decode(weather['pixels']))
G('ActiveTexture',None,U)(0x84c0+14);waveTex=U();G('GenTextures',None,I,ptr(U))(1,ct.byref(waveTex));G('BindTexture',None,U,U)(0x806f,waveTex)
waveBytes=Path('dist/ocean-spectral.bin').read_bytes();assert len(waveBytes)==48*48*32*3
G('PixelStorei',None,U,I)(0xcf5,1)
G('TexImage3D',None,U,I,I,I,I,I,I,U,U,P)(0x806f,0,0x8051,48,48,32,0,0x1907,0x1401,waveBytes)
G('PixelStorei',None,U,I)(0xcf5,4)
for a,v in [(0x2800,0x2601),(0x2801,0x2703),(0x2802,0x2901),(0x2803,0x2901),(0x8072,0x2901)]:G('TexParameteri',None,U,U,I)(0x806f,a,v)
G('GenerateMipmap',None,U)(0x806f)
def cloud_program(folder):
    source=(folder/'cloud-volume.js').read_text()
    p=G('CreateProgram',U)()
    for kind,name in [(0x8b31,'cloudVS'),(0x8b30,'cloudFS')]:
        src='#version 300 es\n'+re.search('export const '+name+r'=`(.*?)`',source,re.S)[1]
        sh=G('CreateShader',U,U)(kind);a=S(src.encode())
        G('ShaderSource',None,U,I,ptr(S),P)(sh,1,ct.byref(a),None);G('CompileShader',None,U)(sh)
        ok=I();G('GetShaderiv',None,U,U,ptr(I))(sh,0x8b81,ct.byref(ok))
        if not ok.value:
            b=ct.create_string_buffer(8192);G('GetShaderInfoLog',None,U,I,P,P)(sh,8192,None,b);raise RuntimeError(b.value)
        G('AttachShader',None,U,U)(p,sh)
    G('LinkProgram',None,U)(p);ok=I();G('GetProgramiv',None,U,U,ptr(I))(p,0x8b82,ct.byref(ok));assert ok.value
    return p
for u,name in [(12,'cliff.webp'),(13,'cliff-normal.webp')]:
    if Path('dist/'+name).exists():texture(u,Image.open('dist/'+name),True)
# Neutral constant-one shadow comparators isolate materials; exact terrain verts and UVs.
for unit in [7,8]:
    G('ActiveTexture',None,U)(0x84c0+unit);tex=U();G('GenTextures',None,I,ptr(U))(1,ct.byref(tex));G('BindTexture',None,U,U)(0x0de1,tex)
    datum=(ct.c_ushort*1)(65535);G('TexImage2D',None,U,I,I,I,I,I,U,U,P)(0x0de1,0,0x81a5,1,1,0,0x1902,0x1403,ct.cast(datum,P))
    for a,v in [(0x2800,0x2600),(0x2801,0x2600),(0x884c,0x884e),(0x884d,0x0203)]:G('TexParameteri',None,U,U,I)(0x0de1,a,v)
height=np.maximum(0,np.fromfile('dist/height.bin','<i2').reshape(512,512)/8)
z,x=np.mgrid[0:513,0:513];height=height[np.minimum(z,511),np.minimum(x,511)]
vertices=np.stack([(x-256)*62.5,height,(z-256)*62.5,x/512,z/512],axis=-1).astype(np.float32)
a=(z[:-1,:-1]*513+x[:-1,:-1]).ravel()
indices=np.stack([a,a+1,a+514,a+514,a+513,a],axis=1).astype(np.uint32)
vao=U();G('GenVertexArrays',None,I,ptr(U))(1,ct.byref(vao));G('BindVertexArray',None,U)(vao)
for target,arr in [(0x8892,vertices),(0x8893,indices)]:
    b=U();G('GenBuffers',None,I,ptr(U))(1,ct.byref(b));G('BindBuffer',None,U,U)(target,b);G('BufferData',None,U,ct.c_ssize_t,P,U)(target,arr.nbytes,arr.ctypes.data,0x88e4)
for attr,num,off in [(0,3,0),(1,2,12)]:
    G('EnableVertexAttribArray',None,U)(attr);G('VertexAttribPointer',None,U,I,U,ct.c_ubyte,I,P)(attr,num,0x1406,0,20,P(off))
empty=U();G('GenVertexArrays',None,I,ptr(U))(1,ct.byref(empty))
def normalize(a):return a/np.linalg.norm(a)
def render(p,cloud,eye,target,time):
    use=G('UseProgram',None,U);use(p);loc=G('GetUniformLocation',I,U,S)
    def u1(name,value):G('Uniform1i',None,I,I)(loc(p,name.encode()),value)
    def f1(name,value):G('Uniform1f',None,I,F)(loc(p,name.encode()),value)
    def v(name,*a):G('Uniform%df'%len(a),None,I,*([F]*len(a)))(loc(p,name.encode()),*a)
    def matrix(name,m):
        a=np.ascontiguousarray(m.T,dtype=np.float32);G('UniformMatrix%dfv'%len(m),None,I,I,ct.c_ubyte,P)(loc(p,name.encode()),1,0,a.ctypes.data)
    for j,name in [(0,'skin'),(1,'grass'),(2,'rock'),(3,'noiseMap'),(5,'skyShade'),(6,'skyTex'),(7,'cityDepth'),(8,'jetDepth'),(4,'mirrorView')]:u1(name,j)
    eye=np.array(eye,dtype=float);forward=normalize(np.array(target)-eye);right=normalize(np.cross(forward,[0,1,0]));up=np.cross(right,forward)
    world=np.eye(4);world[:3,:3]=np.stack([right,up,-forward],axis=1);world[:3,3]=eye
    view=np.linalg.inv(world);matrix('toWorld',world[:3,:3]);v('eye',*eye);v('lens',1.45,1.45*W/H)
    u1('cliff',12);u1('cliffNormal',13);u1('oceanSpectral',14);f1('spectrumReady',1.);f1('cliffReady',float(Path('dist/cliff.webp').exists()));f1('clock',time);f1('height',eye[1]);v('sunlight',.754,.592,-.283)
    light=np.eye(4);light[0,3]=100;matrix('lightProj',light)
    G('Viewport',None,I,I,I,I)(0,0,W,H);G('ClearColor',None,F,F,F,F)(0,0,0,1);G('Clear',None,U)(0x4100)
    G('Disable',None,U)(0x0b71);G('BindVertexArray',None,U)(empty)
    u1('mode',-1);matrix('matrix',world);G('DrawArrays',None,U,I,I)(4,0,3)
    G('Enable',None,U)(0x0b71);G('DepthFunc',None,U)(0x0203);G('BindVertexArray',None,U)(vao)
    u1('mode',3);matrix('matrix',view);G('DrawElements',None,U,I,U,P)(4,indices.size,0x1405,None)
    # Actual world-anchored volume projection and density atlas.
    world_data=json.dumps(world.T.ravel().tolist())
    slots=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {projectCloud,cloudShape} from './src/cloud-volume.js';import {cloudbank} from './src/sim.js';let m=JSON.parse(process.argv[1]),fy=Number(process.argv[2]);let a=[];for(let i=0;i<cloudbank.length;i++){let {pos,w}=cloudbank[i],c=projectCloud(pos,w,m,1.45,fy,18500,4600,cloudShape(i));if(c)a.push({...c,i,shape:cloudShape(i)})}a.sort((a,b)=>b.d-a.d);console.log(JSON.stringify(a));",world_data,str(1.45*W/H)],text=True))
    p=cloud;use(p);G('BindVertexArray',None,U)(empty);matrix('toWorld',world[:3,:3])
    v('lens',1.45,1.45*W/H);u1('volume',15);v('depthCodec',.8,1e6,0)
    G('Enable',None,U)(0x0be2);G('BlendFunc',None,U,U)(0x0302,0x0303);G('DepthMask',None,ct.c_ubyte)(0)
    for c in slots:
        v('rect',max(-1,c['l']),max(-1,c['b']),min(1,c['r']),min(1,c['t']))
        v('cloud',c['x']/c['w'],c['y']/c['w'],c['z']/c['w'],c['w'])
        v('style',c['i']%3,max(0,min(1,(18500-c['d'])/4600)),22 if c['d']>6*c['w'] else 36,c['shape'])
        G('DrawArrays',None,U,I,I)(5,0,4)
    G('DepthMask',None,ct.c_ubyte)(1);G('Disable',None,U)(0x0be2)
    pixels=np.empty((H,W,4),np.uint8);G('ReadPixels',None,I,I,I,I,U,U,P)(0,0,W,H,0x1908,0x1401,pixels.ctypes.data)
    assert G('GetError',U)()==0
    return pixels[::-1,:,:3].copy()
before,after=map(shader_program,[Path(sys.argv[1]),Path('src')])
cloudBefore,cloudAfter=map(cloud_program,[Path(sys.argv[1]),Path('src')])
canvas=Image.new('RGB',(W*2,H*2+60),(12,20,28));draw=ImageDraw.Draw(canvas)
reports=[]
for row,(label,eye,look) in enumerate([('Mountain ridge and coastline',(1900,1060,-1100),(-4350,1350,-500)),('Near-water swell',(2400,90,850),(-900,0,0))]):
    baseline_albedo=Path(sys.argv[1])/'albedo.webp'
    if baseline_albedo.exists():texture(0,Image.open(baseline_albedo))
    old=render(before,cloudBefore,eye,look,8)
    texture(0,Image.open('dist/albedo.webp'))
    new=render(after,cloudAfter,eye,look,8);later=render(after,cloudAfter,eye,look,9)
    y=row*(H+30);draw.text((12,y+9),label+' | BEFORE',fill='white');draw.text((W+12,y+9),label+' | AFTER',fill='white')
    canvas.paste(Image.fromarray(old),(0,y+30));canvas.paste(Image.fromarray(new),(W,y+30))
    d=np.max(abs(new.astype(int)-old.astype(int)),axis=2);moving=np.max(abs(new.astype(int)-later.astype(int)),axis=2)
    reports.append({'view':label,'changed_pct':round(100*(d>3).mean(),2),'motion_pct':round(100*(moving>3).mean(),2)})
    assert (d>3).mean()>.005 and (new.mean(axis=2)>5).mean()>.97
canvas.save(sys.argv[2]);print(json.dumps(reports));print(G('GetString',S,U)(0x1f01).decode())
