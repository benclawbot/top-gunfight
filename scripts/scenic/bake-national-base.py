"""Bake a coarse national decorative elevation backdrop for civilian sightseeing.
Source: ordinary DHM25/200m (DHM200.asc) and SWISSIMAGE, © swisstopo.
Usage: python bake-national-base.py dhm.zip national-photo.jpg output-dir
The output is a heavily coarsened appearance asset, not survey or navigation data.
"""
import sys, pathlib, zipfile, json, gzip
import numpy as np
from scipy.ndimage import distance_transform_edt, gaussian_filter
from PIL import Image
src,photo,out=map(pathlib.Path,sys.argv[1:4]);out.mkdir(parents=True,exist_ok=True)
with zipfile.ZipFile(src) as z, z.open('DHM200.asc') as f:
    meta={line.split()[0].decode().lower():float(line.split()[1]) for line in [f.readline() for _ in range(6)]}
    a=np.fromstring(f.read().decode(),sep=' ').reshape(int(meta['nrows']),int(meta['ncols']))
a=np.flipud(a)[::4,::4].copy();bad=(a<0)
idx=distance_transform_edt(bad,return_distances=False,return_indices=True);a[bad]=a[tuple(idx[:,bad])];a=gaussian_filter(a,.35)
h=np.clip(np.rint(a),0,65000).astype('<u2')
(out/'national-height.u16.gz').write_bytes(gzip.compress(h.tobytes(),compresslevel=9,mtime=0))
Image.open(photo).convert('RGB').save(out/'national-aerial.webp',quality=59,method=6)
m={'cols':h.shape[1],'rows':h.shape[0],'sourceCellSize':200,'cell':800,'west':meta['xllcorner']+100+2e6,'south':meta['yllcorner']+100+1e6,'aerialBounds':[2479900,1061900,2865100,1302100],'source':'© swisstopo DHM25/200m, coarsened for decorative civilian scenery; SWISSIMAGE'}
(out/'national.json').write_text(json.dumps(m,separators=(',',':')))
