from synth import *
import sys
C=[0,2.0,4.6,7.0,9.2,11.6,14.0];L=16;m=Mix(L);g=m.g
am=sum(np.roll(bla(g,L,f),int(g.uniform(0,L)*sr)) for f in(120,150,190,220,170,135));m.add(0,lp(am,900)*env(len(am),.2,.4),.10)
for a in(.6,1.4,3.0,5.2,7.7,9.9,13.1,14.9): m.add(a,clink(),.14)
waltz(m,0,C[1],168,.9)
t=C[1];b=.1
for i in range(15): m.add(t+i*b,pluck(220*(1+i*.05),.12),.22);m.add(t+i*b,hat(g),.2)
m.add(C[1]+.95,clink(),.5);m.add(C[1]+1.55,whoosh(g,.6),1.0);m.add(C[1]+1.55,boom(g),.7);m.add(C[1]+1.85,clap(g),.8);m.add(C[1]+1.62,ring(),.25)
waltz(m,C[2],C[3],150,.45)
t=C[2]
while t<C[3]-.3: w=int(t*1.1)%2;m.add(t,bla(g,.42,150 if w==0 else 225),.8);t+=.45
for i,n in enumerate(('A3','C4','E4','G4','E4','C4')): m.add(C[3]+i*.36,pluck(NOTE[n],.6),.4);m.add(C[3]+i*.36,hat(g),.12)
m.add(C[3]+.9,shutter(g),.8);m.add(C[3]+1.7,shutter(g),.8)
waltz(m,C[4],C[5],196,.8)
for i in range(6): x=T(.09);m.add(C[4]+.3+i*.39,bp(g.normal(size=len(x)),300,1400)*np.exp(-x*40),.5)
m.add(C[4]+1.25,pluck(140,.5),.6)
m.add(C[5],wind(g,2.4)*env(int(2.4*sr),.1,.3),.7)
for i,n in enumerate(('E5','G5','C5','E5','D5','B4','C5')): m.add(C[5]+.05+i*.32,bell(NOTE[n],.7),.22)
waltz(m,C[6],L,190,.95);m.add(C[6],ring(),.25);m.add(10.2,moo(.6),.12)
# ober met de wankele stapel kopjes
for k in range(14): m.add(.08+k*.115,clink(),.22+.1*(k%3));m.add(.05+k*.142,tick(500),.35)
m.add(0,whoosh(g,.5),.8);m.add(.35,bla(g,.8,150),.5)
for k in range(12): m.add(C[6]+.1+k*.13,clink(),.18)
m.save(sys.argv[1])
