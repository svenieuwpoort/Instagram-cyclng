from synth import *
import sys
C=[0,2.1,5,9.4,12,16.5];L=16.5;m=Mix(L);g=m.g
def hum(d): t=T(d);return bp(g.normal(size=len(t)),350,1600)*(1+.3*np.sin(2*np.pi*11*t))*env(len(t),.1,.15)
beat(m,0,C[1],138,.7,55);m.add(0,ring(),.3);m.add(0,hum(2.1),.25)
beat(m,C[1],C[2],150,.45,49,False);x=T(2.9);m.add(C[1],bp(g.normal(size=len(x)),200,1100)*(.7+.3*np.sin(2*np.pi*1.7*x))*env(len(x),.05,.05),1.5);m.add(C[1]+1.4,bla(g,.5,240),.6)
m.add(C[2],whoosh(g,.5),.8);m.add(C[2],hum(4.4),.16);waltz(m,C[2]+.4,C[3],168,.85)
for a in(1.8,2.9,3.7): m.add(C[2]+a,clink(),.3)
for i,n in enumerate(('E5','G5','E5')): m.add(C[2]+2.6+i*.18,pluck(NOTE[n],.25),.35)
for k in range(7): m.add(C[3]+.15+k*.1,whoosh(g,.25),.35)
z=T(.5);f=np.linspace(700,180,len(z));m.add(C[3]+.75,np.sin(2*np.pi*np.cumsum(f)/sr)*env(len(z),.02,.1),.45)
x=T(1.7);m.add(C[3]+.9,bp(g.normal(size=len(x)),200,1100)*env(len(x),.05,.1),1.6);m.add(C[3]+1.2,moo(.7),.4)
beat(m,C[4],L,138,.85,55);m.add(C[4],ring(),.25);m.add(C[4],hum(4.4),.15)
m.save(sys.argv[1])
