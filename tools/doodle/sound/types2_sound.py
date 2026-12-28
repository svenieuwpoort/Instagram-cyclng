from synth import *
import sys
C=[0,2.0,4.3,6.6,8.9,11.2,13.5,16.0];L=18;m=Mix(L);g=m.g
def pop(f=900): t=T(.07);return np.sin(2*np.pi*(f*t+40*t*t*f/90))*np.exp(-t*45)
for a in C[1:7]: m.add(a+.18,pop(),.5);m.add(a+.65,pop(1250),.3)
beat(m,0,C[1],132,.75,55);beat(m,C[1],C[2],132,.35,55,False)
m.add(C[1],motor(g,1.3,45,75),.7);m.add(C[1]+1.3,motor(g,1.0,80,300)*np.linspace(1,.15,int(1.0*sr)),1.2);m.add(C[1]+1.9,whoosh(g,.5),1.0)
beat(m,C[2],C[3],132,.6,55)
m.add(C[2]+1.22,bp(g.normal(size=int(.32*sr)),2300,3600)*env(int(.32*sr),.02,.2),.8);m.add(C[2]+1.4,bla(g,.45,150),.6)
for i in range(7): m.add(C[2]+i*.19,clap(g)*.5,.35);m.add(C[2]+i*.19,tick(700),.4)
for a in(.1,.45): m.add(C[2]+a,bell(1568,.8),.35)
m.add(C[3],horn(233,.45),.8);m.add(C[3]+.55,horn(233,.8),.8);m.add(C[3],motor(g,2.3,38,44),.5)
for i in range(6):
    for d in(0,.12): m.add(C[3]+.1+i*.38+d,boom(g,90,.18),.5)
beat(m,C[4],C[5],132,.4,55,False);m.add(C[4],motor(g,2.3,120,150),.28)
z0=-23
for c in(-19,-11.5,-4):
    a=(c-z0)/9.6
    if a<2.2: m.add(C[4]+a,motor(g,.35,150,330),.5);m.add(C[4]+a+.38,boom(g,110,.25),.6);m.add(C[4]+a+.06,horn(620,.12),.35)
beat(m,C[5],C[6],132,.5,49);m.add(C[5],motor(g,2.3,50,54),.5)
for i in range(5): m.add(C[5]+.2+i*.45,tick(1000),.4)
m.add(C[5]+1.05,boom(g,70,.3),1.0);m.add(C[5]+1.12,bla(g,.4,120),.5)
t=T(2.5);m.add(C[6],np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*31*t)>0)*(np.sin(2*np.pi*2.3*t)>.1)*.06*env(len(t),.05,.1),1);m.add(C[6],motor(g,2.5,32,34),.4)
for a in(.2,.8): m.add(C[6]+a,snore(g),.5)
m.add(C[6]+.75,cheer(g,1.5)*np.linspace(.2,1,int(1.5*sr)),.5);m.add(C[6]+1.3,boom(g,80,.25),.8);m.add(C[6]+1.38,bla(g,.4,110),.6);m.add(C[6]+1.3,moo(.5),.12)
beat(m,C[7],L,132,.85,55);m.add(C[7],horn(311,.25),.4);m.add(C[7],ring(),.25)
m.add(0,motor(g,.95,60,190),1.0);m.add(.15,whoosh(g,.8),1.0);m.add(.9,horn(311,.25),.6)
for a in C[1:]: m.add(a,boom(g,80,.3),.9)
m.save(sys.argv[1])
