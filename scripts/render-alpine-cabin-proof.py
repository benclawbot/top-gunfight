"""Native offscreen visual regression: actual game panel textures + exact lower
cabin shader and geometry. Background is a synthetic color test, not gameplay.
Usage: EGL_PLATFORM=surfaceless python scripts/render-alpine-cabin-proof.py output-dir
"""
import ctypes as ct, json, math, subprocess, sys
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw
out=Path(sys.argv[1]);out.mkdir(parents=True,exist_ok=True)
spec=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
import * as THREE from 'three';
import {makeLowerCabinGeometry,alpinePanelPoint,portraitCabinLowering,CABIN_SHELL_VERTEX,CABIN_SHELL_FRAGMENT} from './src/alpine-cabin-shell.js';
const shell=makeLowerCabinGeometry();
const panel=new THREE.PlaneGeometry(1,1,40,22);
for(let i=0;i<panel.attributes.position.count;i++){const p=alpinePanelPoint(panel.attributes.uv.getX(i),1-panel.attributes.uv.getY(i));panel.attributes.position.setXYZ(i,p.x,p.y,p.z)}
const pack=g=>({pos:Array.from(g.attributes.position.array),uv:Array.from(g.attributes.uv.array),side:g.attributes.cabinSide?Array.from(g.attributes.cabinSide.array):null,index:Array.from(g.index.array)});
const cases=[['portrait',412,915,90],['portrait-wide',412,915,115],['landscape',915,412,90],['landscape-wide',915,412,115,-24,0,0,.11,.13],['look-down-left',412,915,115,-24,45,.11,.11,.13]];
const views=cases.map(([name,w,h,fov,pitch=0,yaw=0,x=0,y=0,z=0])=>{const aspect=w/h,d=Math.PI/180,span=THREE.MathUtils.clamp(aspect,1.02,2.25),real=2*Math.atan(Math.tan(fov*d/2)/span)/d;const c=new THREE.PerspectiveCamera(real,aspect,.08,250000);c.position.set(x,y,z);c.rotation.set(pitch*d,yaw*d,0,'YXZ');c.updateMatrixWorld();const lower=portraitCabinLowering(aspect,real);const weight=1-THREE.MathUtils.smoothstep(aspect,.58,.95),seam=alpinePanelPoint(.5,1);const prevLower=THREE.MathUtils.clamp(-seam.z*.88*Math.tan(real*d/2)+seam.y,0,.42)*weight;const prevView=c.matrixWorldInverse.clone().multiply(new THREE.Matrix4().makeTranslation(0,-prevLower,0)),lowerView=c.matrixWorldInverse.clone().multiply(new THREE.Matrix4().makeTranslation(0,-lower,0));return{name,w,h,view:c.matrixWorldInverse.toArray(),prevView:prevView.toArray(),lowerView:lowerView.toArray(),lower,proj:c.projectionMatrix.toArray()}});
console.log(JSON.stringify({shell:pack(shell),panel:pack(panel),vs:CABIN_SHELL_VERTEX,fs:CABIN_SHELL_FRAGMENT,views}));
"""],text=True))
egl=ct.CDLL('libEGL.so.1');gl=ct.CDLL('libGLESv2.so.2')
I=ct.c_int;U=ct.c_uint;V=ct.c_void_p;F=ct.c_float;S=ct.c_char_p;P=ct.POINTER
def bind(lib,name,r,*arg):
 f=getattr(lib,name);f.restype=r;f.argtypes=arg;return f
def G(name,r,*arg):return bind(gl,'gl'+name,r,*arg)
def E(name,r,*arg):return bind(egl,'egl'+name,r,*arg)
di=E('GetDisplay',V,V)(None);ma=I();mi=I()
assert di and E('Initialize',U,V,P(I),P(I))(di,ct.byref(ma),ct.byref(mi))
assert E('BindAPI',U,U)(0x30a0)
at=(I*13)(0x3033,1,0x3040,0x40,0x3024,8,0x3023,8,0x3022,8,0x3021,8,0x3038)
cfg=V();n=I();assert E('ChooseConfig',U,V,P(I),P(V),I,P(I))(di,at,ct.byref(cfg),1,ct.byref(n)) and n.value
sur=E('CreatePbufferSurface',V,V,V,P(I))(di,cfg,(I*5)(0x3057,915,0x3056,915,0x3038))
co=E('CreateContext',V,V,V,V,P(I))(di,cfg,None,(I*3)(0x3098,3,0x3038));assert E('MakeCurrent',U,V,V,V,V)(di,sur,sur,co)
def program(v,f):
 p=G('CreateProgram',U)()
 for st,src in [(0x8b31,v),(0x8b30,f)]:
  s=G('CreateShader',U,U)(st);ss=S(('#version 300 es\n'+src).encode())
  G('ShaderSource',None,U,I,P(S),P(I))(s,1,ct.byref(ss),None);G('CompileShader',None,U)(s)
  ok=I();G('GetShaderiv',None,U,U,P(I))(s,0x8b81,ct.byref(ok))
  if not ok.value:
   b=ct.create_string_buffer(8192);G('GetShaderInfoLog',None,U,I,P(I),V)(s,8192,None,b);raise RuntimeError(b.value)
  G('AttachShader',None,U,U)(p,s)
 G('LinkProgram',None,U)(p);ok=I();G('GetProgramiv',None,U,U,P(I))(p,0x8b82,ct.byref(ok));assert ok.value
 return p
srgb='vec3 encode(vec3 c){return mix(12.92*c,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(vec3(.0031308),c));}'
common='precision highp float;layout(location=0) in vec3 position;layout(location=1) in vec2 uv;uniform mat4 projectionMatrix,modelViewMatrix;'
vs=common+spec['vs'].replace('attribute float','layout(location=2) in float').replace('varying','out')
fs='precision highp float;out vec4 result;'+srgb+spec['fs'].replace('varying','in').replace('texture2D','texture').replace('gl_FragColor','result').replace('#include <colorspace_fragment>','result.rgb=encode(result.rgb);')
shell=program(vs,fs)
panel=program(common+'out vec2 uvP;void main(){uvP=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 'precision highp float;in vec2 uvP;out vec4 result;uniform sampler2D panelMap;'+srgb+'void main(){vec4 c=texture(panelMap,uvP);if(c.a<.45)discard;result=vec4(encode(c.rgb),1.);}')
bg=program('out vec2 v;void main(){vec2 p=vec2(float(gl_VertexID&1),float(gl_VertexID>>1));v=p;gl_Position=vec4(p*2.-1.,0.,1.);}',
 'precision highp float;in vec2 v;out vec4 result;void main(){float grid=mod(floor(v.x*15.)+floor(v.y*22.),2.);vec3 sky=vec3(.30,.55,.78);vec3 ground=mix(vec3(.27,.47,.19),vec3(.62,.69,.38),grid);result=vec4(mix(ground,sky,smoothstep(.42,.45,v.y)),1.);}')
def mesh(data):
 pos=np.array(data['pos'],np.float32).reshape(-1,3); uv=np.array(data['uv'],np.float32).reshape(-1,2)
 side=np.array(data['side'] if data['side'] else np.zeros(len(pos)),np.float32).reshape(-1,1)
 verts=np.concatenate([pos,uv,side],axis=1).astype(np.float32);idx=np.array(data['index'],np.uint16)
 vao=U();G('GenVertexArrays',None,I,P(U))(1,ct.byref(vao));G('BindVertexArray',None,U)(vao)
 b=U();G('GenBuffers',None,I,P(U))(1,ct.byref(b));G('BindBuffer',None,U,U)(0x8892,b);G('BufferData',None,U,ct.c_ssize_t,V,U)(0x8892,verts.nbytes,verts.ctypes.data,0x88e4)
 ib=U();G('GenBuffers',None,I,P(U))(1,ct.byref(ib));G('BindBuffer',None,U,U)(0x8893,ib);G('BufferData',None,U,ct.c_ssize_t,V,U)(0x8893,idx.nbytes,idx.ctypes.data,0x88e4)
 for loc,n,off in [(0,3,0),(1,2,12),(2,1,20)]:
  G('EnableVertexAttribArray',None,U)(loc);G('VertexAttribPointer',None,U,I,U,ct.c_ubyte,I,V)(loc,n,0x1406,0,24,off)
 return vao,len(idx)
sm=mesh(spec['shell']);pm=mesh(spec['panel'])
tex=U();G('GenTextures',None,I,P(U))(1,ct.byref(tex));G('BindTexture',None,U,U)(0xde1,tex)
for key,val in [(0x2800,0x2601),(0x2801,0x2703),(0x2802,0x812f),(0x2803,0x812f)]:G('TexParameteri',None,U,U,I)(0xde1,key,val)
loc=G('GetUniformLocation',I,U,S)
def draw(prog,geom,view):
 G('UseProgram',None,U)(prog)
 for name in ['view','proj']:
  u=b'modelViewMatrix' if name=='view' else b'projectionMatrix'
  G('UniformMatrix4fv',None,I,I,ct.c_ubyte,P(F))(loc(prog,u),1,0,(F*16)(*view[name]))
 G('Uniform1i',None,I,I)(loc(prog,b'panelMap'),0)
 G('BindVertexArray',None,U)(geom[0]);G('DrawElements',None,U,I,U,V)(4,geom[1],0x1403,None)
def capture(w,h):
 arr=np.zeros((h,w,4),np.uint8);G('ReadPixels',None,I,I,I,I,U,U,V)(0,0,w,h,0x1908,0x1401,arr.ctypes.data)
 return arr[::-1,:,:3].copy()
summary={};sheets=[]
for name in ['cat','hornet']:
 im=np.array(Image.open('dist/'+name+'.png').convert('RGBA'))
 # Actual supplied atlas has magenta key background. Retain opaque panel pixels.
 im[:,:,3]=np.where((im[:,:,0]>190)&(im[:,:,2]>190)&(im[:,:,1]<80),0,255)
 data=np.ascontiguousarray(im[::-1])
 G('BindTexture',None,U,U)(0xde1,tex)
 G('TexImage2D',None,U,I,I,I,I,I,U,U,V)(0xde1,0,0x8c43,im.shape[1],im.shape[0],0,0x1908,0x1401,data.ctypes.data)
 G('GenerateMipmap',None,U)(0xde1)
 for view in spec['views']:
  w,h=view['w'],view['h'];G('Viewport',None,I,I,I,I)(0,0,w,h)
  frames=[]
  for mode in [0,1,2,3,4]:
   G('UseProgram',None,U)(bg);G('BindVertexArray',None,U)(pm[0]);G('DrawArrays',None,U,I,I)(5,0,4)
   pose=dict(view,view=view['lowerView']) if mode>=3 else dict(view,view=view['prevView']) if mode==2 else view
   if mode in [2,3]:draw(shell,sm,pose)
   if mode:draw(panel,pm,pose)
   frames.append(capture(w,h))
  baseline,openGap,before,after,photoOnly=frames;bottom=slice(int(h*.97),h)
  # Landscape's extreme sides can legitimately contain side-window scenery.
  columns=slice(w//4,3*w//4) if w>h else slice(None)
  exposed_before=np.all(before[bottom,columns]==baseline[bottom,columns],axis=2).sum()
  exposed_after=np.all(after[bottom,columns]==baseline[bottom,columns],axis=2).sum()
  Image.fromarray(after).save(out/(name+"-"+view["name"]+"-after.png"))
  Image.fromarray(before).save(out/(name+"-"+view["name"]+"-before.png"))
  assert exposed_after==0,(name,view['name'],exposed_after)
  if view['name']=='portrait':assert np.all(openGap[bottom,columns]==baseline[bottom,columns],axis=2).sum()>0
  if view['name']=='portrait':
   assert np.array_equal(after[bottom,columns],photoOnly[bottom,columns]),(name,view['name'],'visible synthetic floor')
  if view['lower']==0:assert np.array_equal(before,after)
  assert G('GetError',U)()==0
  summary[name+'-'+view['name']]={'tested_bottom_region':'central half' if w>h else 'full width','lower_m':round(view['lower'],3),'bottom_exposed_v26':int(exposed_before),'bottom_exposed_v27':int(exposed_after),'bottom_shell_pixels':int(np.count_nonzero(np.any(after[bottom,columns]!=photoOnly[bottom,columns],axis=2)))}
  if view['name']=='portrait':
   sheet=Image.new('RGB',(2*w,h+46),(19,27,34));d=ImageDraw.Draw(sheet)
   d.text((12,7),'V26 | '+name+' panel',fill='white');d.text((w+12,7),'V27 | photo reaches screen edge',fill='white')
   d.text((12,25),'Actual cockpit atlas + renderer test background (not gameplay)',fill='white')
   sheet.paste(Image.fromarray(before),(0,46));sheet.paste(Image.fromarray(after),(w,46))
   sheet.save(out/(name+'-comparison.png'))
print(G('GetString',S,U)(0x1f01).decode());print(json.dumps(summary,indent=2));(out/'report.json').write_text(json.dumps(summary,indent=2))
