# lifts figures off the painted linen: flood the cloth from outside until the dark outline stops it
import numpy as np; from PIL import Image; from scipy import ndimage as nd
import sys; A=sys.argv[1]; im=Image.open(A+'aldona.png').convert('RGB'); a=np.asarray(im).astype(float)
bl=nd.gaussian_filter(a,(1.6,1.6,0)); lin=np.median(bl[200:235,300:900].reshape(-1,3),0); d=np.sqrt(((bl-lin)**2).sum(-1)); hard=nd.binary_closing(d>52,iterations=2)
F=783; hard[F:]=False
lab,n=nd.label(~hard); e=set(np.unique(lab[120:240,:]))|set(np.unique(lab[F:F+4,:])); e.discard(0); fg=~np.isin(lab,list(e)); fg[:140]=False; fg[F:]=False
# cloth caught between arm and staff
for i in range(1,n+1):
    if i in e: continue
    m=lab==i; s=m.sum()
    if s>900:
        sat=(a[m].max(-1)-a[m].min(-1)).mean(); y,x=nd.center_of_mass(m); print(i,s,int(y),int(x),round(sat,1),round(d[m].mean(),1))
        if y>380 and d[m].mean()<24: fg&=~nd.binary_dilation(m,iterations=3)
# green ground line under the shoes
g=(a[...,1]>a[...,0]+4)&(a[...,2]<a[...,1]-14); fg[768:F]&=~g[768:F]
al=nd.gaussian_filter(nd.binary_erosion(fg,iterations=2).astype(float),.8)
for nme,(x0,x1) in dict(young=(10,382),elder=(872,1296),daughter=(1260,1664)).items():
    m=np.zeros_like(al); m[:,x0:x1]=al[:,x0:x1]; l,k=nd.label(m>.3); z=nd.sum(m,l,range(1,k+1)); keep=np.isin(l,[i+1 for i in range(k) if z[i]>2500]); m*=nd.binary_dilation(keep,iterations=2)
    ys,xs=np.where(m>.05); y0,y1,p,q=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    o=Image.fromarray(np.dstack([a,m*255]).astype('uint8')[y0:y1,p:q]); o.save(A+f'cut/{nme}.png'); print(nme,o.size)
