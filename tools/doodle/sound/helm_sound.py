from synth import *
import sys
C=[0,2.4,4.3,6.2,8.1,11.9];L=15.2;m=Mix(L);g=m.g
for a in C[1:]+[10.0]: m.add(a,boom(g,78,.32),.95);m.add(a,whoosh(g,.3),.4)
m.add(0,boom(g,48,.5),1.1);m.add(.42,boom(g,54,.5),1.0);m.add(.1,whoosh(g,.8),.9);m.add(.95,boom(g,60,.4),1.0)
for j,f in enumerate((523,659,784,1046)): m.add(.75+j*.09,bell(f,.7),.4)
beat(m,0,C[1],132,.55,49,lead=False);m.add(1.05,bla(g,.5,120),.5)
for k,a in enumerate(C[1:4]):
    beat(m,a,a+1.9,150,.65,55);m.add(a+.25,bla(g,.35,130+k*20),.7);m.add(a+.3,cheer(g,1.0)*env(int(1.0*sr),.03,.5),.45);m.add(a+.3,bell(784+k*130,.5),.35)
m.add(C[1]+.9,snore(g),.5)
for j in range(5): m.add(C[3]+.5+j*.12,clink(),.3)
# mijn beurt: helm denkt na, dan cafe
for j in range(8): m.add(C[4]+.15+j*.2,tick(700+j*60),.35)
m.add(C[4]+.3,bla(g,.9,105),.55);m.add(10.02,bla(g,.4,150),.8);m.add(10.1,horn(196,.5),.3);beat(m,10.0,C[5],150,.65,55);m.add(10.95,moo(.7),.75)
beat(m,C[5],L,150,.8,55)
for j in range(4): m.add(C[5]+.1+j*.12,bell(659+j*110,.4),.35)
m.add(C[5]+.9,clap(g),.6);m.add(C[5]+1.15,clap(g),.7);m.add(L-.8,moo(.5),.35)
m.save(sys.argv[1])
