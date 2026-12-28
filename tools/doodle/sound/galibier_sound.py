from synth import *
import sys
C=[0,2.6,5.85,8.55,12.45,15.95];L=18.5;J=C[4]+1.85;m=Mix(L);g=m.g
for a in C[1:]: m.add(a,boom(g,78,.32),.95);m.add(a,ring() if a in(C[2],C[4]) else whoosh(g,.3),.4)
m.add(0,whoosh(g,.5),.9);m.add(0,boom(g,70,.35),.9);m.add(.05,cheer(g,2.2)*env(int(2.2*sr),.05,.6),.35)
beat(m,0,C[1],150,.62,55);m.add(1.2,moo(.6),.5)
for j in range(4): m.add(.45+j*.31,cowbell(480+60*(j%2)),.3)
beat(m,C[1],C[2],150,.7,55)
# profielen: tikkende klok, vrijloop in de afdaling (km 11,8 tot 16,8)
km=lambda k:C[1]+3.05*(k-.5)/18.4
k=0;t=C[1]+.2
while t<C[2]-.1: m.add(t,tick(1700+90*(k%4)),.16);t+=.2;k+=1
t=km(11.8)
while t<km(16.8): m.add(t,tick(3200),.2);t+=.045
m.add(km(11.8),whoosh(g,.9),.5);m.add(km(17),cowbell(620),.3)
# plof, hijgen, koe
m.add(C[2]+.1,whoosh(g,.5),.35);m.add(C[2]+.63,boom(g,52,.5),1.0);m.stil=[(J-.42,J)]
for j in range(5): n=int(.3*sr);m.add(C[2]+.65+j*.4,bp(g.normal(size=n),500,1800)*env(n,.12,.14),.34)
for j in range(4): m.add(C[2]+.3+j*.33,cowbell(480),.16)
m.add(C[2]+.12,bell(1318,.9),.25);m.add(C[2]+1.6,moo(.8),.6)
# lang stuk: wind, borden met een bel
w=wind(g,C[4]-C[3]);m.add(C[3],w*np.interp(np.arange(len(w))/sr,[0,1.2,3.4,3.8],[.2,.9,1.7,.4]),.8);beat(m,C[3],C[4],138,.55,50,lead=False)
for j,f in enumerate((784,880,988)): a=C[3]+(.17,1.22,2.11)[j];m.add(a,bell(f,.6),.45);m.add(a-.1,whoosh(g,.3),.5)
m.add(C[3]+1.9,boom(g,78,.32),.9);m.add(C[3]+1.9,whoosh(g,.3),.4)
# top, 0,4 s niets, flits en foto
m.add(C[4],cheer(g,.7)*env(int(.7*sr),.03,.3),.55);m.add(C[4]+.02,bell(1046),.4);waltz(m,C[4],C[5],184,.6)
for j in range(5): m.add(C[4]+.2+j*.13,cowbell(520),.2)
m.add(J,tick(2600),.8);m.add(J+.05,tick(1500),.7);m.add(J,boom(g,70,.3),.7);m.add(J+.12,moo(.9),.8)
beat(m,C[5],L,150,.78,55);m.add(C[5]+.25,clap(g),.6);m.add(C[5]+.5,clap(g),.7);m.add(L-.7,moo(.5),.35);m.add(L-.35,whoosh(g,.35),.6);m.add(C[4]+.95,cowbell(520),.25)
m.save(sys.argv[1])
