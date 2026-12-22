from synth import *
import sys
C=[0,2.2,4.9,8.2,10.6];L=13;m=Mix(L);g=m.g
beat(m,0,C[1]-.25,156,.8,55);m.add(0,ring(),.3);m.add(0,cheer(g,2.2)*np.linspace(.2,1,int(2.2*sr)),.4);m.add(C[1]-.35,whoosh(g,.4),.8)
m.add(C[1],kick(),1);m.add(C[1],bell(988),.6);m.add(C[1],cheer(g,2.7,1.1)*env(int(2.7*sr),.02,.5),.8);beat(m,C[1]+.1,C[2],140,.6,55)
for k in range(7): m.add(C[1]+.2+k*.32,cowbell([540,610,500][k%3]),.22)
for k in range(3): m.add(C[2]+.1+k*.28,boom(g,85+15*k,.25),.8);m.add(C[2]+.4+k*.28,bell(NOTE[('C4','E4','G4')[k]],.7),.35)
beat(m,C[2]+.9,C[3],136,.55,55);m.add(C[2]+.9,cheer(g,1.4)*env(int(1.4*sr),.05,.5),.4)
waltz(m,C[3],C[4],176,.65);m.add(C[3]+.7,moo(.9),.8)
beat(m,C[4],L,136,.85,55);m.add(C[4],ring(),.25)
m.save(sys.argv[1])
