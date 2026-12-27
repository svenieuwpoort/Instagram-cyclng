from synth import *
import sys
C=[0,2.4,4.2,6.0,7.8,9.6,11.4,14.2];L=18.4;m=Mix(L);g=m.g
for a in C[1:]: m.add(a,boom(g,78,.32),.95);m.add(a,whoosh(g,.3),.4)
m.add(0,whoosh(g,.5),.9);m.add(0,boom(g,70,.35),.9);beat(m,0,C[1],150,.7,55)
for j in range(5): m.add(.12+j*.13+.28,pluck(440*2**(j*2/12),.25) if 'pluck' in globals() else tick(1500+j*150),.5)
# a: snurken voor de tv
for j in range(2): m.add(C[1]+.25+j*.8,snore(g),.8)
beat(m,C[1],C[2],96,.35,49,lead=False)
# b: publiek en bier
m.add(C[2],cheer(g,1.7)*env(int(1.7*sr),.05,.4),.6);beat(m,C[2],C[3],150,.6,55);m.add(C[2]+.9,clink(),.6);m.add(C[2]+1.2,horn(330,.3),.25)
# c: gerammel over de kasseien
k=0;a=C[3]+.05
while a<C[4]-.05: m.add(a,boom(g,95+30*(k%3),.07),.5);m.add(a+.03,tick(900+200*(k%4)),.25);a+=.075;k+=1
m.add(C[3]+.9,bell(1568,.7),.4)
# d: op en neer, bordjes
beat(m,C[4],C[5],138,.6,52)
for j in range(3): m.add(C[4]+.25+j*.52,whoosh(g,.25),.5);m.add(C[4]+.3+j*.52,bell(660+j*110,.4),.35)
# e: wind en bladeren, koe kauwt
w=wind(g,C[6]-C[5]);m.add(C[5],w,.9);waltz(m,C[5],C[6],150,.45);m.add(C[5]+1.0,moo(.6),.4)
# mijn volgorde: tik per kaart, koe protesteert
beat(m,C[6],C[7],150,.6,55,lead=False)
for j in range(5): m.add(C[6]+.15+j*.16+.22,bell(1046-j*90,.35),.4)
m.add(C[6]+1.62,moo(.9),.8)
beat(m,C[7],L,150,.8,55)
for j in range(5): m.add(C[7]+.1+j*.13,tick(1400+j*160),.4)
m.add(C[7]+.9,clap(g),.6);m.add(C[7]+1.15,clap(g),.7);m.add(L-.8,moo(.5),.35)
m.save(sys.argv[1])
