"""Create a seamless shared tree atlas from CC0 photo-scanned leaves and bark.
Uses only the input color and opacity maps from ambientCG LeafSet016, LeafSet024,
Bark014; no render models, geography, runtime downloads or synthesized leaf shapes.
R/G/B are linear scanned canopy albedo, A is normalized scanned bark luminance.
"""
from pathlib import Path
from PIL import Image, ImageFilter, ImageEnhance
import numpy as np, random, math, base64, hashlib
ROOT=Path(__file__).resolve().parents[1]; SRC=ROOT/'docs/cc0-foliage-sources'
RNG=random.Random(33107); N=512; OUT=256
sources=[]
for name,cols,rows in [('LeafSet016',3,2),('LeafSet024',3,3)]:
 color=Image.open(SRC/f'{name}_1K-JPG_Color.jpg').convert('RGB')
 mask=Image.open(SRC/f'{name}_1K-JPG_Opacity.jpg').convert('L')
 for y in range(rows):
  for x in range(cols):
   rect=(round(x*color.width/cols),round(y*color.height/rows),round((x+1)*color.width/cols),round((y+1)*color.height/rows))
   c=color.crop(rect);m=mask.crop(rect)
   # Ignore compression speckles outside the real leaf silhouette.
   m=m.point(lambda k:0 if k<50 else min(255,round((k-50)*255/205)))
   bbox=m.point(lambda k:255 if k>120 else 0).getbbox()
   if not bbox:continue
   c=c.crop(bbox);m=m.crop(bbox);c.putalpha(m)
   sources.append(c)
assert len(sources)==15
# Periodic stamping keeps all border crosses continuous; irregular leaf size,
# rotation and occlusion make the repeated tile less obvious.
canvas=Image.new('RGBA',(N,N),(24,41,15,255))
def place(im,cx,cy):
 x=int(cx)-im.width//2;y=int(cy)-im.height//2
 for ox in [-N,0,N]:
  for oy in [-N,0,N]:
   if x+ox<N and x+ox+im.width>0 and y+oy<N and y+oy+im.height>0:
    canvas.alpha_composite(im,(x+ox,y+oy))
positions=[]
# Three irregular dense layers of real alpha cutouts, with contact shadows.
for grid,scale in [(16,(33,56)),(19,(25,47)),(21,(17,34))]:
 for j in range(grid):
  for i in range(grid):
   positions.append(((i+RNG.uniform(-.5,.5))*N/grid,(j+RNG.uniform(-.5,.5))*N/grid,RNG.uniform(*scale)))
for x,y,length in positions:
 leaf=RNG.choice(sources)
 w,h=leaf.size;scale=length/max(w,h)
 leaf=leaf.resize((max(2,round(w*scale)),max(2,round(h*scale))),Image.Resampling.LANCZOS)
 alpha=leaf.getchannel('A')
 color=ImageEnhance.Brightness(leaf.convert('RGB')).enhance(RNG.uniform(.47,.88))
 color.putalpha(alpha)
 color=color.rotate(RNG.uniform(0,360),resample=Image.Resampling.BICUBIC,expand=True)
 shadow=Image.new('RGBA',color.size,(10,23,9,0))
 shadow.putalpha(color.getchannel('A').filter(ImageFilter.GaussianBlur(1.25)).point(lambda v:round(v*.55)))
 place(shadow,x+1.8,y+2.8);place(color,x,y)
canopy=canvas.convert('RGB').resize((OUT,OUT),Image.Resampling.LANCZOS)
def tolinear(x):return np.where(x<=.04045,x/12.92,((x+.055)/1.055)**2.4)
rgb=tolinear(np.asarray(canopy,dtype=np.float32)/255.)
# Retain photo hue and contrast, with a conservative canopy albedo gain.
rgb=np.clip(rgb*.86,0,1)
bark=Image.open(SRC/'Bark014_1K-JPG_Color.jpg').convert('RGB').resize((OUT,OUT),Image.Resampling.LANCZOS)
b=tolinear(np.asarray(bark,dtype=np.float32)/255.)@np.array([.2126,.7152,.0722])
lo,hi=np.percentile(b,[4,96]);assert hi>lo
a=np.clip((b-lo)/(hi-lo),0,1)
packed=np.empty((OUT,OUT,4),np.uint8);packed[:,:,:3]=np.round(rgb*255).astype(np.uint8);packed[:,:,3]=np.round(a*255).astype(np.uint8)
data=packed.tobytes();b64=base64.b64encode(data).decode('ascii')
(ROOT/'src/foliage-pattern-data.js').write_text('// Scanned CC0 foliage atlas. See docs/cc0-foliage-material.md and scripts/bake-cc0-foliage.py.\nexport const FOLIAGE_SIZE=256;\nexport const FOLIAGE_RGBA="'+b64+'";\n')
canopy.save(ROOT/'docs/cc0-foliage-canopy-preview.png')
print('packed bytes',len(data),'sha256',hashlib.sha256(data).hexdigest(),'linear RGB mean',rgb.mean(axis=(0,1)),'bark range',lo,hi)
