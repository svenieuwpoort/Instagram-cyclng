from synth import *
import sys
C=[0,2.72,6.52,9.24,13.05,15.77];L=18.4;m=Mix(L);g=m.g
for a in C[1:]: m.add(a,boom(g,78,.32),.95);m.add(a,ring() if a in(C[2],C[4]) else whoosh(g,.3),.4)
m.add(0,whoosh(g,.5),.9);m.add(0,boom(g,70,.35),.9);m.add(.05,cheer(g,2.2)*env(int(2.2*sr),.05,.6),.35)
beat(m,0,C[1],150,.62,55);m.add(1.35,moo(.6),.5)
for j in range(4): m.add(.45+j*.31,cowbell(480+60*(j%2)),.3)
beat(m,C[1],C[2],150,.7,55)
k=0;t=C[1]+.2
while t<C[2]-.1: m.add(t,tick(1700+90*(k%4)),.16);t+=.2;k+=1
m.add(C[1]+1.4,cowbell(620),.35);m.add(C[1]+2.6,horn(330,.3),.22)
# plof, hijgen, koe
m.add(C[2]+.33,boom(g,52,.5),1.0);m.stil=[(C[4]+.5,C[4]+1.05)]
for j in range(6): n=int(.3*sr);m.add(C[2]+.35+j*.4,bp(g.normal(size=n),500,1800)*env(n,.12,.14),.34)
for j in range(7): m.add(C[2]+.15+j*.13*(1+j*.1),tick(2500),.16)
for j in range(4): m.add(C[2]+.3+j*.33,cowbell(480),.16)
m.add(C[2]+1.6,moo(.8),.6)
# lang stuk: wind en aftellen
w=wind(g,C[4]-C[3]);m.add(C[3],w*np.interp(np.arange(len(w))/sr,[0,1.2,3.4,3.7],[.2,.9,1.7,.4]),.8);beat(m,C[3],C[4],138,.55,50,lead=False)
for j,f in enumerate((784,880,988)): m.add(C[3]+1.35+j*.72,bell(f,.6),.45);m.add(C[3]+1.25+j*.72,whoosh(g,.3),.6)
m.add(C[3]+1.85,boom(g,78,.32),.9);m.add(C[3]+1.85,whoosh(g,.3),.4)
m.add(C[4],cheer(g,.55)*env(int(.55*sr),.03,.3),.55);m.add(C[4]+.02,bell(1046),.4);waltz(m,C[4],C[5],184,.6)
n=int(.5*sr);m.add(C[4]+.1,bp(g.normal(size=n),3500,9000)*env(n,.1,.2),.10)      # sissende bakplaat
m.add(C[4]+1.05,moo(.9),.8);m.add(C[4]+1.05,boom(g,70,.3),.7)   # eerst 0,45 s niets, dan de grap
beat(m,C[5],L,150,.78,55);m.add(C[5]+.25,clap(g),.6);m.add(C[5]+.5,clap(g),.7);m.add(L-.7,moo(.5),.35)
m.save(sys.argv[1])
