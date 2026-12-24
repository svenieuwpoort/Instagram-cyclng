from synth import *
import sys
L=20.4;m=Mix(L);g=m.g;n,DU,T1=4,1.25,2.5;T2=T1+n*DU;T3=T2+2.4;T4=T3+4.2;T5=T4+3.0
def klop(): t=T(.12);return (np.sin(2*np.pi*150*t)+.6*bp(g.normal(size=len(t)),200,1400))*np.exp(-t*42)
def luik(): t=T(.2);return bp(g.normal(size=len(t)),900,4200)*env(len(t),.02,.05)*np.linspace(.4,1,len(t))
def hamer(): t=T(.09);return (np.sin(2*np.pi*1250*t)*.6+bp(g.normal(size=len(t)),800,5000))*np.exp(-t*55)
for k in range(4): m.add(.02+k*.22,klop(),1.3)
m.add(1.0,luik(),.9);m.add(1.28,moo(.5),.8);m.add(1.42,horn(170,.35),.35);beat(m,.5,T1-.1,138,.4,55,lead=False)
# elk lid: hamer, plaat aan de muur, belletje een trede hoger
for i in range(n):
    a=T1+i*DU;m.add(a,whoosh(g,.22),.7);m.add(a+.18,hamer(),.9);m.add(a+.32,hamer(),.7);m.add(a+.2,boom(g,85,.25),.6);m.add(a+.45,bell(NOTE[('C5','D5','E5','F5')[i]],.7),.4)
beat(m,T1,T2-.05,138,.6,58)
# wachten: klok en gesnurk
for k in range(9): m.add(T2+.1+k*.2,tick(1500 if k%2 else 2000),.8)
m.add(T2+.3,snore(g),.7);m.add(T2+1.35,snore(g),.7)
for k in range(3): m.add(T3-.42+k*.14,klop(),1.2)
beat(m,T3,T4-.05,138,.65,55)
for j in range(5):
    a=T3+.75+j*.42;m.add(a-.12,whoosh(g,.14),.4);m.add(a,boom(g,95,.25),1.2);m.add(a,klop(),1.1);m.add(a+.03,pluck(NOTE[('C4','E4','G4','C5','E5')[j]],.3),.6)
m.add(T3+2.6,cheer(g,1.4)*env(int(1.4*sr),.05,.5),.45);m.add(T3+3.0,bell(1318),.4)
m.add(T4+.05,shutter(g),.8);m.add(T4+.15,hamer(),.9);m.add(T4+.3,hamer(),.7);m.add(T4+.2,cheer(g,2.4)*env(int(2.4*sr),.05,.9),.5);beat(m,T4+.05,T5-.05,146,.7,62);m.add(T4+1.35,ring(),.35);m.add(T4+1.5,bell(1760),.4)
m.add(T5,luik(),.8);beat(m,T5+.1,L,138,.5,55);m.add(T5+.4,bla(g,.6,190),.6);m.add(T5+1.6,moo(.8),1.0)
m.save(sys.argv[1])
