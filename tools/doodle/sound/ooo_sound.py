from synth import *
import sys
C=[0,2.3,5.1,7.9,10.7,13.5,16.2];L=18.8;P=1.0;m=Mix(L);g=m.g
m.add(0,boom(g,60,.4),1.0);m.add(.05,whoosh(g,.6),.9);m.add(.3,whoosh(g,.5),.6);m.add(.6,moo(.45),.55)
beat(m,0,C[1],140,.6,49,lead=False)
for a in C[1:]: m.add(a,whoosh(g,.3),.7);m.add(a+.05,boom(g,78,.3),.9)
# typen, een tel niets, dan ping en klap: de waarheid
for a in C[1:6]:
    for j in range(7): m.add(a+.12+j*.075,tick(1900+230*(j%3)),.3)
    m.add(a+P,boom(g,62,.35),1.2);m.add(a+P,bell(1318,.7),.5);m.add(a+P+.02,clap(g),.5)
m.stil=[(a+.72,a+P-.01) for a in C[1:6]]
for a,b in zip(C[1:6],C[2:]): beat(m,a+P,b,146,.62,55)
# 1 storm en een wandelende koe
w=wind(g,1.8);m.add(C[1]+P,w*env(len(w),.05,.4),1.3)
for j in range(5): m.add(C[1]+P+.1+j*.33,cowbell(520),.25)
# 2 tandarts: papiertje valt, koe
m.add(C[2]+P+.1,whoosh(g,.3),.6);m.add(C[2]+P+.4,moo(.6),.6)
# 3 vergadering: geklets
m.add(C[3]+P+.32,bla(g,.55,150),.6);m.add(C[3]+P+.78,bla(g,.5,190),.6)
# 4 gordijn open, klik, klik
m.add(C[4]+P,whoosh(g,.25),.6)
for j in range(3): m.add(C[4]+P+j*.8,tick(900),1.2);m.add(C[4]+P+j*.8,tick(2400),.8)
m.add(C[4]+P+.72,bla(g,.55,120),.5)
# 5 nacht: krekels
for j in range(8):
    for q in range(3): m.add(C[5]+P+.1+j*.21+q*.03,tick(4600),.16)
m.add(C[5]+P+.72,bla(g,.5,110),.55)
beat(m,C[6],L,150,.8,55);m.add(C[6]+.45,bell(1046,.5),.4);m.add(C[6]+.5,moo(.9),.95);m.add(L-.45,whoosh(g,.45),.7)
m.save(sys.argv[1])
