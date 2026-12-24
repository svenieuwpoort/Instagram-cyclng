from synth import *
import sys
L=20.6;m=Mix(L);g=m.g;T1,DU,n=2.3,1.42,6;T2=T1+n*DU;T3=T2+1.5;T4=T3+3.5;T5=T4+2.9
def hijg(d=.3): t=T(d);return bp(g.normal(size=len(t)),700,2600)*np.sin(np.pi*t/d)**2
def fluit(d=.5): t=T(d);return np.sin(2*np.pi*2750*t+3*np.sin(2*np.pi*32*t))*env(len(t),.01,.06)
def zak(d=.5): t=T(d);f=np.linspace(520,170,len(t));return np.sin(2*np.pi*np.cumsum(f)/sr)*env(len(t),.02,.12)
m.add(0,cheer(g,1.5)*env(int(1.5*sr),.02,.5),.7);m.add(0,bell(988),.5)
for k in range(5): m.add(.1+k*.2,cowbell([540,610,500][k%3]),.25)
for k in range(6): m.add(.95+k*.22,hijg(.2),.5)
m.add(.75,whoosh(g,.4),.6);beat(m,.2,T1-.1,140,.45,55,lead=False)
# elke beurt een halve toon hoger, zodat het klimt
for i in range(n):
    a=T1+i*DU;r=55*2**(i/12*1.0);beat(m,a,a+DU-.03,60/(DU/4),.8,r);m.add(a,whoosh(g,.25),.6);m.add(a+.03,boom(g,80+8*i,.25),.7);m.add(a+.12,ring(),.3)
    if i: m.add(a+.15,zak(.55),.35);m.add(a+.3,hijg(.35),.5)
m.add(T2-.3,whoosh(g,.35),.9);m.add(T2,boom(g,48,.8),1.2);m.add(T2,cheer(g,1.7)*env(int(1.7*sr),.05,.3),.7);beat(m,T2,T3-.02,169,1,78)
# de kaart
m.add(T3,fluit(.6),.45);m.add(T3+.05,boom(g,60,.5),.9);m.add(T3+.1,cheer(g,3.2)*env(int(3.2*sr),.05,1.2),.45);m.add(T3+.4,bell(1318),.4)
for j in range(n): m.add(T3+.85+j*.17,clink(),.55);m.add(T3+.85+j*.17,pluck(NOTE[('C4','D4','E4','G4','A4','C5')[j]],.25),.5)
beat(m,T3+.2,T4-.1,138,.45,55)
# omgedraaid
m.add(T4,whoosh(g,.4),.7);waltz(m,T4+.1,T5-.05,184,.55);m.add(T4+.8,bell(784),.35);m.add(T4+1.9,ring(),.3)
beat(m,T5,L,138,.7,55);m.add(T5+.05,ring(),.25);m.add(T5+.85,bla(g,.4,200),.6);m.add(T5+1.7,moo(.8),.9)
m.save(sys.argv[1])
