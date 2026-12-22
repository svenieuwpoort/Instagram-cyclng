from synth import *
import sys
C=[0,2.1,4.5,6.9,9.3,11.8,14.4];L=17;m=Mix(L);g=m.g
beat(m,0,C[1],136,.75,55);m.add(0,ring(),.3);m.add(.8,bla(g,.2,190),.5);m.add(1.2,whoosh(g,.7),.7)
for a in C[1:6]: m.add(a,boom(g,95,.25),.6)
beat(m,C[1],C[2],132,.35,55,False)
for i,n in enumerate(('C5','E5','D5','G5','E5','C5')): m.add(C[1]+.1+i*.36,pluck(NOTE[n],.4),.35)
beat(m,C[2],C[3],150,.7,49);m.add(C[2]+.5,horn(311,.18),.5);m.add(C[2]+.72,horn(233,.35),.5)
for k in range(4): m.add(C[2]+.6+k*.36,bla(g,.3,95+20*k),.7)
for k in range(11): m.add(C[3]+.1+k*(.2 if k<7 else .22),tick(1100+(k%2)*300),.45)
beat(m,C[3],C[3]+1.4,132,.4,55,False);m.add(C[3]+1.45,pluck(147,.6),.7);beat(m,C[3]+1.7,C[4],132,.4,55,False)
d=C[5]-C[4];x=T(d);m.add(C[4],bp(g.normal(size=len(x)),900,6000)*env(len(x),.1,.2),.13);m.add(C[4],wind(g,d),.4)
for i,n in enumerate(('E4','D4','C4','B3')): m.add(C[4]+.15+i*.42,acc(NOTE[n],.4),.45)
m.add(C[4]+1.0,moo(.9),.9)
waltz(m,C[5],C[6],184,1.0);m.add(C[5]+.1,ring(),.4);m.add(C[5]+.5,clink(),.4)
for k in range(5): z=T(.09);m.add(C[5]+.5+k*.45,bp(g.normal(size=len(z)),300,1400)*np.exp(-z*40),.4)
beat(m,C[6],L,136,.8,55);m.add(C[6],ring(),.25)
for k in range(5): m.add(C[6]+.1+k*.1,tick(1300+120*k),.3)
m.save(sys.argv[1])
