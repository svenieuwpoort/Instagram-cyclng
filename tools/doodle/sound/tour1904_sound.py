from synth import *
import sys
C=[0,2.2,4.9,7.4,10.4,13,15.8];L=18;m=Mix(L);g=m.g
MEL=[('E5',1),('F5',1),('E5',1),('C5',2),('A4',1),('B4',1),('C5',1),('D5',1),('E5',3)]
waltz(m,0,C[1],216,.95,MEL);m.add(0,ring(),.3)
m.add(C[1],motor(g,2.7,55,95),.8);m.add(C[1]+.4,horn(277,.3),.6);m.add(C[1]+.8,horn(277,.5),.6)
for k in range(5): m.add(C[1]+1.1+k*.3,boom(g,120,.15),.5)
m.add(C[1]+1.2,bla(g,1.2,120),.5)
waltz(m,C[2],C[2]+.85,216,.6,MEL)
for k in range(8): z=T(.12);m.add(C[2]+.1+k*.09,np.sin(2*np.pi*g.uniform(3500,6000)*z)*np.exp(-z*40),.2)
m.add(C[2]+.9,boom(g,150,.15),.8);z=T(1.3);m.add(C[2]+.92,bp(g.normal(size=len(z)),3000,9000)*np.exp(-z*2),.6);m.add(C[2]+1.6,bla(g,.6,110),.4)
def whistle(d): t=T(d);return sum(np.sin(2*np.pi*f*t*(1+.004*np.sin(2*np.pi*6*t))) for f in(622,740,932))*env(len(t),.05,.15)*.4
m.add(C[3]+.1,whistle(.4),.6);m.add(C[3]+1.1,whistle(.3),.6);m.add(C[3]+1.5,whistle(.7),.6)
t=C[3];k=0
while t<C[4]-.1:
    z=T(.1);m.add(t,bp(g.normal(size=len(z)),200,1400)*np.exp(-z*22),.75 if k%4==0 else .4);t+=.125;k+=1
waltz(m,C[3],C[4],200,.4,MEL)
for k in range(4): m.add(C[4]+.5+k*.27,boom(g,95,.22),.8);z=T(.12);m.add(C[4]+.5+k*.27,bp(g.normal(size=len(z)),1500,6000)*np.exp(-z*20),.5)
m.add(C[4]+1.8,bell(988),.5);waltz(m,C[5],C[6],216,.9,MEL);m.add(C[5],cheer(g,2.7)*env(int(2.7*sr),.05,.3),.6)
waltz(m,C[6],L,200,.7,MEL);m.add(C[6]+.1,whistle(.35),.5);m.add(C[6]+1.2,moo(.6),.25);z=T(2.2);m.add(C[6],bp(g.normal(size=len(z)),900,6000)*env(len(z),.1,.3),.12)
m.save(sys.argv[1])
