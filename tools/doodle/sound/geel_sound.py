from synth import *
import sys
C=[0,2.2,4.7,7.6,11.2,14.2];L=17;m=Mix(L);g=m.g
def tweet(f=2900):
    o=np.zeros(int(.34*sr))
    for a in(0,.15): t=T(.12);x=np.sin(2*np.pi*(f*t+700*np.sin(2*np.pi*9*t)/9))*env(len(t),.01,.05);i=int(a*sr);o[i:i+len(x)]+=x
    return o*.5
beat(m,0,C[1],132,.7,55);m.add(0,ring(),.3)
waltz(m,C[1],C[2],196,.7)
for a,n in((.5,'E4'),(1.2,'G4')): m.add(C[1]+a,bla(g,.25,130),.6)
m.add(C[1],wind(g,2.5),.3)
waltz(m,C[2],C[2]+1.7,170,.6)
for k in range(3): z=T(.14);m.add(C[2]+.2+k*.5,bp(g.normal(size=len(z)),2500,9000)*np.exp(-z*18),.35)
for k in range(6): z=T(.06);m.add(C[2]+1.75+k*.09,bp(g.normal(size=len(z)),1500,8000)*np.exp(-z*45),.5)
for i,n in enumerate(('C5','E5','G5')): m.add(C[2]+2.35+i*.07,bell(NOTE[n],.8),.3)
waltz(m,C[3],C[4],200,.7)
for a in(.9,1.3,1.7,2.0,2.25,2.6,2.9,3.15): m.add(C[3]+a,tweet(2600+g.uniform(-200,700)),.55)
m.add(C[3]+1.0,cheer(g,2.4)*env(int(2.4*sr),.1,.4),.35)
beat(m,C[4],C[4]+1.2,132,.7,55);m.add(C[4]+.2,cheer(g,.9),.3)
z=T(1.8);m.add(C[4]+1.2,bp(g.normal(size=len(z)),900,6000)*env(len(z),.05,.2),.25);m.add(C[4]+1.25,pluck(175,.5),.6);m.add(C[4]+1.5,pluck(131,.8),.6);m.add(C[4]+2.1,moo(.7),.35)
waltz(m,C[5],L,200,.85);m.add(C[5]+.7,tweet(),.6);m.add(C[5]+1.5,tweet(3200),.6);m.add(C[5]+2.1,tweet(2700),.5)
m.save(sys.argv[1])
