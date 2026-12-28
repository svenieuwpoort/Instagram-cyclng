from synth import *
import sys
C=[0,2.3,5.1,7.9,10.7,13.4,16.2];L=18.9;P=1.05;Q=[P,P,P,1.3,P,P,P];m=Mix(L);g=m.g
def fluit(f0,f1,d):  # schuiffluit: de neus groeit
    t=T(d);f=f0+(f1-f0)*(t/d)**.8;return np.sin(2*np.pi*np.cumsum(f)/sr)*env(len(t),.02,.12)*.7
# renner schiet voorlangs, neusje groeit
m.add(0,boom(g,60,.4),1.0);m.add(.02,whoosh(g,.6),1.0);m.add(.2,whoosh(g,.6),.9);m.add(.38,whoosh(g,.6),.9);beat(m,0,C[1],144,.62,50,lead=False)
m.add(P,fluit(420,760,.25),.45)
for a in C[1:]: m.add(a,whoosh(g,.3),.7);m.add(a+.05,boom(g,78,.3),.9)
# smoes in een zinnetje, tel stilte, dan klap en neus
for i,a in enumerate(C[1:6]):
    m.add(a+.15,bla(g,.55,150+i*14),.6);q=a+Q[i+1];m.add(q,boom(g,62,.35),1.2);m.add(q+.02,clap(g),.5);m.add(q,fluit(380,900+i*180,.3+i*.05),.55)
m.stil=[(a+.78,a+Q[i+1]-.01) for i,a in enumerate(C[1:6])]
for i,(a,b) in enumerate(zip(C[1:6],C[2:])): beat(m,a+Q[i+1],b,148,.6,55)
# 1 de berg komt omhoog, help
m.add(C[1]+P,boom(g,45,.6),1.0);m.add(C[1]+P+.5,bla(g,.35,260),.6)
# 2 druppels en de eend
for j in range(7): m.add(C[2]+P+.1+j*.2,tick(1100+260*(j%3)),.35)
for j in range(2): m.add(C[2]+P+.72+j*.17,bp(horn(420,.12),500,2600),.5)
# 3 kopjes op kopjes, en de buurman slaapt
for j in range(10): m.add(C[3]+Q[3]+.06+j*.07,clink(),.35)
m.add(C[3]+Q[3]+.95,snore(g),.7)
# 4 bord schuift erin, vriend valt om
m.add(C[4]+P,whoosh(g,.28),.8);m.add(C[4]+P+.63,boom(g,50,.4),1.3);m.add(C[4]+P+.66,bla(g,.6,105),.6)
# 5 zes fietsen aan de muur
for j in range(6): m.add(C[5]+P+j*.11,tick(1500+160*j),.8);m.add(C[5]+P+j*.11,ring(),.12)
m.add(C[5]+P+.95,whoosh(g,.2),.4);m.add(C[5]+P+1.27,ring(),.45)
# einde: neus schuift binnen, vogel landt, koe
beat(m,C[6],L,148,.8,55);m.add(C[6]+.1,fluit(300,700,.45),.45);m.add(C[6]+1.05,tick(2600),.6);[m.add(C[6]+1.46+j*.36,tick(2700+j*120),.6) for j in range(2)];m.add(C[6]+1.3,moo(.9),.9);m.add(L-.4,whoosh(g,.4),.6)
m.save(sys.argv[1])
