from synth import *
import sys
C=[0,2.4,4.6,6.8,9.0,11.2,13.4];L=17.0;m=Mix(L);g=m.g
m.add(0,boom(g,60,.4),1.0);m.add(.05,whoosh(g,.5),.8)
for a in C[1:]: m.add(a,whoosh(g,.3),.7);m.add(a+.05,boom(g,78,.3),.9)
beat(m,0,C[1],140,.6,49,lead=False)
for k in range(1,6): beat(m,C[k],C[k+1],146,.62,[55,52,57,50,55][k-1])
for j in range(5): m.add(.5+j*.13,tick(1200+j*160),.4)
for j in range(4): m.add(C[1]+.6+j*.2,clink(),.3)
m.add(C[2]+.8,bla(g,.3,200),.4);m.add(C[3]+.7,tick(900),.4);m.add(C[3]+1.2,tick(900),.4)
m.add(C[4]+.5,cheer(g,1.2)*env(int(1.2*sr),.03,.5),.5);m.add(C[5]+1.0,bla(g,.5,160),.4)
beat(m,C[6],L,150,.8,55)
m.add(C[6]+.9,clap(g),.6);m.add(C[6]+1.15,clap(g),.7);m.add(L-1.2,moo(.6),.6)
m.save(sys.argv[1])
