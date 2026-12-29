import sys,os,multiprocessing as mp,numpy as np,potrace
from PIL import Image
from scipy import ndimage as N
f,uit,k,titel=sys.argv[1],sys.argv[2],float(sys.argv[3]),sys.argv[4]
A=np.asarray(Image.open(f).convert('RGBA')).astype(int);VOL='vol' in sys.argv;ys,xs=np.where(A[...,3]>8);y0,y1,x0,x1=ys.min()-4,ys.max()+5,xs.min()-4,xs.max()+5;A=np.pad(A,((8,8),(8,8),(0,0)))[y0+8:y1+8,x0+8:x1+8] if not VOL else A
sil=A[...,3]>127;op=A[...,3]>250;key=(A[...,0]<<16)|(A[...,1]<<8)|A[...,2]
u,c=np.unique(key[op],return_counts=True);o=np.argsort(-c);pal=[]
rgb=lambda v:np.array([v>>16&255,v>>8&255,v&255])
for i in o:
    if c[i]<max(150,op.sum()*.00003):break
    if all(np.abs(rgb(u[i])-rgb(p)).max()>8 for p in pal):
        # alleen echte vlakken: moet na 1 stap krimpen nog bestaan
        m=np.abs(A[...,:3]-rgb(u[i])).max(-1)<=5
        if (N.binary_erosion(m&op,iterations=1)).sum()>120:pal.append(int(u[i]))
print(uit,[('#%06x'%p) for p in pal])
lab=np.full(key.shape,-1)
for i,p in enumerate(pal):lab[(np.abs(A[...,:3]-rgb(p)).max(-1)<=5)&op]=i
ix=N.distance_transform_edt(lab<0,return_distances=False,return_indices=True);lab=lab[tuple(ix)];lab[~sil]=-1
area=[(lab==i).sum() for i in range(len(pal))];orde=sorted(range(len(pal)),key=lambda i:-area[i])
dark=min(range(len(pal)),key=lambda i:rgb(pal[i]).sum());orde.remove(dark);orde=[dark]+orde
H,W=lab.shape
def masker(n):
    if orde[n]==dark:return np.isin(lab,[i for i in range(len(pal)) if rgb(pal[i]).max()<90])
    e=lab==orde[n];return e|(N.binary_dilation(e,iterations=3)&np.isin(lab,orde[n+1:]))
def laag(n):
    t=potrace.Bitmap(~masker(n)).trace(turdsize=int(4*k),alphamax=1.0,opttolerance=.4);d=[];g=lambda p:f'{p.x/k:.1f} {p.y/k:.1f}'
    for q in t:
        d.append('M'+g(q.start_point))
        for s in q:d.append(f'L{g(s.c)}L{g(s.end_point)}' if s.is_corner else f'C{g(s.c1)} {g(s.c2)} {g(s.end_point)}')
        d.append('Z')
    return f'<path fill="#{pal[orde[n]]:06x}" fill-rule="evenodd" d="{"".join(d)}"/>'
with mp.get_context('fork').Pool(4) as P:out=P.map(laag,range(len(orde)),chunksize=1)
w,h=W/k,H/k;s=f'<svg xmlns="http://www.w3.org/2000/svg" width="{w:.0f}" height="{h:.0f}" viewBox="0 0 {w:.1f} {h:.1f}" role="img" aria-label="{titel}"><title>{titel}</title>'+'\n'.join(out)+'</svg>'
open(uit,'w').write(s);print(len(s))
