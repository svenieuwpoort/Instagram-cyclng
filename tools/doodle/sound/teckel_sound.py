from synth import *
import sys
C=[0,2.7,6.5,10,13.6,17.3];L=20.6;m=Mix(L);g=m.g
def blaf(f=520,d=.14):
    t=T(d);q=np.interp(t/d,[0,.25,1],[f*.75,f*1.25,f*.6]);p=2*np.pi*np.cumsum(q)/sr;x=((p/np.pi)%2-1)+.5*g.normal(size=len(t));return (bp(x,500,1500)*1.3+bp(x,1700,3200)*.6)*env(len(t),.008,.07)
def waf(t0,f=520,v=.9): m.add(t0,blaf(f),v);m.add(t0+.2,blaf(f*1.05),v*.9)
def poot(s,e,r=.125,v=.35):
    while s<e: m.add(s,tick(900+300*g.random()),v);s+=r
beat(m,0,C[1]-.05,138,.6,55);poot(.05,C[1]-.1,.1,.5);waf(.12);m.add(1.15,boom(g,80,.3),.6);waf(1.6,470);m.add(2.05,moo(.45),.6)
m.add(C[1],whoosh(g,.4),.8);beat(m,C[1]+.05,C[2]-.05,138,.6,58);m.add(C[1]+.3,ring(),.25);waf(C[1]+.92,560);m.add(C[1]+1.75,shutter(g),.8);m.add(C[1]+2.0,shutter(g),.7);m.add(C[1]+2.35,bell(1318),.4)
m.add(C[2],whoosh(g,.4),.8);beat(m,C[2]+.05,C[3]-.05,146,.65,55)
for k in range(24): m.add(C[2]+k*.14,bp(g.normal(size=int(.04*sr)),300,2600)*np.exp(-T(.04)*60),.35)
waf(C[2]+.72,640);waf(C[2]+1.2,660,.7);m.add(C[2]+1.65,cheer(g,1.5)*env(int(1.5*sr),.05,.6),.3)
poot(C[3],C[3]+.4,.08,.5);poot(C[3]+.35,C[3]+.8,.08,.5);beat(m,C[3],C[4]-.05,138,.55,53);waf(C[3]+.48,600,.8);waf(C[3]+.9,700,.8);poot(C[3]+1.75,C[3]+2.15,.08,.5);waf(C[3]+2.2,430)
waltz(m,C[4],C[5]-.1,150,.6);m.add(C[4]+.05,boom(g,55,.5),1.1);m.add(C[4]+.85,moo(.75),1.0)
for k in range(5): m.add(C[4]+.5+k*.55,bp(g.normal(size=int(.28*sr)),700,2400)*np.sin(np.pi*T(.28)/.28)**2,.35)
m.add(C[4]+2.4,moo(.6),.6)
beat(m,C[5],L,138,.75,55);waf(C[5]+.1,540);m.add(C[5]+1.05,moo(.6),.8);waf(C[5]+1.9,580,.7);m.add(C[5]+2.3,bell(1568),.4)
m.save(sys.argv[1])
