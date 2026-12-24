from synth import *
import sys
C=[0,2.6,5.4,8.5,11.6,14.4,18.6];L=22;m=Mix(L);g=m.g
def krak(): z=T(.07);return bp(g.normal(size=len(z)),900,5200)*np.exp(-z*45)
def tv(s,e,v=.22):  # commentator die ver weg doorpraat
    x=bla(g,e-s,150);m.add(s,bp(x,500,2200),v)
def tik(s,e):
    k=0
    while s<e: m.add(s,tick(1500 if k%2 else 2000),.5);s+=.5;k+=1
beat(m,0,C[1]-.05,132,.65,55);tv(.1,C[1],.3);m.add(0,cheer(g,1.2)*env(int(1.2*sr),.03,.5),.35)
for k in range(5): m.add(.35+k*.4,krak(),.55)
m.add(C[1],bell(988),.45);beat(m,C[1],C[2]-.05,132,.55,55);tv(C[1],C[2],.3);m.add(C[1]+.35,bla(g,.9,190),.6)
for k in range(5): m.add(C[1]+1.3+k*.28,krak(),.6)
# helikopter boven het kasteel
m.add(C[2],bell(880),.45);waltz(m,C[2],C[3]-.1,170,.5)
for k in range(34): m.add(C[2]+k*.088,bp(g.normal(size=int(.05*sr)),90,500)*np.exp(-T(.05)*50),.5)
m.add(C[2]+.3,bla(g,.7,230),.6);m.add(C[2]+1.4,pluck(NOTE['G5'],.4),.4)
m.add(C[3],bell(784),.45);m.add(C[3]+.02,boom(g,110,.2),.7);beat(m,C[3],C[3]+1.3,120,.4,53,lead=False);m.add(C[3]+.35,bla(g,.8,260),.65);m.add(C[3]+1.4,bla(g,.8,170),.7);beat(m,C[3]+2.3,C[4]-.05,120,.4,53);tv(C[3],C[4],.2)
m.add(C[4],bell(659),.45);tik(C[4]+.1,C[5]-.1);tv(C[4],C[5],.16)
for k in range(3): m.add(C[4]+.15+k*.92,snore(g),1.0)
for k in range(4): m.add(C[4]+1.0+k*.16,krak(),.75)
m.add(C[4]+1.85,moo(.4),.5)
F=C[5]+2.2;beat(m,C[5],F,160,.85,62);m.add(C[5],cheer(g,2.2)*env(int(2.2*sr),.1,.1),.7);m.add(C[5]+.05,horn(233,.5),.5);m.add(C[5]+.3,moo(.5),1.0);m.add(C[5]+.95,moo(.5),1.0);m.add(C[5]+1.5,moo(.55),1.1);m.add(C[5]+.15,snore(g),.8);m.add(C[5]+1.2,snore(g),.8)
m.add(F+.02,boom(g,70,.4),1.0);m.add(F+.3,bla(g,.55,200),.75);tik(F+.1,F+.9);m.add(F+1.0,moo(.45),.9)
beat(m,C[6],L,120,.55,55);m.add(C[6]+.3,snore(g),.9);m.add(C[6]+1.35,snore(g),.9);m.add(C[6]+2.4,snore(g),.8);m.add(C[6]+2.95,ring(),.2)
m.save(sys.argv[1])
