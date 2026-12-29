"""Bake six CC0 Poly Haven diffuse + GL normal maps into one local array.
RGB preserves photographed sRGB color; alpha contains mild normal-derived relief.
No geographic imagery or model data.
"""
import argparse,gzip
from pathlib import Path
from PIL import Image
import numpy as np
p=argparse.ArgumentParser()
p.add_argument('sources',type=Path);p.add_argument('output',type=Path)
args=p.parse_args()
assets=['worn_plaster_wall','stone_wall','worn_planks','brick_wall_02','roof_slates_02','roof_tiles']
def read(path):
 return np.asarray(Image.open(path).convert('RGB').resize((256,256),Image.Resampling.LANCZOS),dtype=np.uint8)
layers=[]
for name in assets:
 rgb=read(args.sources/f'{name}-diff.jpg')
 normal=read(args.sources/f'{name}-nor_gl.jpg').astype(np.float32)/255
 # Relative pseudo-relief estimates high-frequency texture detail only;
 # preserve the original albedo rather than normalizing its color.
 relief=np.clip(.5+.35*(normal[:,:,0]-.5)-.29*(normal[:,:,1]-.5),0,1)
 layers.append(np.concatenate([rgb,np.uint8((relief*255+.5))[:,:,None]],axis=-1).tobytes())
data=b''.join(layers)
assert len(data)==256*256*4*len(assets)
args.output.parent.mkdir(parents=True,exist_ok=True)
args.output.write_bytes(gzip.compress(data,compresslevel=9,mtime=0))
print('layers',len(assets),'decoded bytes',len(data),'gzip bytes',args.output.stat().st_size)
