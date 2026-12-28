from synth import *
import sys
C=[0,2.3,4.75,7.5,10.1,13.1,15.6];L=18.1;m=Mix(L);g=m.g
MEL=[('A4',1),('C5',1),('E5',1),('A5',2),('E5',1),('F5',1),('E5',1),('D5',1),('E5',3)]
def bam(a,v=.8): m.add(a,boom(g,78,.32),v);m.add(a,whoosh(g,.3),.4)
waltz(m,0,C[1],200,.95,MEL);m.add(0,ring(),.3);m.add(0,whoosh(g,.5),.6);m.add(.75,moo(.5),.45)
for a in C[1:]+[C[4]+1.5]: bam(a)
waltz(m,C[1],C[2],150,.5)
m.add(C[1]+.45,bla(g,.55,140),.7);m.add(C[1]+.78,pluck(330,.2),.5);m.add(C[1]+1.0,bell(784,.4),.35)
for k,n in enumerate(('C5','E5','G5')): m.add(C[1]+1.4+k*.09,bell(NOTE[n],.5),.35)
# storm: onweer, stilte, krak
x=T(.87);m.add(C[2],bp(g.normal(size=len(x)),900,6000)*env(len(x),.05,.02),.3);m.add(C[2],wind(g,.87),.8);m.add(C[2]+.28,boom(g,42,.42),1.0)
v=C[2]+1.2;z=T(.14);m.add(v,bp(g.normal(size=len(z)),1200,5500)*np.exp(-z*40),1.9);m.add(v,boom(g,58,.6),1.5);x=T(1.3);m.add(v+.05,bp(g.normal(size=len(x)),900,6000)*env(len(x),.02,.2),.26);m.add(v+.08,wind(g,1.25),.6);m.add(v+.42,boom(g,82,.3),1.1);m.add(v+.42,lp(g.normal(size=int(.12*sr)),700)*np.exp(-T(.12)*30),1.0);m.add(v+.75,boom(g,38,.7),.6)
m.stil=[(5.62,5.95)]
waltz(m,C[3],C[4],214,.9,MEL)
for k in range(6): m.add(C[3]+.1+k*.42,tick(850),.3)
m.add(C[3]+1.0,moo(.6),.8)
for k in range(6): m.add(C[3]+1.3+k*.22,bp(g.normal(size=int(.09*sr)),900,5000)*np.exp(-T(.09)*40),.7)
t=T(2.3);m.add(C[4],np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*31*t)>0)*(np.sin(2*np.pi*2.3*t)>.1)*.05*env(len(t),.05,.1),1);m.add(C[4]+.25,snore(g),.5);m.add(C[4]+1.35,snore(g),.4)
for i,n in enumerate(('A4','E4','C4')): m.add(C[4]+.1+i*.32,acc(NOTE[n],.3),.4)
for i,n in enumerate(('A4','C5','E5','A5')): m.add(C[4]+1.55+i*.14,bell(NOTE[n],.5),.35)
waltz(m,C[5],C[6],214,.9,MEL);m.add(C[5],cheer(g,2.6)*env(int(2.6*sr),.05,.3),.6);m.add(C[5]+.1,bell(988),.3)
waltz(m,C[6],L,214,.7,MEL);t=T(.5);tt=(np.sin(2*np.pi*740*t)+np.sin(2*np.pi*932*t)+.6*np.sin(2*np.pi*1108*t))*env(len(t),.03,.1);m.add(C[6]+.15,tt,.28);m.add(C[6]+.72,tt[:int(.3*sr)]*env(int(.3*sr),.02,.1),.28)
for k in range(9): m.add(C[6]+1.05+k*.15,bp(g.normal(size=int(.07*sr)),400,2500)*np.exp(-T(.07)*40),.5 if k%2 else .9)
m.save(sys.argv[1])
