from synth import *
import sys
C=[0,2.3,4.7,7.2,9.7,12.4,15];L=17.5;m=Mix(L);g=m.g
beat(m,0,C[1]-.1,140,.65,49);m.add(0,ring(),.3);z=T(.5);m.add(C[1]-.75,bp(g.normal(size=len(z)),1500,5000)*env(len(z),.05,.1),.5)
m.add(C[1]-.05,boom(g,60,.6),1.1)
for f in(900,1400,2200,3100): z=T(.5);m.add(C[1]+.02+g.uniform(0,.1),np.sin(2*np.pi*f*z)*np.exp(-z*22),.3)
for k in range(4): m.add(C[1]+.7+k*.42,np.sin(2*np.pi*1000*T(.09))*env(int(.09*sr),.005,.02),.18)
for i,n in enumerate(('E4','D4','B3')): m.add(C[1]+.6+i*.5,acc(NOTE[n],.46),.35)
beat(m,C[2],C[3],126,.45,49,False)
for k in range(9): m.add(C[2]+.1+k*.27,tick(900),.25)
beat(m,C[3],C[4]-.35,140,.35,49,False)
for k in range(12): m.add(C[3]+k*.2,boom(g,60,.18),.3+.05*k)
z=T(.5);m.add(C[4]-.5,bp(g.normal(size=len(z)),500,4000)*np.linspace(0,1,len(z))**2,1.2)
beat(m,C[4],C[5],156,.95,55);m.add(C[4],cheer(g,2.7)*np.linspace(.2,1,int(2.7*sr)),.5);m.add(C[4],whoosh(g,.5),1.0)
m.add(C[5],kick(),1);m.add(C[5],cheer(g,2.6,1.1)*env(int(2.6*sr),.02,.5),.8);m.add(C[5]+.05,bell(988),.5);beat(m,C[5],C[6],140,.6,55)
waltz(m,C[6],L,180,.8);m.add(C[6]+.5,bla(g,.6,120),.55);m.add(C[6]+1.4,moo(.6),.35)
m.save(sys.argv[1])
