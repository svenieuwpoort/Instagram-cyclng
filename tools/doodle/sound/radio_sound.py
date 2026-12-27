from synth import *
import sys
C=[0,2.6,5.0,7.6,10.2,12.4];L=15.6;m=Mix(L);g=m.g
m.add(0,boom(g,60,.4),1.0);m.add(.05,whoosh(g,.5),.8)
for a in C[1:]: m.add(a,whoosh(g,.3),.7);m.add(a+.05,boom(g,78,.3),.9)
beat(m,0,C[1],140,.6,49,lead=False)
for k,a in enumerate(C[1:5]): beat(m,a,C[k+2] if k+2<len(C) else L,146,.62,55)
# Dave praat door het oortje
for a,d,f in ((.5,.7,140),(3.0,.3,150),(3.5,.3,160),(4.0,.4,170),(5.6,.6,150)): m.add(a,bla(g,d,f),.6)
m.add(6.6,bell(880,.4),.4)
m.add(8.2,bla(g,.5,190),.5);m.add(9.0,bla(g,.3,120),.5)
m.add(11.0,bla(g,.7,130),.5);m.add(11.9,moo(.4),.35)
beat(m,C[5],L,150,.8,55)
m.add(C[5]+.9,clap(g),.6);m.add(C[5]+1.15,clap(g),.7);m.add(L-1.2,moo(.6),.6)
m.save(sys.argv[1])
