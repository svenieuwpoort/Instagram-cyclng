from synth import *
import sys
T1,TE,T3=1.8,9.4,12.4;m=Mix(15);g=m.g
def jingle(): t=T(.16);return sum(np.sin(2*np.pi*f*t) for f in(4100,5230,6480,7350))*np.exp(-t*30)*.25
b=60/124;PR=[(0,'maj'),(9,'min'),(5,'maj'),(7,'maj')];ST={'maj':(0,4,7),'min':(0,3,7)}
def tune(s,e,v=1):       # eigen melodietje, geen bestaand kerstlied
    mel=[7,4,0,4,7,9,7,None,9,12,9,4,5,7,4,None,5,9,12,9,5,4,5,None,7,11,14,11,7,5,2,None];k=0;t=s
    while t<e-.03:
        r,q=PR[(k//8)%4]
        m.add(t,jingle(),.55*v if k%2==0 else .28*v)
        if k%2==0: m.add(t,kick(),.5*v);m.add(t,bass(65.4*2**(r/12),.24),.5*v)
        else:
            for n in ST[q]: m.add(t,pluck(261.6*2**((r+n)/12),.22),.10*v)
        n=mel[k%32]
        if n is not None: m.add(t,bell(523.3*2**(n/12),.6),.30*v)
        t+=b/2;k+=1
tune(0,TE)
w=wind(g,TE);m.add(0,w*np.linspace(.3,1.25,len(w)),.42)
def munch(): t=T(.09);return bp(g.normal(size=len(t)),500,3200)*np.exp(-t*40)
for i in range(4):
    s=T1+1.9*i
    for k in range(6): m.add(s+.3+k*.21,munch(),.42)
    m.add(s+1.72,clink(),.28)
t=T(.42);f=np.interp(t/.42,[0,.4,1],[95,120,70]);p=2*np.pi*np.cumsum(f)/sr;m.add(TE+.0,bp(((p/np.pi)%2-1)*(1+.6*np.sin(2*np.pi*31*t)),110,900)*env(len(t),.03,.12),.8)   # boer
m.add(TE+.5,bp(g.normal(size=int(.3*sr)),80,900)*np.exp(-T(.3)*14),1.0);m.add(TE+.55,ring(),.22)
for i in range(14): m.add(TE+.9+i*.07+g.uniform(0,.02),tick(g.uniform(1700,2600)),.16)       # klappertanden
m.add(TE+2.1,bass(98,.3),.6);m.add(TE+2.1,pluck(196,.5),.4);m.add(TE+2.3,bass(73,.5),.7);m.add(TE+2.3,pluck(147,.7),.4)
tune(T3,15,.9)
m.save(sys.argv[1])
