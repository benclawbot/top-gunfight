"""Format conversion for image-generated wide cockpit art.
Use a matching original atlas to calibrate physical old UV coordinates
against the generated blank decorative display areas.
Usage: python scripts/prepare-wide-cockpit.py old.png generated.png out.webp [--profile out.json]
"""
import argparse,json
from pathlib import Path
from PIL import Image
import numpy as np
from scipy import ndimage

def boxes(im):
 a=np.asarray(im.convert('RGB')).astype(np.float32);h,w=a.shape[:2]
 # Locate only blank-green decorative display areas. The old and new art
 # are generic visual panels; these boxes carry no operational information.
 mask=(a[:,:,1]>1.30*a[:,:,0]+3)&(a[:,:,1]>1.30*a[:,:,2]+3)&(a[:,:,1]>17)
 labels,n=ndimage.label(mask);size=np.bincount(labels.ravel());parts=ndimage.find_objects(labels)
 out=[]
 for i in sorted(range(1,len(size)),key=lambda i:size[i],reverse=True)[:4]:
  if size[i]<w*h*.001:continue
  y,x=parts[i-1];out.append([x.start/w,y.start/h,x.stop/w,y.stop/h])
 return sorted(out,key=lambda box:(box[0]+box[2])/2)

def fit(old,new):
 old=np.asarray(old);new=np.asarray(new)
 assert old.shape==new.shape and old.size>0,(old,new)
 def linear(cols):
  x=old[:,cols].ravel();y=new[:,cols].ravel()
  slope,offset=np.polyfit(x,y,1)
  error=np.max(np.abs(y-(slope*x+offset)))
  return float(slope),float(offset),float(error)
 sx,ox,ex=linear([0,2]);sy,oy,ey=linear([1,3])
 assert .50<sx<.90 and .70<sy<1.25 and abs(ox)<.3 and abs(oy)<.2
 assert max(ex,ey)<.025,(ex,ey)
 return {'scaleX':sx,'offsetX':ox,'scaleY':sy,'offsetY':oy,'maxAnchorError':max(ex,ey),
     'oldDisplays':old.tolist(),'newDisplays':new.tolist()}

def key_image(im):
 rgb=np.asarray(im.convert('RGB')).astype(np.float32)
 chroma=np.minimum(rgb[:,:,0],rgb[:,:,2])-rgb[:,:,1]
 # Alpha-key embedded magenta only; preserve other source colors.
 confidence=np.clip((chroma-26)/65,0,1)*np.clip((np.minimum(rgb[:,:,0],rgb[:,:,2])-95)/55,0,1)
 alpha=(255*(1-confidence)).round().astype(np.uint8)
 # Avoid magenta spill when sampling antialiased edges.
 spill=(alpha>0)&(alpha<255)&(chroma>26)
 rgb[:,:,0]=np.where(spill,np.minimum(rgb[:,:,0],rgb[:,:,1]+24),rgb[:,:,0])
 rgb[:,:,2]=np.where(spill,np.minimum(rgb[:,:,2],rgb[:,:,1]+24),rgb[:,:,2])
 result=Image.fromarray(np.dstack((rgb.clip(0,255).astype(np.uint8),alpha)))
 return result

def main():
 ap=argparse.ArgumentParser();ap.add_argument('old');ap.add_argument('new');ap.add_argument('out');ap.add_argument('--profile',required=True);args=ap.parse_args()
 old=Image.open(args.old);new=Image.open(args.new)
 profile=fit(boxes(old),boxes(new))
 keyed=key_image(new)
 a=np.asarray(keyed)[:,:,3]
 assert np.mean(a[-5:]<115)<.005,'lower edge must be opaque'
 assert np.mean(a<115)>.25,'canopy windows must be open'
 profile['width'],profile['height']=keyed.size;profile['transparentFraction']=float(np.mean(a<115))
 keyed.save(args.out,lossless=True,method=5)
 Path(args.profile).write_text(json.dumps(profile,indent=2)+'\n')
 print(json.dumps(profile,indent=2))
if __name__=='__main__':main()
