import json,sys
from PIL import Image, ImageFilter, ImageChops
import numpy as np
sheets=json.load(open('sheets.json'))
def clean(cell):
    a=np.asarray(cell).astype(np.int16)
    mn=a.min(2); mx=a.max(2)
    bg=(mn>228)&((mx-mn)<14)   # near-white / light grey paper
    a[bg]=255
    return Image.fromarray(a.astype(np.uint8)), ~bg
def process(idx, n=3, only=None):
    im=Image.open(f'sheets/s{idx:02d}.png').convert('RGB')
    W,H=im.size; cw=W/n
    for k,key in enumerate(sheets[idx]):
        if only and key not in only: continue
        r,c=divmod(k,n)
        ins=int(cw*0.04)
        box=(int(c*cw)+ins,int(r*cw)+ins,int((c+1)*cw)-ins,int((r+1)*cw)-ins)
        cell=im.crop(box)
        cell,mask=clean(cell)
        m=Image.fromarray((mask*255).astype(np.uint8)).filter(ImageFilter.MinFilter(3))
        bb=m.getbbox() or (0,0)+cell.size
        obj=cell.crop(bb)
        s=max(obj.size); side=int(s*1.12)
        sq=Image.new('RGB',(side,side),'white'); sq.paste(obj,((side-obj.size[0])//2,(side-obj.size[1])//2))
        sq=sq.resize((384,384),Image.LANCZOS)
        sq.save(f'out/{key}.webp','WEBP',quality=82)
for i in map(int,sys.argv[1:]): process(i)
