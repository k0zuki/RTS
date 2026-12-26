# cuts ChatGPT's sprite sheet into transparent pieces: python3 cut.py sprites.png out_dir
import sys,numpy as np
from PIL import Image
from scipy import ndimage as nd
src,out=sys.argv[1:3]; a=np.asarray(Image.open(src).convert('RGB')).astype(float)
r,gr,b=a[...,0],a[...,1],a[...,2]
m=np.clip((np.minimum(r,b)-gr)/255,0,1)*(np.abs(r-b)<60)      # how magenta a pixel is
al=np.clip((0.86-m)/0.30,0,1)
c=a.copy(); t=(1-al)[...,None]; c=np.where(al[...,None]>0.02,(a-t*np.array([255,0,255]))/np.maximum(al[...,None],.02),0); c=np.clip(c,0,255)
edge=(al>0)&(al<.98); lum=c.mean(-1); c[edge&(lum>0)]=c[edge&(lum>0)]*.45+np.array([40,8,34])*.55
lab,n=nd.label(al>.3,structure=np.ones((3,3))); names=['tailor','soldier','carrier','choir','guard','queen','thimble','nursery']
box=nd.find_objects(lab); size=nd.sum(al>.3,lab,range(1,n+1)); print(n,[int(s) for s in size])
cell={}
for i,(o,s) in enumerate(zip(box,size)):
    if s<200: continue
    y,x=nd.center_of_mass(lab==i+1); cell.setdefault(int(y//512)*4+int(x//384),[]).append(i+1)
for k,v in sorted(cell.items()):
    mk=nd.binary_dilation(np.isin(lab,v),iterations=2); A=al*mk; ys,xs=np.where(A>.05); y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    Image.fromarray(np.dstack([c,A*255]).astype('uint8')[y0:y1,x0:x1]).save(f'{out}/{names[k]}.png'); print(names[k],x1-x0,y1-y0)
