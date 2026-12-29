"""Bake a visual-only Lake Geneva shoreline mask from OSM relation 332617.
Input: curl -L https://api.openstreetmap.org/api/0.6/relation/332617/full -o leman.osm
Run: python scripts/bake-leman-mask.py leman.osm src/leman-mask-data.js
Requires Pillow. OSM-derived data is distributed under ODbL 1.0.
"""
import base64, hashlib, json, math, struct, sys, xml.etree.ElementTree as ET
from collections import defaultdict
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

source, target = map(Path,sys.argv[1:3])
raw=source.read_bytes()
tree=ET.fromstring(raw)
relation=tree.find("relation[@id='332617']")
assert relation is not None
tags={t.get('k'):t.get('v') for t in relation.findall('tag')}
assert tags['natural']=='water' and tags['type']=='multipolygon'
nodes={n.get('id'):(float(n.get('lat')),float(n.get('lon'))) for n in tree.findall('node')}
ways={w.get('id'):[n.get('ref') for n in w.findall('nd')] for w in tree.findall('way')}

def rings(role):
    pending={m.get('ref'):ways[m.get('ref')] for m in relation.findall('member') if m.get('type')=='way' and m.get('role')==role}
    index=defaultdict(set)
    for k,way in pending.items():
        index[way[0]].add(k);index[way[-1]].add(k)
    def remove(key):
        way=pending.pop(key)
        index[way[0]].discard(key);index[way[-1]].discard(key)
        return way
    result=[]
    while pending:
        chain=remove(next(iter(pending)))
        while chain[0]!=chain[-1]:
            candidates=index[chain[-1]]
            assert len(candidates)==1, ("unclosed/ambiguous ring",role,chain[-1],candidates)
            way=remove(next(iter(candidates)))
            if way[-1]==chain[-1]:way=list(reversed(way))
            assert way[0]==chain[-1]
            chain.extend(way[1:])
        result.append([nodes[n] for n in chain])
    return result

# Identical geodetic projection to the existing map's local world frame.
A=6378137; E2=6.69437999014e-3
lat0,lon0=map(math.radians,(46.8,8.23))
def ecef(lat,lon,h):
    n=A/math.sqrt(1-E2*math.sin(lat)**2)
    return ((n+h)*math.cos(lat)*math.cos(lon),(n+h)*math.cos(lat)*math.sin(lon),(n*(1-E2)+h)*math.sin(lat))
origin=ecef(lat0,lon0,0)
west=(math.sin(lon0),-math.cos(lon0),0)
north=(-math.sin(lat0)*math.cos(lon0),-math.sin(lat0)*math.sin(lon0),math.cos(lat0))
def project(p):
    q=ecef(*map(math.radians,p),float(tags['ele']))
    delta=[v-w for v,w in zip(q,origin)]
    return [sum(v*w for v,w in zip(delta,b)) for b in (west,north)]

outer=[[project(p) for p in r] for r in rings('outer')]
inner=[[project(p) for p in r] for r in rings('inner')]
points=[p for ring in outer for p in ring]
xmin=math.floor(min(p[0] for p in points)/100)*100-200
xmax=math.ceil(max(p[0] for p in points)/100)*100+200
zmin=math.floor(min(p[1] for p in points)/100)*100-200
zmax=math.ceil(max(p[1] for p in points)/100)*100+200
width,height=2048,1024
scale=3
im=Image.new('L',(width*scale,height*scale))
draw=ImageDraw.Draw(im)
def pixels(ring):
    return [((x-xmin)/(xmax-xmin)*im.width,(z-zmin)/(zmax-zmin)*im.height) for x,z in ring]
for ring in outer:draw.polygon(pixels(ring),fill=255)
for ring in inner:draw.polygon(pixels(ring),fill=0)
# Antialias shoreline then lightly feather only a few tens of metres.
im=im.resize((width,height),Image.Resampling.LANCZOS).filter(ImageFilter.GaussianBlur(0.65))
data=im.tobytes()
def encode(data):
    out=bytearray();i=0
    while i<len(data):
        j=i+1
        while j<len(data) and data[j]==data[i] and j-i<65535:j+=1
        out.extend(struct.pack('<HB',j-i,data[i]));i=j
    return out
rle=base64.b64encode(encode(data)).decode()
meta={'width':width,'height':height,'bounds':[xmin,zmin,xmax-xmin,zmax-zmin],'relation':332617,'version':relation.get('version'),'sourceSHA256':hashlib.sha256(raw).hexdigest()}
target.write_text('// Derived shoreline mask: © OpenStreetMap contributors, ODbL 1.0.\n// Regenerate with scripts/bake-leman-mask.py.\nexport const lemanMaskInfo='+json.dumps(meta,separators=(',',':'))+'\nexport const lemanMaskRLE='+json.dumps(rle)+'\n')
area=sum(data)/255*(xmax-xmin)*(zmax-zmin)/(width*height)/1e6
assert 550 < area < 610, area
assert data[0]==data[-1]==0
print(f'{len(outer)} exterior and {len(inner)} interior rings, {len(points)} vertices, area {area:.2f} km², bounds {meta["bounds"]}, RLE {len(rle)} chars')
im.save('/tmp/leman-mask-preview.png')
