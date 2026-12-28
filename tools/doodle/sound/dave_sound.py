from synth import *
import sys
L=10.2;m=Mix(L);g=m.g
beat(m,0,3.85,132,.6,52);m.add(0,boom(g,58,.4),.9);m.add(.35,bla(g,.5,120),.7);m.add(1.4,moo(.5),.3);m.add(1.6,whoosh(g,2.2),.55)
m.stil=[(3.85,4.15)]
m.add(4.15,boom(g,40,.9),1.3);m.add(4.17,horn(147,.9),.55)
for j in range(12): m.add(4.37+j*.075,tick(500+j*70),.38)
m.add(5.85,whoosh(g,.25),.8);m.add(6.0,boom(g,70,.35),1.0)
for j in range(14): m.add(6.15+j*.11,tick(1500+(j%2)*300),.22)
m.add(6.6,bell(1047,.6),.4);m.add(7.0,bell(1319,.6),.45);m.add(7.15,moo(.8),.85);m.add(6.9,whoosh(g,.6),.5)
beat(m,8.2,L,140,.75,52);m.add(8.2,clap(g),.7);m.add(9.1,bla(g,.4,130),.5);m.add(L-.42,whoosh(g,.4),.8)
m.save(sys.argv[1])
