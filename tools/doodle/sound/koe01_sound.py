from synth import *
import sys
C=[0,2.8,7.4,11.5,14.7,16.9];L=20.8;m=Mix(L);g=m.g
def bam(a,v=.8): m.add(a,boom(g,78,.32),v);m.add(a,whoosh(g,.3),.4)
def hap(a,v=.8): m.add(a,bp(g.normal(size=int(.09*sr)),900,5000)*np.exp(-T(.09)*40),v)
for a in C[1:]: bam(a)
beat(m,0,C[1]-.05,138,.6,55);m.add(0,whoosh(g,.9),1.3);m.add(.35,whoosh(g,.8),1.0)
for k in range(12): m.add(k*.07,tick(2600),.35)
m.add(.95,moo(.7),1.2);m.add(1.75,bla(g,.7,190),.7)
for k in range(5): m.add(1.05+k*.37,boom(g,70,.18),.45)
# eerste keer fietsen, steeds harder, stilte, hooiberg
waltz(m,C[1],C[1]+2.3,200,.65)
a=C[1]
while a<5.1: m.add(a,tick(2600),.35);a+=.15-.1*(a-C[1])/2.4
m.add(C[1]+.7,moo(.5),.8);m.add(C[1]+1.75,moo(.4),.9);m.add(C[1]+1.55,whoosh(g,.75),.9);m.stil=[(5.12,5.45)]
v=5.45;m.add(v,boom(g,52,.7),1.7);m.add(v,bp(g.normal(size=int(.5*sr)),500,4000)*np.exp(-T(.5)*9),1.0);m.add(v,horn(130,.35),.4);m.add(v+.55,moo(.6),1.0)
for k in range(6): m.add(v+.3+k*.16,tick(1000-k*90),.5)
beat(m,C[2],C[2]+2.5,138,.55,55);m.add(C[2]+2.55,wind(g,1.4)*env(int(1.4*sr),.2,.3),.9)
for k in range(3): m.add(C[2]+2.55+(k+.02)*.524,boom(g,120,.12),.5)
for j in range(5):
    a=C[2]+.3+j*.55;m.add(a-.22,bp(g.normal(size=int(.12*sr)),2500,7000)*np.exp(-T(.12)*20),.35)
    if j<3: m.add(a,bell(NOTE[('C5','E5','G5')[j]]*2,.6),.5)
    else: m.add(a,horn(150-j*8,.3),.55)
m.add(C[3]+.1,bla(g,.95,180),.7);beat(m,C[3],C[3]+1.4,138,.5,53,lead=False);m.add(C[3]+1.45,boom(g,60,.4),1.2)
for k in range(6): hap(C[3]+1.47+k*.16,1.0)
m.add(C[3]+2.5,bp(np.sign(np.sin(2*np.pi*72*T(.42)))+g.normal(size=int(.42*sr))*.4,60,700)*env(int(.42*sr),.03,.15),1.3);m.add(C[3]+2.8,pluck(98,.4),.5)
for k in range(12): m.add(C[4]+k*.062,tick(1200+k*60),.6)
m.add(C[4]+.75,boom(g,60,.6),1.4);m.add(C[4]+.78,horn(196,.5),.4);m.add(C[4]+1.05,moo(.35),.8)
beat(m,C[5],L,138,.8,55);m.add(C[5],ring(),.3);m.add(C[5]+.3,moo(.6),.9)
for k in(1,2,3): m.add(C[5]+.85*k,tick(1500),.9);m.add(C[5]+.85*k,bell(NOTE[('E5','G5','C5')[k-1]],.4),.4)
m.add(C[5]+2.2,bla(g,.5,200),.6);m.add(C[5]+3.1,moo(.5),.8)
m.save(sys.argv[1])
