from synth import *
import sys
C=[0,2,4.7,7.3,10.1,12.4,14.5];L=17;m=Mix(L);g=m.g
def slide(a,b,d=.28): t=T(d);f=np.linspace(a,b,len(t));return lp(np.sin(2*np.pi*np.cumsum(f)/sr),2500)*env(len(t),.03,.1)
beat(m,0,C[5],138,.68,55);m.add(0,ring(),.35);m.add(.35,whoosh(g,.8),1.0);m.add(1.1,moo(.7),.45)
for i in range(1,5): m.add(C[i],boom(g,80,.3),.75);m.add(C[i],whoosh(g,.4),.6)
for k in range(12): m.add(C[1]+.05+k*.115,tick(1200+70*k),.28)
m.add(C[1]+1.45,ring(),.35)
for k in range(11):
    m.add(C[2]+k*.13+.24,boom(g,120,.12),.45);z=T(.12);m.add(C[2]+k*.13+.2,bp(g.normal(size=len(z)),1800,5000)*np.exp(-z*30),.35)
z=T(1.0);m.add(C[2]+.4,bp(g.normal(size=len(z)),3000,9000)*np.exp(-z*2.5),.35);m.add(C[2]+.9,horn(330,.18),.3);m.add(C[2]+1.12,horn(330,.3),.3)
for k in range(9): m.add(C[3]+(k+1)*.178,boom(g,95,.12),.4);m.add(C[3]+(k+1)*.178,pluck(262*2**(k*2/12),.3),.35)
m.add(C[3]+1.75,bell(1046),.4);m.add(C[3]+2.1,moo(.5),.3)
m.stil=[(C[4]+.2,C[4]+.48)];m.add(C[4]+.5,cheer(g,1.7)*env(int(1.7*sr),.03,.4),.8);m.add(C[4]+.5,boom(g,70,.3),.8)
for a in(0,.45,.9,1.4,2.1,2.5,2.75,3.2,3.6,4.05):
    if a>.3: m.add(C[5]+a-.28,slide(500,1600),.12)
    m.add(C[5]+a,boom(g,55,.7),.85);z=T(.8);m.add(C[5]+a+.1,bp(g.normal(size=len(z)),2500,9000)*(g.uniform(size=len(z))>.985)*np.exp(-z*4)*4,.5)
m.add(C[5],cheer(g,4.6)*env(int(4.6*sr),.1,.6),.4);waltz(m,C[5]+.2,L,180,.75);m.add(C[5]+1.6,moo(.7),.3);m.add(C[6],bell(1318),.3);m.add(L-.42,whoosh(g,.42),1.1)
m.save(sys.argv[1])
