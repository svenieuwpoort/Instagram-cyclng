from synth import *
import sys
C=[0,2.7,5.6,8.5,11.6,14.5,17.1];L=19.8;m=Mix(L);g=m.g
def zoef(d=.7): t=T(d);f=np.interp(t/d,[0,.45,1],[210,190,120]);return lp((2*np.cumsum(f)/sr)%2-1,1400)*np.sin(np.pi*t/d)**2*.4+whoosh(g,d)*.8
for a in C[1:]+[C[1]+1.25,C[3]+1.3,C[4]+1.25]: m.add(a,boom(g,80,.3),.85)
beat(m,0,C[5],138,.62,55);m.add(0,ring(),.35)
for a in(.1,.35,.6,.85,1.1): m.add(a,zoef(.6),.6)
m.add(1.6,pluck(784,.4),.45)
for k in range(10): m.add(C[1]+k*.1,pluck(392*2**(k/12),.2),.22)
m.add(C[1]+.45,pluck(262,.4),.5);m.add(C[1]+1.9,moo(.5),.25)
m.add(C[2],wind(g,2.9)*env(int(2.9*sr),.05,.2),.5);m.add(C[2]+.7,cheer(g,1.0)*env(int(1.0*sr),.1,.4),.2)
for a in(1.0,1.35,1.7): m.add(C[2]+a,bla(g,.28,190),.4)
m.add(C[3]+.4,cheer(g,2.4)*env(int(2.4*sr),.1,.5),.55);m.add(C[3]+1.3,bell(1046),.4)
for k in range(17): m.add(C[4]+.7+k*.11,tick(1100+60*k),.3);m.add(C[4]+.7+k*.11,pluck(300+22*k,.12),.18)
m.add(C[4]+2.45,bell(1318),.5);m.add(C[4]+2.5,cheer(g,.6)*env(int(.6*sr),.05,.2),.5);m.add(C[4]+.45,moo(.5),.3)
waltz(m,C[5],C[6],178,.85)
for k in range(3): m.add(C[5]+.4+k*.4,ring(),.2)
beat(m,C[6],L,146,.8,55);m.add(C[6],cheer(g,2.6)*env(int(2.6*sr),.05,.4),.5);m.add(L-.9,moo(.5),.3)
m.save(sys.argv[1])
