from synth import *
import sys
C=[0,2.1,5,7.9,11.2,14];L=16.5;m=Mix(L);g=m.g
def water(d,v=1): t=T(d);return (bp(g.normal(size=len(t)),1800,6500)*(.7+.3*np.sin(2*np.pi*13*t)))*env(len(t),.15,.3)*v
def whis(notes,at,l=.2,v=.18):
    for i,n in enumerate(notes): t=T(l*1.1);f=NOTE[n]*2;m.add(at+i*l,np.sin(2*np.pi*f*t+.4*np.sin(2*np.pi*6*t))*env(len(t),.03,.06),v)
beat(m,0,C[1],144,.65,55);m.add(0,ring(),.3)
for k in range(10): m.add(.1+k*.19,tick(1700),.25)
m.add(C[1],water(2.8),.3);whis(('E4','G4','C5','B4','A4','G4','E4'),C[1]+.4,.24);m.add(C[1]+1.8,moo(.6),.45);waltz(m,C[1],C[2],160,.35)
m.add(C[2],water(1.4),.3);waltz(m,C[2],C[2]+.7,160,.35);beat(m,C[2]+.8,C[3],160,.75,55);m.add(C[2]+.8,whoosh(g,.5),.8)
for a in(1.5,1.75,2.1): m.add(C[2]+a,bla(g,.3,150+60*a),.7)
beat(m,C[3],C[4],138,.5,49);m.add(C[3]+.2,water(2.9),.35);whis(('C5','E5','G5','E5'),C[3]+1.0,.2);m.add(C[3]+.9,whoosh(g,.25),.5)
m.add(C[4],water(1.0),.3);z=T(.45);m.add(C[4]+.6,np.sin(2*np.pi*2900*z)*(.6+.4*np.sin(2*np.pi*34*z))*env(len(z),.01,.05),.4);m.add(C[4]+1.2,pluck(147,.6),.6);m.add(C[4]+1.45,pluck(110,.8),.6);m.add(C[4],cheer(g,2.6)*.4,.3)
beat(m,C[5],L,138,.8,55);m.add(C[5],ring(),.25);m.add(C[5]+1.2,moo(.6),.3)
m.save(sys.argv[1])
