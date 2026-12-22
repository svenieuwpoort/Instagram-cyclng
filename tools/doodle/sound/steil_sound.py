from synth import *
import sys
C=[0,2.2,4.6,7.2,9.8,12.6,14.6];L=17;m=Mix(L);g=m.g
def up(a,b,d=.7): t=T(d);f=np.linspace(a,b,len(t));return lp((2*np.cumsum(f)/sr)%2-1,1800)*env(len(t),.03,.1)
beat(m,0,C[1],132,.65,55);m.add(0,ring(),.3);m.add(0,up(120,170,1.6),.15)
for i,(a,b) in enumerate(((170,170),(170,260),(260,290),(290,440))): m.add(C[i+1],up(a,b),.3);m.add(C[i+1]+.7,boom(g,85,.25),.6)
beat(m,C[1]+.7,C[2],132,.5,55)
for k in range(17): m.add(C[2]+.7+k*.11,boom(g,130+g.uniform(-20,20),.1),.5)
for k in range(6): m.add(C[2]+.8+k*.3,tick(700),.3)
t=C[3]+.75
for n in('C4','E4','D4','C4','A3'): m.add(t,acc(NOTE[n],.33),.5);t+=.36
for k in range(4): m.add(C[3]+.8+k*.45,tick(500),.4)
m.add(C[4]+.75,bell(988),.35);z=T(1.6);f=np.linspace(900,220,len(z));m.add(C[4]+1.0,np.sin(2*np.pi*np.cumsum(f)/sr)*env(len(z),.05,.2),.35);m.add(C[4]+1.1,bla(g,1.2,230),.7);m.add(C[4]+1.0,bp(g.normal(size=len(z)),300,1500)*env(len(z),.1,.3),.5)
for k in range(9): m.add(C[5]+.1+k*(.26-.013*k),boom(g,160,.12),.6)
z=T(.3);m.add(C[5]+1.8,sum(np.sin(2*np.pi*f*z) for f in(900,1350,2100))*np.exp(-z*16),.4);m.add(C[5]+.9,moo(.7),.4)
beat(m,C[6],L,132,.8,55);m.add(C[6],ring(),.25)
m.save(sys.argv[1])
