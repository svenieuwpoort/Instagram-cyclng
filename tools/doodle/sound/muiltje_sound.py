from synth import *
import sys
C=[0,2.7,5.0,7.6,9.9,12.5];L=16.4;m=Mix(L);g=m.g
def glas(at,v=1):                       # glas dat breekt
    m.add(at,boom(g,90,.25),.8*v)
    for j in range(9): m.add(at+j*.035+g.random()*.02,bell(1800+g.random()*2600,.35),.22*v);m.add(at+j*.03,clink(),.45*v)
# modder die rondvliegt, dan twee keer krak
m.add(0,boom(g,52,.5),1.2);m.add(.05,whoosh(g,.8),1.0);
for a in (.35,.8,1.15,2.1): m.add(a,boom(g,70,.18),.7);m.add(a,whoosh(g,.16),.8)
m.add(.2,cheer(g,2.2)*env(int(2.2*sr),.1,.5),.35)
beat(m,0,C[1],150,.6,49,lead=False);glas(1.5);glas(1.85)
for a in C[1:]: m.add(a,boom(g,78,.3),.95);m.add(a,whoosh(g,.3),.5)
beat(m,C[1],C[2],146,.6,52,lead=False);glas(C[1]+.03,.9);glas(C[1]+.47,.9);m.add(C[1]+1.1,bla(g,.4,170),.5);m.add(C[1]+1.5,bla(g,.4,140),.5)
# koe sleutelt in de pits
beat(m,C[2],C[3],140,.5,60)
for j in range(9): m.add(C[2]+.15+j*.24,clink(),.8);m.add(C[2]+.15+j*.24,tick(300+(j%3)*90),.5)
m.add(C[2]+1.05,moo(.6),.6)
# passen
beat(m,C[3],C[4],132,.55,50,lead=False)
for j in range(8): m.add(C[3]+.2+j*.25,tick(420+j*60),.45)
m.add(C[3]+.3,bla(g,.6,115),.6);m.add(C[3]+1.25,moo(.4),.5)
# finish
beat(m,C[4],C[5],152,.75,60);m.add(C[4]+.5,cheer(g,2.0)*env(int(2.0*sr),.05,.8),.7)
for j,f in enumerate((523,659,784,1046)): m.add(C[4]+.1+j*.1,horn(f/2,.3),.3)
# eindvraag en de koe
beat(m,C[5],L,150,.8,55);m.add(C[5]+1.0,whoosh(g,.45),.8)
for j in range(4): m.add(C[5]+1.45+j*.09,clink(),.8)
m.add(C[5]+1.6,moo(.9),.9);m.add(C[5]+2.6,clap(g),.6);m.add(C[5]+2.85,clap(g),.7)
m.save(sys.argv[1])
