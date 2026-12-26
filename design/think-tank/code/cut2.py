# cuts a magenta sheet with any grid: python3 cut2.py sheet.png out_dir cols rows name1 name2 ...
import sys,os,numpy as np
from PIL import Image
from scipy import ndimage as nd
src,out,C,R=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]); names=sys.argv[5:]; os.makedirs(out,exist_ok=True)
a=np.asarray(Image.open(src).convert('RGB')).astype(float); r,gr,b=a[...,0],a[...,1],a[...,2]; H,W=r.shape
m=np.clip((np.minimum(r,b)-gr)/255,0,1)*(np.abs(r-b)<70); al=np.clip((0.86-m)/0.30,0,1)
c=np.where(al[...,None]>.02,(a-(1-al)[...,None]*np.array([255,0,255]))/np.maximum(al[...,None],.02),0); c=np.clip(c,0,255)
e=(al>0)&(nd.binary_dilation(al<.98,iterations=1)); sp=np.clip(np.minimum(c[...,0],c[...,2])-c[...,1]-12,0,255)*e; c[...,0]-=sp; c[...,2]-=sp
lab,n=nd.label(al>.3,structure=np.ones((3,3))); size=nd.sum(al>.3,lab,range(1,n+1)); cell={}
for i in range(n):
    if size[i]<150: continue
    y,x=nd.center_of_mass(lab==i+1); cell.setdefault(int(y//(H/R))*C+int(x//(W/C)),[]).append(i+1)
for k,v in sorted(cell.items()):
    mk=nd.binary_dilation(np.isin(lab,v),iterations=2); A=al*mk; ys,xs=np.where(A>.05); y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    Image.fromarray(np.dstack([c,A*255]).astype('uint8')[y0:y1,x0:x1]).save(f'{out}/{names[k]}.png'); print(names[k],x1-x0,y1-y0,end=' | ')
print()
