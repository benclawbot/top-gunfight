"""Deterministic 60-mode directional swell, packed signed slopes and crest.
48×48×32 periodized samples; dispersion is snapped to the 20 s loop.
Optical-only, no simulated terrain or water-height modification.
"""
from pathlib import Path
import numpy as np, json, math
N,T,L,P=48,32,72.,20.
rng=np.random.default_rng(9184)
directions=[]
wind=np.array([.865,.501])
for i in range(-15,16):
 for j in range(-15,16):
  r=math.hypot(i,j)
  if 1<=r<=15 and (i*wind[0]+j*wind[1])/r>.15:
   directions.append((i,j,r,(i*wind[0]+j*wind[1])/r))
# Select 20 in each frequency band, weighting toward wind without exact repetition.
modes=[]
for lo,hi in [(1,4.5),(4.5,9),(9,15.1)]:
 band=[a for a in directions if lo<=a[2]<hi]
 w=np.array([.18+a[3]**3 for a in band]);ids=rng.choice(len(band),20,replace=False,p=w/w.sum())
 modes.extend([band[i] for i in ids])
z,x=np.mgrid[0:N,0:N]*L/N
time=np.arange(T)[:,None,None]*P/T
sx=np.zeros((T,N,N));sz=sx.copy();height=sx.copy();details=[]
for i,j,r,dir in modes:
 kx,kz=2*np.pi*np.array([i,j])/L;k=math.hypot(kx,kz);omega=math.sqrt(9.81*k)
 cycles=max(1,round(omega*P/(2*np.pi)));w=cycles*2*np.pi/P
 amp=(.14+.32*dir**2)/r**1.2*(.7+.6*rng.random())
 phase=kx*x+kz*z-w*time+rng.uniform(0,2*np.pi)
 height+=amp*np.cos(phase);sx-=amp*kx*np.sin(phase);sz-=amp*kz*np.sin(phase)
 details.append({'wave':[i,j],'metres':L/r,'omega':omega,'periodizedOmega':w})
gain=.14/np.sqrt(np.mean(sx*sx+sz*sz))
sx*=gain;sz*=gain;height*=gain
crest=np.clip(.5+height/(6*np.std(height)),0,1)
packed=np.stack([np.clip(.5+.5*sx/.68,0,1),np.clip(.5+.5*sz/.68,0,1),crest],axis=-1)
Path('dist/ocean-spectral.bin').write_bytes(np.uint8(np.rint(255*packed)).tobytes())
report={'dimensions':[N,N,T],'period_s':P,'tile_m':L,'components':len(modes),'slope_rms':float(np.sqrt(np.mean(sx*sx+sz*sz))),'height_std_m':float(np.std(height)),'max_dispersion_error_pct':max(abs(m['periodizedOmega']/m['omega']-1) for m in details)*100,'modes':details}
print(json.dumps({k:v for k,v in report.items() if k!='modes'}))
Path('docs/ocean-spectral-bake.json').write_text(json.dumps(report,indent=2)+'\n')
