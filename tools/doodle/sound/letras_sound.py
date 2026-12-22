from synth import *
import sys
C=[0,2.2,11.4,14.2];L=17;m=Mix(L);g=m.g
def cumbia(s,e,bpm=100,v=1,root=110):
    b=60/bpm;t=s;k=0;mel=[0,3,7,12,10,7,3,7,5,8,12,15,12,8,7,3]
    while t<e-.02:
        m.add(t,kick(),.6*v)
        for h in(0,.25,.5,.75):
            if t+h*b<e: z=T(.05);m.add(t+h*b,bp(g.normal(size=len(z)),3000,9000)*np.exp(-z*60),(.45 if h==.5 else .22)*v)
        if t+.5*b<e: m.add(t+.5*b,bass(root*2**([0,0,5,7][k//2%4]/12),.22),.55*v)
        m.add(t,bass(root*2**([0,0,5,7][k//2%4]/12)/1,.2),.45*v)
        for h in(0,.5):
            if t+h*b<e: m.add(t+h*b,acc(root*4*2**(mel[(2*k+int(h*2))%16]/12),b*.42),.55*v)
        t+=b;k+=1
cumbia(0,C[1],104,.9);m.add(0,ring(),.3)
cumbia(C[1],C[1]+5.2,104,.75);cumbia(C[1]+5.2,C[2],86,.6)
for k,a in((13.8,.45),(21.5,.45)): m.add(C[1]+8.4*k/73.6,ring(),.3);m.add(C[1]+8.4*k/73.6+.2,clink(),.3)
m.add(C[1]+4.7,horn(277,.5),.4);x=T(4.2);m.add(C[1]+5,wind(g,4.2)*np.linspace(0,1,len(x)),.7)
m.add(C[1]+.5,bla(g,.7,160),.35)
for j in range(6): m.add(C[2]+.35+j*.2,boom(g,90+12*j,.2),.55);m.add(C[2]+.35+j*.2,bell(NOTE[('C4','D4','E4','G4','A4','C5')[j]],.5),.25)
m.add(C[2]+1.6,cheer(g,1.2)*env(int(1.2*sr),.05,.5),.5);cumbia(C[3],L,104,.9);m.add(C[3]+.6,horn(311,.15),.5);m.add(C[3]+.8,horn(311,.25),.5)
m.save(sys.argv[1])
