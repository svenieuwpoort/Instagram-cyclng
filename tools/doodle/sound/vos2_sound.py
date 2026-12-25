from synth import *
import sys
T1,T2,T3,T4=2.3,9.1,11.3,13.8;L=16;m=Mix(L);g=m.g
m.add(0,wind(g,L)*env(int(L*sr),.3,.4),.10);waltz(m,0,T1,176,.9)
def ex(u): return u*u*(3-2*u)*.55+u*.45
waltz(m,T1,T2,214,.75);us=np.linspace(0,1,2000);xe=14*1.55;xs=.2+(xe-.3-.2)*ex(us)+.1
SC=['C5','D5','E5','F5','G5','A5']
for i in range(15):
    g_=1.25 if i==14 else .35;k=np.argmax(xs>=i*1.55-g_) if i else 0;t=T1+(T2-T1)*us[k]
    if i==14 and xs.max()<i*1.55-g_: t=T2-.3
    m.add(t,bell(523*2**(i/12),.6),.30);m.add(t,tick(1500),.3)
m.add(T2,cheer(g,2.1)*env(int(2.1*sr),.03,.6),.7);m.add(T2,bell(1046),.4)
for n,(a,l) in enumerate((('E4',.3),('D4',.3),('C4',.3),('A3',.8))): m.add(T3+.1+n*.32,acc(NOTE[a],l),.6)
m.add(T3+.62,pluck(180,.5),.5);m.add(T4-.9,bla(g,.5,120),.25)
waltz(m,T4,L,190,.9);m.add(T4,ring(),.2);m.add(5.0,moo(.7),.12)
# de was schiet voorbij, voetstappen, en het shirt dat krimpt
m.add(0,whoosh(g,1.1),1.2)
for k in range(12): m.add(1.15*(1-(1-k/12)**.45),pluck(1200-60*k,.12),.3)
t=0
while t<T2: m.add(t,tick(420),.3);t+=.21
m.add(T3+.75,pluck(620,.25),.7);m.add(T3+.35,whoosh(g,.45),.7);m.add(T4+1.2,moo(.6),.3)
m.save(sys.argv[1])
