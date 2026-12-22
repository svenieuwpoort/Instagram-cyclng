from synth import *
import sys
C=[0,2.1,4.7,8.9,11.2,14];L=16.5;m=Mix(L);g=m.g
def pop(f=700): t=T(.08);return np.sin(2*np.pi*(f*t+50*t*t*f/90))*np.exp(-t*40)
def munch(): z=T(.09);return bp(g.normal(size=len(z)),300,1500)*np.exp(-z*38)
beat(m,0,C[1],128,.65,55);m.add(0,ring(),.3)
for k in range(4): m.add(.2+k*.42,munch(),.5)
beat(m,C[1],C[2],128,.4,55,False)
for k in range(5): m.add(C[1]+1.1+k*.16,pop(500+90*k),.6)
m.add(C[1]+1.8,boom(g,90,.25),.6);beat(m,C[2],C[3]-.7,148,.6,55);n=22
for k in range(n): m.add(C[2]+k*3.4/n,pop(420+28*k),.42);m.add(C[2]+k*3.4/n+.06,munch(),.35)
m.add(C[2]+3.42,bell(988),.55);m.add(C[2]+3.42,cheer(g,.8),.3)
beat(m,C[3],C[4],140,.6,49);m.add(C[3],wind(g,2.3),.35);m.add(C[3]+1.2,moo(.6),.3)
waltz(m,C[4],C[4]+1.7,190,.6)
for k in range(8): m.add(C[4]+.1+k*.2,munch(),.55)
z=T(.8);f=np.linspace(95,60,len(z));m.add(C[4]+1.75,lp(((np.cumsum(f)/sr*2)%2-1)*(1+.5*np.sin(2*np.pi*14*z)),500)*env(len(z),.05,.3),.7);m.add(C[4]+2.4,pluck(110,.5),.5)
beat(m,C[5],L,128,.8,55);m.add(C[5],ring(),.25)
m.save(sys.argv[1])
