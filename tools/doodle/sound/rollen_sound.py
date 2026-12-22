from synth import *
import sys
C=[0,2,4.8,11.6,13.9];L=16.5;m=Mix(L);g=m.g
def whirr(d,f=95): t=T(d);return (bp(g.normal(size=len(t)),250,900)*.5+lp(((2*f*t*(1+.004*np.sin(9*t)))%2-1),700))*env(len(t),.1,.2)
beat(m,0,C[1],132,.6,55,False);m.add(0,ring(),.3)
beat(m,C[1],C[1]+2.1,150,.8,55);m.add(C[1]+.2,bell(1568,.5),.2);m.add(C[1]+2.1,bell(988),.5);m.add(C[1]+2.15,cheer(g,.6),.3);m.add(C[1]+1.4,moo(.5),.25)
m.add(C[2],whirr(C[3]-C[2]),.32);t=C[2]
while t<C[3]-.1: m.add(t,tick(900),.75);m.add(t+.42,tick(700),.6);t+=.85
for a in(C[2]+1.7,C[2]+3.4,C[2]+5.1): m.add(a,pluck(196,.5),.6);m.add(a+.18,pluck(147,.7),.6)
for k in range(8): z=T(.05);m.add(C[2]+.5+k*.8,np.sin(2*np.pi*(1500*z+9000*z*z))*np.exp(-z*70),.35)
m.add(C[2]+2.3,moo(.8),.45);m.add(C[2]+4.6,snore(g),.35);m.add(C[2]+5.7,snore(g),.35)
m.add(C[3],whoosh(g,.4),.8);m.add(C[3]+.35,boom(g,90,.25),.5);m.add(C[3],whirr(C[4]-C[3]),.25)
for i,n in enumerate(('C5','E5','G5','C5','G5')): m.add(C[3]+.5+i*.22,bell(NOTE[n],.6),.28)
beat(m,C[4],L,132,.75,55);m.add(C[4],ring(),.3)
m.save(sys.argv[1])
