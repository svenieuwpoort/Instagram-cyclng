from synth import *
import sys
C=[0,2,6.2,11.6,15.9];L=18.5;m=Mix(L);g=m.g
def pop(f=880): t=T(.16);return (np.sin(2*np.pi*f*t)*(t<.07)+np.sin(2*np.pi*f*1.5*t)*(t>=.07))*np.exp(-t*14)
beat(m,0,C[2]-.15,124,.5,55)
for a in(.25,2.3,3.0,3.7): m.add(a,pop(),.7)
m.add(4.6,pop(1050),.7);m.add(4.75,cheer(g,1.2)*env(int(1.2*sr),.1,.6),.25)
d=C[3]-C[2];x=T(L-C[2]);r=bp(g.normal(size=len(x)),900,6000)*env(len(x),.2,.3);r[int((C[4]-C[2])*sr):]*=.0;m.add(C[2],r,.16)
for k in range(3): z=T(.22);m.add(C[2]+k*.02,np.sin(2*np.pi*(880+k*220)*z)*np.exp(-z*14),.12)
for a in(.5,1.3,2.1,3.0,4.0): m.add(C[2]+a,pop(660 if a<4 else 520),.8)
for i,n in enumerate(('A4','G4','E4','D4','C4')): m.add(C[2]+.6+i*.85,acc(NOTE[n],.5),.35)
m.add(C[3],wind(g,4.2),.35)
for i,n in enumerate(('E4','D4','C4','A3')): m.add(C[3]+.1+i*.42,acc(NOTE[n],.4),.5)
for k in range(4): m.add(C[3]+1.8+k*.27,cowbell(430),.3)
m.add(C[3]+2.5,moo(.9),1.0);waltz(m,C[3]+3.2,C[4],190,.6)
waltz(m,C[4],L,190,.95);m.add(C[4],ring(),.3);m.add(C[4]+.7,clink(),.4);m.add(C[4]+1.8,clink(),.3)
m.save(sys.argv[1])
