from synth import *
import sys
L=18.6;m=Mix(L);g=m.g;T1,DU=2.2,2.3;T2=T1+4*DU;T3=T2+3.8
def belletje(d=.9): t=T(d);return (np.sin(2*np.pi*1950*t)+.6*np.sin(2*np.pi*2870*t))*(np.sin(2*np.pi*17*t)>0)*env(len(t),.01,.15)
def krijt(): t=T(.07);return bp(g.normal(size=len(t)),2500,7000)*np.exp(-t*30)
def plop(): t=T(.14);return np.sin(2*np.pi*(260*t+900*t*t))*np.exp(-t*20)
m.add(0,belletje(.95),.45)
for k in range(9): m.add(.05+k*.1,krijt(),.5)
for k in range(6): m.add(.9+k*.21,bla(g,.13,(330,250,400)[k%3]),.4)
beat(m,.3,T1-.15,138,.55,55);m.add(1.5,moo(.5),.5)
for i in range(4):
    a=T1+i*DU;m.add(a,whoosh(g,.32),.7);m.add(a+.28,whoosh(g,.42),.7);m.add(a+.72,plop(),1.0);m.add(a+.72,boom(g,75,.3),.8);m.add(a+.78,bell(NOTE[('C5','D5','E5','G5')[i]],.8),.45);m.add(a+.85,cheer(g,1.1)*env(int(1.1*sr),.05,.4),.3)
    beat(m,a+.05,a+DU-.1,138,.5,(55,58,62,65)[i])
m.add(T1+3*DU+1.05,moo(.8),.9);m.add(T1+3*DU+1.5,bell(1568,.7),.3)
# de foto
for k in range(3): m.add(T2+.15+k*.36,tick(1300),1.0);m.add(T2+.15+k*.36,pluck(523,.15),.4)
m.add(T2+.95,whoosh(g,.3),.6);m.add(T2+1.2,moo(.35),.9);m.add(T2+1.25,shutter(g),1.6);m.add(T2+1.27,boom(g,60,.4),.8)
waltz(m,T2+1.6,T3-.05,176,.55);m.add(T2+1.6,cheer(g,1.4)*env(int(1.4*sr),.05,.6),.3)
# de telefoon
for k in range(2): m.add(T3+.25+k*.35,tick(900),.5)
for a in(.9,1.3): m.add(T3+a,belletje(.33),.6)
m.add(T3+1.05,bla(g,.14,240),.9);m.add(T3+1.7,clink(),.6)
for k,f in enumerate((0,0,0,0)): m.add(T3+1.88+k*.16,bla(g,.13,(210,190,220,170)[k]),.6)
for k,f in enumerate((233,220,208,185)): m.add(T3+2.6+k*.2,horn(f,.17 if k<3 else .4),.5)
m.save(sys.argv[1])
