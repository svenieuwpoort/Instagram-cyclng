from synth import *
import sys
C=[0,1.9,4.1,6.7,9.5,11.6,14.75];L=17.25;m=Mix(L);g=m.g
def zoef(d=.7): t=T(d);f=np.interp(t/d,[0,.45,1],[210,190,120]);return lp((2*np.cumsum(f)/sr)%2-1,1400)*np.sin(np.pi*t/d)**2*.5+whoosh(g,d)*.8
m.add(0,cheer(g,L)*env(int(L*sr),.02,.5),.26);m.add(0,ring(),.35)
beat(m,0,C[4],146,.72,55)
for a in(.35,.6,.85): m.add(a,zoef(),.7)
for i in(1,2,3): m.add(C[i],boom(g,80,.3),.8);m.add(C[i]+.05,whoosh(g,.5),.7)
for i,d in((1,1.1),(2,1.1),(3,1.1)):
    for k in range(9): m.add(C[i]+k*d/9,tick(1200+70*k),.26)
    m.add(C[i]+d,bell(988),.42)
m.add(C[3]+1.2,zoef(.8),.8);m.add(C[3]+1.55,cheer(g,1.2)*env(int(1.2*sr),.03,.5),.7);m.add(C[3]+1.55,bell(1318),.4)
waltz(m,C[4]+.75,C[6],172,.85);m.add(C[4]+.7,ring(),.35)
for a in(.6,1.05,1.45,2.2,2.6): m.add(C[4]+a,zoef(),.8)
for a in(1.2,2.1,3.2): m.add(C[4]+a,clink(),.4)
m.stil=[(12.74,12.99)];m.add(C[5]+1.5,moo(.8),.7);m.add(C[4]+.7,boom(g,90,.25),.7)
beat(m,C[6],L,146,.8,55);m.add(C[6],boom(g,80,.3),.7);m.add(C[6]+1.65,ring(),.6)
for k in range(4): m.add(C[6]+k*.55,tick(1100),.7);m.add(L-.8,moo(.5),.25)
for a in(C[4],C[5],C[5]+1.4): m.add(a,boom(g,80,.3),.9)
m.save(sys.argv[1])
