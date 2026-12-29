"""Pack the CC0 rock_face_03 scan from original downloaded 1k JPGs."""
from PIL import Image
from pathlib import Path
import sys,hashlib
root=Path(sys.argv[1])
hashes={'Diffuse':'e4c34abb1aad5befe12754fad507147a','nor_gl':'cbd30858439ece391480c5e67e09de89'}
for k,v in hashes.items():assert hashlib.md5((root/(k+'.jpg')).read_bytes()).hexdigest()==v
d=Image.open(root/'Diffuse.jpg').convert('RGB').resize((512,512),Image.Resampling.LANCZOS)
d.save('dist/cliff.webp',quality=82,method=4)
n=Image.open(root/'nor_gl.jpg').convert('RGB').resize((512,512),Image.Resampling.LANCZOS)
a=Image.open(root/'AO.jpg').convert('L').resize((512,512),Image.Resampling.LANCZOS)
Image.merge('RGB',(n.getchannel(0),n.getchannel(1),a)).save('dist/cliff-normal.webp',quality=86,method=4)
