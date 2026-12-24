from synth import *
import sys
C=[0,2.8,7.4,11.5,14.7,16.9];L=20.8;m=Mix(L);g=m.g
beat(m,0,C[1]-.05,138,.6,55);m.add(.05,moo(.6),.9);m.add(.45,moo(.7),1.1);m.add(1.4,bla(g,.7,190),.7)
for k in range(6): m.add(.1+k*.45,boom(g,70,.18),.5)
# eerste keer fietsen, dan de hooiberg in
waltz(m,C[1],C[1]+2.45,190,.65)
for k in range(18): m.add(C[1]+k*.14,tick(2600),.35)
m.add(C[1]+1.0,moo(.6),.8);m.add(C[1]+1.7,ring(),.3);v=C[1]+2.55;m.add(v-.3,whoosh(g,.35),1.0);m.add(v,boom(g,55,.6),1.5);m.add(v,bp(g.normal(size=int(.5*sr)),500,4000)*np.exp(-T(.5)*9),.8);m.add(v+.35,moo(.6),.8)
for k in range(5): m.add(v+.9+k*.17,tick(900-k*90),.5)
beat(m,C[2],C[3]-.05,132,.55,55)
for j in range(5):
    a=C[2]+.42+j*.6
    if j<3: m.add(a,bell(NOTE[('C5','E5','G5')[j]]*2,.6),.5)
    else: m.add(a,horn(150,.25),.55)
m.add(C[3],whoosh(g,.3),.6);m.add(C[3]+.15,bla(g,.95,180),.7);beat(m,C[3],C[3]+1.2,132,.45,53,lead=False)
for k in range(7): m.add(C[3]+1.25+k*.2,bp(g.normal(size=int(.09*sr)),900,5000)*np.exp(-T(.09)*40),.8)
m.add(C[3]+2.6,pluck(110,.5),.6);m.add(C[3]+2.75,pluck(98,.5),.6)
for k in range(14): m.add(C[4]+k*.065,tick(1200+k*60),.6)
m.add(C[4]+.95,boom(g,60,.6),1.3);m.add(C[4]+.98,horn(196,.5),.4);m.add(C[4]+1.2,moo(.35),.7)
beat(m,C[5],L,138,.75,55);m.add(C[5],ring(),.3);m.add(C[5]+.55,moo(.7),1.0);m.add(C[5]+1.4,bell(1568),.4);m.add(C[5]+1.6,bla(g,.8,200),.5);m.add(C[5]+2.9,moo(.7),.9)
m.save(sys.argv[1])
