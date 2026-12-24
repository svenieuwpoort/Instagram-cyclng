from synth import *
import sys
C=[0,2.3,5.1,8.2,11.1,14.5];L=17.4;m=Mix(L);g=m.g
def siren(d,v=1):
    t=T(d);f=np.where(np.sin(2*np.pi*1.7*t)>0,740,555);return lp(np.sign(np.sin(2*np.pi*np.cumsum(f)/sr)),1700)*env(len(t),.03,.12)*v*.5
def fluit(d=.4): t=T(d);return np.sin(2*np.pi*2750*t+3*np.sin(2*np.pi*32*t))*env(len(t),.01,.06)
beat(m,0,.65,150,.7,55);m.add(0,siren(2.1),.3);m.add(.62,fluit(),.55);m.add(.72,whoosh(g,.3),.7);m.add(1.2,boom(g),.6);beat(m,1.25,C[1],150,.6,55)
beat(m,C[1],C[2],158,.8,55);m.add(C[1],whoosh(g,.5),.7)
for k in range(9): m.add(C[1]+.1+k*.118,tick(1500+k*60),.35)
m.add(C[1]+1.15,ring(),.6);m.add(C[1]+1.2,cheer(g,1.4),.35)
waltz(m,C[2],C[3],150,.45)
for a in(.7,.9,1.1): m.add(C[2]+a,bla(g,.17,130),.7)
for a in(1.7,1.9): m.add(C[2]+a,bla(g,.18,210),.6)
for k in range(8): m.add(C[2]+.25+k*.33,tick(3200),.2)
beat(m,C[3],C[4],126,.45,49);m.add(C[3]+.55,bell(1318,.9),.6);m.add(C[3]+.68,bell(1760,.9),.5)
for k in range(3): m.add(C[3]+1.5+k*.1,pluck((392,494,587)[k],.3),.5)
for k in range(3): m.add(C[3]+2.15+k*.17,pluck((330,262,196)[k],.35),.6)
waltz(m,C[4],C[4]+1.0,96,.5);m.add(C[4]+.45,fluit(.3),.4)
for a in(1.0,1.2,1.4,1.6): m.add(C[4]+a,bla(g,.17,135+20*a),.7)
m.add(C[4]+1.9,moo(.9),.55);waltz(m,C[4]+1.0,C[5],140,.4);m.add(C[4]+2.2,bla(g,.35,230),.8)
beat(m,C[5],L,142,.8,55);m.add(C[5],ring(),.3);m.add(C[5]+.9,moo(.7),.6);m.add(C[5]+1.9,siren(.6),.2)
m.save(sys.argv[1])
