from synth import *
import sys
V=[1.0,3.7,6.3,8.3,10.1,11.9,13.5,15.4];L=18.4;m=Mix(L);g=m.g
# drukpers: gestamp met ratel
def pers(s,e,v=1):
    t=s;k=0
    while t<e-.05:
        m.add(t,boom(g,82,.16),.3*v);m.add(t+.115,shutter(g),.16*v);t+=.23;k+=1
for a in(.02,.2): m.add(a,bla(g,.15,210),.8)
m.add(.0,ring(),.35);m.add(.45,ring(),.35)
for k in range(5): m.add(.3+k*.13,whoosh(g,.16),.55+.08*k)
m.add(1.0,boom(g,58,.5),1.0);m.add(1.02,moo(.9),.6)
beat(m,1.25,V[1],146,.75,55);pers(1.25,V[1],.7)
for i,s in enumerate(V[1:-1]):
    e=V[i+2];m.add(s,whoosh(g,.4),.85);m.add(s+.4,tick(1300+i*120),.7);beat(m,s+.42,e,146,.62,[49,55,52,58,55,49][i],lead=i%2==0);pers(s+.42,e,.7)
m.add(V[2]+.6,bell(1318,.8),.35);m.add(V[3]+.7,pluck(196,.5),.5);m.add(V[3]+.95,pluck(147,.7),.5)
m.add(V[4]+.8,clink(),.5);m.add(V[5]+.4,wind(g,1.1),.5);m.add(V[6]+.6,cowbell(),.35)
m.add(V[7],whoosh(g,.45),.8);beat(m,V[7]+.45,L,146,.85,55);m.add(V[7]+.8,moo(.9),.7)
m.save(sys.argv[1])
