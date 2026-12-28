from synth import *
import sys
L=12;m=Mix(L);g=m.g;G=101/12
# rollen van de gokkast: tik per beeldje, melodie loopt rond zodat de video naadloos opnieuw begint
beat(m,0,L,150,.6,55)
for k in range(L*12):
    if k%2==0: m.add(k/12,tick(1300+220*(k%6)),.45)
for k in range(int(L/.375)): m.add(k*.375,pluck(NOTE[('C5','E5','G5','E5','A5','G5','E5','D5')[k%8]],.2),.16)
m.add(0,ring(),.25);m.add(0.02,whoosh(g,.3),.6)
for j,n in enumerate(('C5','E5','G5')): m.add(G+j*.07,bell(NOTE[n]*2,.8),.55)
m.add(G,moo(.5),.8);m.add(G+.05,cheer(g,.9)*env(int(.9*sr),.03,.5),.35)
m.save(sys.argv[1])
