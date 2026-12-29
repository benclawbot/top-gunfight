"""Bake one rural, noncombat scenic tile into a small presentation-only model.
No location index, precise point cloud, mission data or aircraft interface is emitted.
Source: swissSURFACE3D and SWISSIMAGE © swisstopo.
Usage: python bake-scenery.py <point-cloud.laz> <aerial-orthophoto.jpg> <output-dir>
"""
import sys, pathlib, json, hashlib, contextlib, zipfile, re
import numpy as np
from scipy.ndimage import distance_transform_edt, gaussian_filter, label, binary_closing
from PIL import Image, ImageDraw, ImageFilter
import laspy

src, photo, out = pathlib.Path(sys.argv[1]),pathlib.Path(sys.argv[2]),pathlib.Path(sys.argv[3])
out.mkdir(parents=True,exist_ok=True)
year = int(sys.argv[4]) if len(sys.argv)>4 else 2024
quality = int(sys.argv[5]) if len(sys.argv)>5 else 85
max_image = int(sys.argv[6]) if len(sys.argv)>6 else 3072
# Coarsened, relative-coordinate grid for visual presentation only.
SIZE=1000
G=201; B=334; V=125
ground_sum=np.zeros(G*G); ground_count=np.zeros(G*G,np.int64)
roof_sum=np.zeros(B*B); roof_count=np.zeros(B*B,np.int64)
vegetation_max=np.full(V*V,-np.inf); vegetation_count=np.zeros(V*V,np.int64)
counts=np.zeros(256,np.int64)
with contextlib.ExitStack() as stack:
    if src.suffix=='.zip':
        archive=stack.enter_context(zipfile.ZipFile(src))
        members=[x for x in archive.namelist() if x.lower().endswith(('.las','.laz'))]
        if len(members)!=1: raise ValueError("Expected a single LiDAR tile")
        stream=stack.enter_context(archive.open(members[0]))
        f=stack.enter_context(laspy.open(stream,closefd=False))
    else: f=stack.enter_context(laspy.open(src))
    tile=re.search(r'_(\d{4})-(\d{4})_',src.name)
    origin=np.array([int(tile.group(1))*1000,int(tile.group(2))*1000]) if tile else np.floor(f.header.mins[:2]/1000)*1000
    for p in f.chunk_iterator(1_000_000):
        x=np.asarray(p.x)-origin[0]; y=np.asarray(p.y)-origin[1]; z=np.asarray(p.z); c=np.asarray(p.classification)
        counts+=np.bincount(c,minlength=256)
        sel=c==2
        k=np.clip(np.rint(x[sel]/5).astype(int),0,G-1)+G*np.clip(np.rint(y[sel]/5).astype(int),0,G-1)
        ground_count+=np.bincount(k,minlength=G*G)
        ground_sum+=np.bincount(k,weights=z[sel],minlength=G*G)
        sel=c==6
        k=np.clip((x[sel]/3).astype(int),0,B-1)+B*np.clip((y[sel]/3).astype(int),0,B-1)
        roof_count+=np.bincount(k,minlength=B*B)
        roof_sum+=np.bincount(k,weights=z[sel],minlength=B*B)
        sel=np.isin(c,[3,4,5])
        k=np.clip((x[sel]/8).astype(int),0,V-1)+V*np.clip((y[sel]/8).astype(int),0,V-1)
        vegetation_count+=np.bincount(k,minlength=V*V)
        np.maximum.at(vegetation_max,k,z[sel])
ground=np.divide(ground_sum,ground_count,out=np.zeros_like(ground_sum),where=ground_count>0).reshape(G,G)
missing=ground_count.reshape(G,G)==0
idx=distance_transform_edt(missing,return_distances=False,return_indices=True)
if missing.all(): raise ValueError("No classified ground measurements")
ground[missing]=ground[tuple(idx[:,missing])]
ground=gaussian_filter(ground,.5)
base=int(np.floor(ground.min()/10)*10)
ground-=base

def h(x,y):
    ix=np.clip(x/5,0,G-1.00001); iy=np.clip(y/5,0,G-1.00001); a=int(ix); b=int(iy); u=ix-a; v=iy-b
    return (1-u)*(1-v)*ground[b,a]+u*(1-v)*ground[b,a+1]+(1-u)*v*ground[b+1,a]+u*v*ground[b+1,a+1]

roof=np.divide(roof_sum,roof_count,out=np.zeros_like(roof_sum),where=roof_count>0).reshape(B,B)-base
mask=roof_count.reshape(B,B)>15
labels,n=label(mask,structure=np.ones((3,3)))
rgb=np.array(Image.open(photo).convert('RGB'))
def color_at(x,y):
    u=int(np.clip(x/1000*rgb.shape[1],0,rgb.shape[1]-1)); v=int(np.clip((1-y/1000)*rgb.shape[0],0,rgb.shape[0]-1))
    return rgb[v,u].tolist()
houses=[]
for i in range(1,n+1):
    yy,xx=np.where(labels==i)
    if len(xx)<4 or len(xx)>340: continue
    pts=np.column_stack(((xx+.5)*3,(yy+.5)*3))
    center=pts.mean(0)
    if min(center)<5 or max(center)>995: continue
    _,vec=np.linalg.eigh(np.cov(pts.T)); axis=vec[:,-1]; perp=np.array([-axis[1],axis[0]])
    longitudinal=pts@axis; lateral=pts@perp
    length=float(np.ptp(longitudinal)+3); width=float(np.ptp(lateral)+3)
    if width<4 or length>85 or width>40: continue
    center=axis*((longitudinal.min()+longitudinal.max())/2)+perp*((lateral.min()+lateral.max())/2)
    x,y=center; floor=h(x,y)
    heights=roof[yy,xx]-floor
    ridge=float(np.percentile(heights,83))
    if not 2.8<ridge<26: continue
    # Roof geometry is an approximate decorative archetype, not survey-grade.
    eave=float(np.clip(np.percentile(heights,25),2.6,ridge-.35))
    if ridge-eave<.8: eave=max(2.5,ridge-1.1)
    angle=float(np.arctan2(axis[1],axis[0]))
    r,g,b=color_at(x,y)
    material=0 if r>g*1.11 and r>b*1.12 else (1 if r+g+b<275 else 2)
    houses.append([round(x,1),round(y,1),round(floor,1),round(length,1),round(width,1),round(eave,1),round(ridge,1),round(angle,4),material])
trees=[]
rng=np.random.default_rng(77)
for iy in range(V):
    for ix in range(V):
        k=iy*V+ix
        if vegetation_count[k]<28: continue
        x=(ix+.5)*8; y=(iy+.5)*8
        floor=h(x,y)
        height=vegetation_max[k]-base-floor
        if not 3<height<44: continue
        # Rendering samples are intentionally non-survey-grade approximations.
        if any(abs(x-a[0])<max(a[3],a[4])*.54 and abs(y-a[1])<max(a[3],a[4])*.54 for a in houses): continue
        x+=rng.uniform(-1.5,1.5); y+=rng.uniform(-1.5,1.5)
        trees.append([round(x,1),round(y,1),round(h(x,y),1),round(float(height),1),round(float(np.clip(height*rng.uniform(.20,.36),1.3,7.2)),1),int(rng.integers(0,5))])
# Height samples with fixed 10cm quantisation.
(out/'ground.u16').write_bytes(np.rint(ground*10).astype('<u2').tobytes())
# Local visual contact shading: generic decorative shapes, no positional metadata.
im=Image.open(photo).convert('RGB')
im.thumbnail((max_image,max_image),Image.Resampling.LANCZOS)
scale=im.width/1000
occlusion=Image.new('L',im.size,0)
draw=ImageDraw.Draw(occlusion)
def px(x,y): return x*scale,(1000-y)*scale
for x,y,f,L,W,e,r,ang,mat in houses:
    c,s=np.cos(ang),np.sin(ang)
    corners=[px(x+c*u+s*v+2,y+s*u-c*v-1.8) for u,v in [(-L/2-1,-W/2-1),(L/2+1,-W/2-1),(L/2+1,W/2+1),(-L/2-1,W/2+1)]]
    draw.polygon(corners,fill=80)
for x,y,h,ht,r,k in trees:
    if y<675: continue
    u,v=px(x+1.2,y-1.2); rr=max(1,r*.7)*scale
    draw.ellipse((u-rr,v-rr,u+rr,v+rr),fill=48)
occlusion=occlusion.filter(ImageFilter.GaussianBlur(max(1,scale*1.1)))
im=Image.composite(Image.new('RGB',im.size,(35,44,33)),im,occlusion)
im.save(out/'aerial.webp',quality=quality,method=6)
manifest={'schema':1,'span':1000,'grid':G,'heightScale':.1,'houses':houses,'trees':trees,'sourcePoints':int(counts.sum()),'groundPoints':int(counts[2]),'buildingPoints':int(counts[6]),'vegetationPoints':int(counts[3:6].sum()),'sourceYear':year,'attribution':f'LiDAR: swissSURFACE3D ({year}); aerial imagery: SWISSIMAGE. © swisstopo. Decorative approximation, not survey-grade.'}
(out/'scene.json').write_text(json.dumps(manifest,separators=(',',':')))
print(json.dumps({k:v for k,v in manifest.items() if k not in ['houses','trees']}));print('houses',len(houses),'trees',len(trees),'native files',[(p.name,p.stat().st_size) for p in out.iterdir()])
