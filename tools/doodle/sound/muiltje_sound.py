from synth import *
import sys
C=[0,2.6,4.9,7.2,9.8,12.3];L=15.4;m=Mix(L);g=m.g
# klok slaat twaalf, dan de schoen
m.add(0,bell(392,1.4),.9);m.add(0,boom(g,58,.4),1.0);m.add(.1,whoosh(g,.7),.8);m.add(.7,bell(392,1.2),.7)
for j,f in enumerate((1568,1976,2349,3136)): m.add(.95+j*.07,bell(f,.6),.35)
m.add(1.4,bell(392,1.1),.6);beat(m,0,C[1],140,.5,49,lead=False)
for a in C[1:]: m.add(a,boom(g,78,.3),.95);m.add(a,whoosh(g,.3),.5)
for k in (1,2):
    beat(m,C[k],C[k+1],148,.62,55+k*2);m.add(C[k]+.05,clink(),1.0);m.add(C[k]+.15,clink(),.8);m.add(C[k]+.75,bla(g,.4,150+k*30),.55);m.add(C[k]+1.4,moo(.4),.3)
for j in range(9): m.add(C[3]+.2+j*.24,tick(500+j*70),.4)
m.add(C[3]+.65,bla(g,.5,120),.55);beat(m,C[3],C[4],140,.5,52,lead=False)
beat(m,C[4],C[5],152,.72,60);m.add(C[4]+.3,cheer(g,2.0)*env(int(2.0*sr),.05,.8),.6)
for j,f in enumerate((523,659,784,1046)): m.add(C[4]+.1+j*.1,horn(f/2,.3),.28)
beat(m,C[5],L,150,.8,55);m.add(C[5]+.9,clap(g),.6);m.add(C[5]+1.15,clap(g),.7)
for j,f in enumerate((1568,1976,2349)): m.add(C[5]+.2+j*.08,bell(f,.6),.3)
m.add(L-.9,moo(.6),.45)
m.save(sys.argv[1])
