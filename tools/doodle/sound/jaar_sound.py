from synth import *
import sys
C=[0,2,4.5,6.8,9.1,11.4,13.6];L=16.5;m=Mix(L);g=m.g
def slide(a,b,d=.5): t=T(d);f=np.linspace(a,b,len(t));return lp(np.sin(2*np.pi*np.cumsum(f)/sr),2500)*env(len(t),.03,.1)
beat(m,0,C[1],126,.6,55,False);m.add(0,ring(),.3)
for i,(a,b) in enumerate(((200,620),(620,240),(240,240),(240,420))): m.add(C[i+1],slide(a,b),.3);m.add(C[i+1]+.5,boom(g,80,.25),.5)
beat(m,C[1],C[4],132,.42,55);beat(m,C[4],C[5],132,.65,55)
for k in range(6): m.add(C[1]+.05+k*.1,tick(1400+90*k),.25)
x=T(.9);m.add(C[2]+.6,bp(g.normal(size=len(x)),3000,9000)*np.exp(-x*3),.35);m.add(C[2]+.9,bla(g,.4,120),.3)
for k in range(5): z=T(.09);m.add(C[3]+.4+k*.38,bp(g.normal(size=len(z)),300,1400)*np.exp(-z*40),.5)
m.add(C[4]+.4,cheer(g,1.8)*env(int(1.8*sr),.05,.4),.5)
for a in(.1,.7,1.4,2.3,2.9,3.6,4.2):
    m.add(C[5]+a-.3 if a>.3 else C[5],slide(500,1600,.28),.12);m.add(C[5]+a,boom(g,55,.7),.9);z=T(.8);m.add(C[5]+a+.1,bp(g.normal(size=len(z)),2500,9000)*(g.uniform(size=len(z))>.985)*np.exp(-z*4)*4,.5)
m.add(C[5],cheer(g,4.6)*env(int(4.6*sr),.1,.8),.4);waltz(m,C[5]+.2,L,176,.7);m.add(C[5]+2.0,moo(.7),.25)
m.save(sys.argv[1])
