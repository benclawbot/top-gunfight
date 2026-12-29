from PIL import Image
from scipy.ndimage import gaussian_filter, zoom
import numpy as np
from pathlib import Path
import argparse,subprocess,tempfile
parser=argparse.ArgumentParser();parser.add_argument("original_albedo");parser.add_argument("--out",default="dist/albedo.webp");args=parser.parse_args()
N=1024
rng=np.random.default_rng(4618)
base=np.fromfile('dist/height.bin','<i2').reshape(512,512).astype(np.float32)/8
h=zoom(base,2,order=3).astype(np.float32)
def smooth(a,lo,hi):
 t=np.clip((a-lo)/(hi-lo),0,1);return t*t*(3-2*t)
def noise(n):
 return zoom(rng.normal(size=(n,n)).astype(np.float32),N/n,order=3)[:N,:N]
# Add finer relief only to a visual baking domain, not gameplay height.
protect=smooth(h,180,500)
detail=(noise(128)*4.8+noise(256)*2.5+noise(512)*1.3)*protect
original=h.copy();h+=detail
with tempfile.TemporaryDirectory() as tmp:
  tmp=Path(tmp)
  h.astype('<f4').tofile(tmp/'in.f32')
  subprocess.run(['g++','-O3','-std=c++17','scripts/bake-cliff-erosion.cpp','-o',str(tmp/'erosion')],check=True)
  print(subprocess.check_output([str(tmp/'erosion'),str(tmp/'in.f32'),str(tmp/'out.f32')],text=True).strip())
  data=np.fromfile(tmp/'out.f32','<f4').reshape(2,N,N)
  h,flow=data[0],data[1]
# Texture derived from hydraulic flow, residual relief and terrain gradients.
# Keep all lowland and sea pixels exactly as original before compression.
rgb=np.array(Image.open(args.original_albedo).convert('RGB')).astype(np.float32)/255
z,x=np.gradient(h,31.25)
z0,x0=np.gradient(original,31.25)
norm=np.sqrt(1+x*x+z*z);norm0=np.sqrt(1+x0*x0+z0*z0)
sun=(.754,.592,-.283)
light=np.maximum(0,(-x*sun[0]+sun[1]-z*sun[2])/norm)
oldlight=np.maximum(0,(-x0*sun[0]+sun[1]-z0*sun[2])/norm0)
curvature=gaussian_filter(h,1.4)-h
shade=np.clip((.21+.79*light)/(.38+.62*oldlight),.46,1.30)
# Dark channels and exposed scree; deposits favor lighter mineral colors.
drain=smooth(np.log1p(flow),1.3,3.8)
channels=smooth(curvature,1.5,9.0)
ratio=np.clip(shade*(1-.30*drain)*(1-.45*channels),.40,1.40)
alt=smooth(h,180,800)
slope=np.hypot(x,z)
rock=smooth(slope,.24,.82)*alt
snow=smooth(h-330*slope+70*noise(32),2050,2750)
# Visible weathered stone with substantial tonal contrast, retaining valleys.
stone=np.stack([(.31+.25*light)*ratio*(1+.07*noise(64)),(.30+.24*light)*ratio,(.28+.25*light)*ratio],axis=2)
snowColor=np.stack([(.53+.37*light)*ratio,(.57+.36*light)*ratio,(.63+.31*light)*ratio],axis=2)
def up(a):return zoom(a, (2,2,1) if a.ndim==3 else 2,order=1)[:2048,:2048]
w=up(rock*.84)[...,None]
result=rgb*(1-w)+up(stone)*w
w=up(snow*.96)[...,None];result=result*(1-w)+up(snowColor)*w
result=np.clip(result*up(1+alt*(ratio-1)*.24)[...,None],0,1)
# preserve original coastline & lowland exactly before encoding
protect2=up(protect)[...,None];result=rgb*(1-protect2)+result*protect2
Image.fromarray(np.uint8(result*255+.5)).save(args.out,quality=92,method=4)
print('range visual erosion',float((h-original).min()),float((h-original).max()), 'protected geometry unchanged',Path(args.out).stat().st_size)
