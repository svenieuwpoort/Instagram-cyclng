from synth import *
import sys
C=[0,2.8,5.6,8.9,11.9,16,18.7];O=C[4]+2.05;L=21.4;m=Mix(L);g=m.g
# eigen speelhalgeluidjes: blokgolf en hapjes, zelf bedacht, geen bestaand spel
def blok(f,d=.12,v=1): t=T(d);return lp(np.sign(np.sin(2*np.pi*f*t)),3200)*np.exp(-t*9)*env(len(t),.003,.02)*v*.5
def glij(a,b,d): t=T(d);f=np.linspace(a,b,len(t));return lp(np.sign(np.sin(2*np.pi*np.cumsum(f)/sr)),2600)*env(len(t),.01,.05)*.5
def hap(v=1): t=T(.11);return (bp(g.normal(size=len(t)),700,2600)*np.exp(-t*34)*1.5+np.sin(2*np.pi*(190-500*t)*t)*np.exp(-t*22))*v
def arp(s,e,noten,st=.125,v=.16):
    k=0;t=s
    while t<e-.05: m.add(t,blok(noten[k%len(noten)],st*.95),v);t+=st;k+=1
for a in C[1:]+[O]: m.add(a,boom(g,80,.3),.9)
m.add(0,whoosh(g,.5),.9);m.add(0,boom(g,70,.35),.8)
def happen(s,e,v):
    k=int(np.ceil(s*3+.001))
    while k/3<e: m.add(k/3,hap(),v);k+=1
happen(.35,C[1],.75);happen(C[1],C[2],.3);happen(C[2],C[3],.5);happen(C[4],O,.4);happen(C[5],C[6],.7);happen(C[6],L,.6)
beat(m,0,C[2],150,.62,55);m.add(C[1]+.5,glij(880,420,2),.10);m.add(C[1]+.6,pluck(660),.4)
m.add(C[2],blok(784,.1),.6);m.add(C[2]+.1,blok(1175,.3),.6);beat(m,C[2],C[3],150,.45,55,lead=False);arp(C[2]+.4,C[3],[440,523,659,880,659,523,587,698])
for k in range(4): m.add(C[2]+.6+k*.6,blok(1320+k*110,.1),.25)
m.add(C[2]+1.5,moo(.5),.25)
# sterretjes: alles wiebelt
t=T(3.0);m.add(C[3],lp(np.sin(2*np.pi*(150*t+6*np.sin(2*np.pi*1.4*t))),900)*env(len(t),.1,.3),.32);m.add(C[3],wind(g,3.0)*env(int(3.0*sr),.1,.3),.3)
for k in range(14): m.add(C[3]+.05+k*.21,bell([1318,1568,1760,2093,1568][k%5],.5),.2)
for a in(.75,1.0,1.25): m.add(C[3]+a,whoosh(g,.35),.5)
m.add(C[3]+.95,moo(.6),.45);m.add(C[3]+1.75,moo(.5),.3)
m.add(C[4],blok(784,.1),.6);m.add(C[4]+.1,blok(1175,.3),.6);beat(m,C[4],O,160,.6,58)
for k in range(6): m.add(C[4]+.35+k*.23,blok(1760,.09),.42)
for k,f in enumerate((523,440,349,262)): m.add(O+k*.16,blok(f,.2),.62)
m.add(O+.3,cheer(g,1.6)*env(int(1.6*sr),.2,.5),.6);m.add(O+.15,whoosh(g,.6),.6);m.add(O+.9,bell(1046),.3)
waltz(m,C[5],C[6],184,.7)
for k in range(4): m.add(C[5]+k/3,blok(660*2**(k/6),.12),.42)
for k in range(5): m.add(C[5]+.1+k*.5,bp(np.sign(np.sin(2*np.pi*(210+20*np.sin(2*np.pi*3*T(.4)))*T(.4))),300,1500)*env(int(.4*sr),.1,.15),.14)
m.add(C[5]+2.15,lp(np.sign(np.sin(2*np.pi*(78+18*np.sin(2*np.pi*9*T(.4)))*T(.4))),700)*env(int(.4*sr),.03,.2),.5)
beat(m,C[6],L,150,.75,55);arp(C[6]+.2,L-.3,[440,523,659,880],.2,.12);m.add(L-.75,moo(.5),.35)
m.stil=[(13.5,13.93)]
m.save(sys.argv[1])
