from synth import *
import sys
C=[0,2.3,4.9,7.3,10,12.4,15];L=17.5;m=Mix(L);g=m.g
MEL=[('A4',1),('C5',1),('E5',1),('A5',2),('E5',1),('F5',1),('E5',1),('D5',1),('E5',3)]
waltz(m,0,C[1],200,.95,MEL);m.add(0,ring(),.3);waltz(m,C[1],C[2],150,.5)
for k in range(9): z=T(.06);m.add(C[1]+.2+k*.13,bp(g.normal(size=len(z)),2500,7000)*np.exp(-z*50),.25)
m.add(C[1]+1.8,pluck(196,.5),.5);m.add(C[1]+2.0,pluck(147,.6),.5)
d=C[3]-C[2];x=T(d);m.add(C[2],bp(g.normal(size=len(x)),900,6000)*env(len(x),.1,.2),.28);m.add(C[2],wind(g,d),.7);m.add(C[2]+.2,boom(g,42,1.2),.8)
m.add(C[2]+.85,boom(g,70,.4),1.0);z=T(.12);m.add(C[2]+1.0,bp(g.normal(size=len(z)),1200,5000)*np.exp(-z*45),1.3);m.add(C[2]+1.75,boom(g,38,.9),.6)
waltz(m,C[3],C[4],214,.9,MEL)
for k in range(6): m.add(C[3]+.1+k*.42,tick(850),.35)
m.add(C[3]+1.4,bell(1568,.6),.25)
t=T(2.4);m.add(C[4],np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*31*t)>0)*(np.sin(2*np.pi*2.3*t)>.1)*.06*env(len(t),.05,.1),1);m.add(C[4]+.3,snore(g),.4);m.add(C[4]+1.4,snore(g),.4)
for i,n in enumerate(('A4','E4','C4','A3')): m.add(C[4]+.2+i*.45,acc(NOTE[n],.42),.35)
waltz(m,C[5],C[6],214,.9,MEL);m.add(C[5],cheer(g,2.6)*env(int(2.6*sr),.05,.3),.6);m.add(C[5]+.1,bell(988),.3)
t=C[6]+.1
for n,l in(('E5',.3),('D5',.3),('C5',.3),('A4',.7)): m.add(t,acc(NOTE[n],l*.95),.6);t+=l
m.add(C[6]+.3,tick(900),.4);m.add(t+.1,moo(.6),.2)
m.save(sys.argv[1])
