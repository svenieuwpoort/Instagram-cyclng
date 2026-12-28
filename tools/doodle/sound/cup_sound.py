from synth import *
import sys,os,json
deel=json.loads(os.environ.get('DATA') or '{}').get('part',1)
L=20.4;m=Mix(L);g=m.g;T1,DU,n=2.5,2.95,4;T2=T1+n*DU;T3=T2+2.7
def snaar(f,d=.5): t=T(d);return lp(((2*f*t)%2-1)+((2*f*1.007*t)%2-1),1700)*np.exp(-t*4)*env(len(t),.005,.08)
def trom(d,v=1):
    o=np.zeros(int(d*sr));k=0
    while k<d-.06: c=clap(g)*(.25+.75*k/d);i=int(k*sr);o[i:i+len(c)]+=c[:len(o)-i];k+=.055
    return o*v
# opening: trompetjes en trom
for a,f in((0,392),(.16,392),(.32,392),(.48,523),(.8,466),(.96,523)): m.add(a,horn(f,.14 if a<.4 or a==.8 else .3),.55);m.add(a,horn(f*.75,.14 if a<.4 or a==.8 else .3),.35)
m.add(.22,boom(g,48,.6),1.3);m.add(.22,clink(),.5);
if deel==2: m.add(.95,lp(np.sign(np.sin(2*np.pi*300*T(.4)*(1+.0*T(.4)))),1800)*env(int(.4*sr),.03,.15)*(1+.5*np.sin(2*np.pi*11*T(.4))),.5)
m.add(0,cheer(g,2.4)*env(int(2.4*sr),.05,.4),.5);beat(m,1.2,T1-.3,150,.6,55);m.add(T1-.35,whoosh(g,.4),.9)
# duels: spanning, botsing, eigen geluidje
for i in range(n):
    a=T1+i*DU;m.add(a,whoosh(g,.33),.8);m.add(a+.3,boom(g,50,.6),1.1);m.add(a+.3,cowbell(430),.5);m.add(a+.32,clink(),.4)
    r=(55,58,52,62)[i];k=0;q=a+.55
    while q<a+DU-.15: m.add(q,snaar(r*2*(1 if k%4<3 else 1.06),.3),.42);m.add(q,kick(),.55 if k%2==0 else 0);m.add(q+.12,hat(g),.18);q+=.24;k+=1
    m.add(a+.72,tick(1200),.5);m.add(a+.78,pluck(660),.4)
    if deel==1:
        if i==0: [m.add(a+1+j*.28,clink(),.7) for j in range(4)]
        if i==1: [m.add(a+.85+j*.17,bell(NOTE[('C5','E5','G5')[j]],.6),.4) for j in range(3)];m.add(a+1.5,ring(),.3)
        if i==2: m.add(a+.8,wind(g,1.9)*1.0,.9);[m.add(a+.9+j*.23,boom(g,120+20*(j%3),.14),.6) for j in range(8)]
        if i==3: [m.add(a+.9+j*.11,lp(g.normal(size=int(.07*sr)),900)*np.exp(-T(.07)*50),1.1) for j in range(12)]
    elif deel==2:
        if i==0: [m.add(a+.95+j*.3,pluck((330,392)[j%2],.2),.6) for j in range(6)]
        if i==1: [m.add(a+.85+j*.2,bell(NOTE[('E5','A5')[j]],.7),.45) for j in range(2)];m.add(a+.9,cheer(g,1.7)*env(int(1.7*sr),.1,.4),.35)
        if i==2: [m.add(a+.85+j*.22,bp(g.normal(size=int(.13*sr)),2500,6500)*env(int(.13*sr),.03,.05),.5) for j in range(8)];m.add(a+1.1,whoosh(g,.9),.5)
        if i==3: [m.add(a+.85+j*.26,lp(clap(g),1600),.9) for j in range(7)]
    m.add(a+DU-.5,trom(.45),.5)
# schema
m.add(T2,whoosh(g,.4),.8);beat(m,T2+.1,T3-.05,150,.7,55)
for k in range(8): m.add(T2+.15+k*.1,tick(900+k*120),.6)
m.add(T2+1.0,cheer(g,1.5)*env(int(1.5*sr),.05,.5),.45)
# slot: vier letters
m.add(T3,boom(g,78,.32),.9);m.add(T3,whoosh(g,.3),.4)
for k in range(4): m.add(T3+.3+k*.22,boom(g,95+18*k,.22),.9);m.add(T3+.3+k*.22,bell(NOTE[('C4','E4','G4','C5')[k]],.6),.45)
if deel==2:
    def be(d=.5): t=T(d);f=310*(1+.05*np.sin(2*np.pi*11*t));return bp(((2*np.cumsum(f)/sr)%2-1),500,2300)*env(len(t),.03,.12)
    m.add(T3+1.4,be(.55),1.2);waltz(m,T3+1.3,L,170,.35);m.add(T3+2.05,moo(.7),.9);m.add(T3+2.8,be(.45),.9)
else:
    q=T3+1.3;b=60/122;k=0
    while q<L-.1:
        m.add(q,kick(),1);m.add(q+b/2,hat(g),.4);m.add(q+b/2,hat(g),.3)
        if k%2: m.add(q,clap(g),.55)
        for h in(0,.25,.5,.75): m.add(q+h*b,bass((55,65.4,73.4,82.4)[(k//2)%4]*(2 if h in(.25,.75) else 1),.13),.5)
        m.add(q+b/2,pluck((440,523,587,659)[(k//2)%4],.18),.35);q+=b;k+=1
    m.add(T3+2.2,moo(.5),.6)
m.save(sys.argv[1])
