from synth import *
import sys
C=[0,2.4,4.8,7.2,9.6,12,14.4,16.4];L=18.5;m=Mix(L);g=m.g
def squelch(): z=T(.16);f=np.linspace(260,700,len(z));return (np.sin(2*np.pi*np.cumsum(f)/sr)*.5+bp(g.normal(size=len(z)),200,1200))*np.exp(-z*16)
waltz(m,0,C[1],176,.8);m.add(.2,bla(g,1.6,140),.5);m.add(0,ring(),.25)
beat(m,C[1],C[6],134,.42,55)
for i,a in enumerate(C[1:6]): m.add(a+.78,bla(g,(.55,.45,.6,.45,.8)[i],250),.75)
for k in range(9): m.add(C[2]+.1+k*.26,squelch(),.7)
for k in range(9): m.add(C[3]+.1+k*.25,boom(g,140,.12),.6)
z=T(2.4);m.add(C[4],bp(g.normal(size=len(z)),300,2500)*(.55+.45*np.sin(2*np.pi*.5*z))*env(len(z),.1,.2),.6)
t=T(.3)
for a in(.3,.65,1.7): m.add(C[4]+a,bp(((2*np.cumsum(np.linspace(1300,900,len(t)))/sr)%2-1),900,3500)*env(len(t),.03,.08),.3)
m.add(C[5],cheer(g,2.4)*env(int(2.4*sr),.05,.3),.5);m.add(C[5]+.4,clink(),.5);m.add(C[5]+1.2,clink(),.4)
z=T(2.2);m.add(C[5],bp(g.normal(size=len(z)),3500,9000)*env(len(z),.1,.2),.12)
for k in range(7): m.add(C[6]+.05+k*.27,cowbell([540,610,500][k%3]),.25)
m.add(C[6],cheer(g,2.0)*env(int(2.0*sr),.03,.3),.7);beat(m,C[6],C[7],134,.6,55)
beat(m,C[7],L,134,.85,55);m.add(C[7],ring(),.25);m.add(C[7]+.4,bla(g,.4,250),.6);m.add(C[7]+1.0,moo(.6),.35)
for k in range(8): m.add(C[7]+k*.25,cowbell([540,610][k%2]),.18)
m.save(sys.argv[1])
