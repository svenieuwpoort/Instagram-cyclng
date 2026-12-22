from synth import *
import sys
T1,T2,T3,T4,T5=2.5,4.5,6.3,9.6,15.0;m=Mix(17.6);g=m.g
m.add(0,ring(),.4);m.add(0,cheer(g,2.6),.30);beat(m,0,T1,lead=False)
m.add(T1-.12,whoosh(g),.5);m.add(T1,cheer(g,2.0,1.15),.62);beat(m,T1,T2)
for k in range(9): m.add(T1+.05+k*.22,cowbell([540,610,500][k%3]),.16)
m.add(T2,wind(g,1.8)*env(int(1.8*sr),.1,.1),.55)                      # muziek valt weg
for k in range(4): m.add(T2+.15+k*.42,bp(T(.12)*0+np.sin(2*np.pi*np.cumsum(np.linspace(1500,2100,len(T(.12))))/sr)*env(len(T(.12)),.02,.05),1000,4000),.10)  # piepende ketting
m.add(T2+.8,moo(),.95)
m.add(T3-.12,whoosh(g),.5);beat(m,T3,T4-1.1,bpm=150)
t=T3
while t<T4-1.15: m.add(t,tick(),.22);t+=.11-.05*(t-T3)/2.2
m.add(T4-1.12,bell(988),.55);m.add(T4-1.12,cheer(g,1.5)*env(int(1.5*sr),.03,.7),.75);m.add(T4-1.12,kick(),1)
t=T4+.1;k=0
while t<14.1: m.add(t,tick(1500 if k%2 else 1900),.30);t+=.16;k+=1
m.add(T4,wind(g,8),.10)
for c in(9.75,10.4,10.95,11.65,12.05,12.7,13.4): m.add(c,clink(),.17)
for a in(11.36,12.28): m.add(a,ring(),.30);m.add(a,cheer(g,.8,.8)*env(int(.8*sr),.05,.4),.22 if a<12 else .10)
for s in(12.75,13.65,14.75,15.75,16.7): m.add(s,snore(g),.42 if s<15 else .2)
for i,f in enumerate((233,220,208,196)): t=T(.26 if i<3 else .8);p=2*np.pi*f*t+(.5*np.sin(2*np.pi*5.5*t) if i==3 else 0);m.add(14.1+i*.21,lp(np.sign(np.sin(p))*.6+np.sin(p),900)*env(len(t),.02,.08 if i<3 else .35),.34)
m.add(T5-.02,kick(),1);m.add(T5,ring(),.3);beat(m,T5,17.6,v=.72)
m.save(sys.argv[1])
