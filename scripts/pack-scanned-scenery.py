"""Pack four CC0 diffuse/GL-normal image pairs into one 512px RGBA8 array.
R = normalized luminance modulation, GB = tangent normal xy, A = reserved.
"""
import argparse,gzip
from pathlib import Path
from PIL import Image
import numpy as np
parser=argparse.ArgumentParser()
parser.add_argument('sources',type=Path)
parser.add_argument('output',type=Path)
args=parser.parse_args()
layers=['rock_ground','rocky_terrain','plaster_stone_wall_01','roof_tiles']
def load(path):
 return np.asarray(Image.open(path).convert('RGB').resize((512,512),Image.Resampling.LANCZOS),dtype=np.float32)/255.
args.output.mkdir(parents=True,exist_ok=True)
for i,name in enumerate(layers):
  rgb=load(args.sources/f'{name}-diff.jpg')
  lin=np.where(rgb<=.04045,rgb/12.92,((rgb+.055)/1.055)**2.4)
  lum=lin@np.array([.2126,.7152,.0722])
  # Keep underlying photo/paint as base colour. Only add relative scanned detail.
  mod=np.clip((lum/max(.01,lum.mean())-1)*.5+.5,0,1)
  norm=load(args.sources/f'{name}-nor_gl.jpg')
  pixels=np.stack([mod,norm[:,:,0],norm[:,:,1],np.ones_like(mod)],axis=-1)
  with (args.output/f'scanned-{i}.rgba.gz').open('wb') as o:
   o.write(gzip.compress((pixels*255+.5).astype('uint8').tobytes(),compresslevel=9,mtime=0))
