from synth import *
import sys
L=20.8;m=Mix(L);g=m.g;H,PF,A,B,W,AD,Z,E=1.15,3.35,6.75,8.95,11.2,13.3,14.9,17.1
def fluit(d=.4): t=T(d);return np.sin(2*np.pi*2750*t+3*np.sin(2*np.pi*32*t))*env(len(t),.01,.06)
def glij(f0,f1,d,v=1): t=T(d);f=f0*(f1/f0)**(t/d);return np.sin(2*np.pi*np.cumsum(f)/sr)*env(len(t),.01,.05)*v
def rem(d=.45): t=T(d);f=2100+500*np.sin(2*np.pi*19*t)+300*t/d;return (np.sin(2*np.pi*np.cumsum(f)/sr)+bp(g.normal(size=len(t)),1800,5200)*.5)*env(len(t),.03,.12)
def sirene(d): t=T(d);f=np.where(np.sin(2*np.pi*1.7*t)>0,740,555);return lp(np.sign(np.sin(2*np.pi*np.cumsum(f)/sr)),1500)*env(len(t),.05,.15)*.5
def boing(): t=T(.5);return np.sin(2*np.pi*(190*t+22*np.sin(2*np.pi*11*t)*np.exp(-t*6)))*np.exp(-t*7)
def hout(): t=T(.12);return (np.sin(2*np.pi*620*t)+.6*np.sin(2*np.pi*930*t))*np.exp(-t*45)
def toeter(f,d): t=T(d);return lp(((2*f*t)%2-1),1300)*env(len(t),.03,.08)*(1+.25*np.sin(2*np.pi*6*t))*.6
def water(d,v=1): t=T(d);return bp(g.normal(size=len(t)),900,5200)*env(len(t),.2,.2)*v
# de koe gooit
for a in(0,.16): m.add(a,ring(),.4)
beat(m,0,H-.1,152,.55,55,lead=False)
for a in(.05,.22): m.add(a,bla(g,.14,220),.7)
m.add(.24,whoosh(g,.3),.9)
for k in range(5): m.add(.42+k*.13,whoosh(g,.15),.5+.12*k)
m.add(H,boom(g,52,.7),1.15);m.add(H,clap(g),.8);m.add(H+.03,cowbell(),.5)
for k,f in enumerate((233,233,311)): m.add(H+.3+k*.17,horn(f,.15 if k<2 else .5),.7)
beat(m,H+.3,PF,152,.8,55)
# de foto
def foto_politie():
    m.add(PF,whoosh(g,.4),.9);beat(m,PF+.05,PF+.6,152,.7,49);m.add(PF+.52,rem(.48),.33);m.add(PF+.6,fluit(.45),.5);m.add(PF+.65,sirene(1.1),.22)
    for a in(.85,1.02): m.add(PF+a,bla(g,.15,125),.7)
    m.add(PF+1.75,bell(1568,.9),.55)
    for a in(1.85,2.0,2.15,2.3): m.add(PF+a,bla(g,.14,135+25*(a>2)),.65)
    for k in range(7): m.add(PF+2.1+k*.17,pluck((330,311,294,277,262,247,233)[k],.16),.55)
    beat(m,PF+1.75,A,152,.35,49,lead=False)
def foto_donuts():                      # editie 27-12-2026: gooien, juichen, koe neemt de kist mee
    m.add(PF,whoosh(g,.4),.9);beat(m,PF+.05,A,152,.6,49)
    m.add(PF+.15,cheer(g,1.7)*env(int(1.7*sr),.1,.4),.5)
    for k in range(5): m.add(PF+.2+k*.32,whoosh(g,.18),.7);m.add(PF+.4+k*.32,pluck((523,587,659,784,880)[k],.16),.5)
    m.add(PF+1.75,moo(.6),.8);m.add(PF+1.8,cowbell(),.4)
    for a in(1.9,2.05,2.2): m.add(PF+a,bla(g,.14,150),.5)
import os
{'2026-12-27':foto_donuts}.get(os.environ.get('EDITION'),foto_politie)()
# de prijs
m.add(A,whoosh(g,.4),.85);waltz(m,A+.1,A+1.0,170,.4);m.add(A+1.05,boing(),.9);m.add(A+1.08,cowbell(),.4)
for k,f in enumerate((233,220,208,196)): m.add(A+1.25+k*.2,toeter(f,.18 if k<3 else .4),.5)
# dave
m.add(B,whoosh(g,.4),.85);m.add(B+.1,water(2.1),.22)
for k in range(12): m.add(B+.15+k*.15,tick(1500+(k%2)*500),.4)
m.add(B+.1,glij(150,420,1.7),.16)
for a in(.95,1.2,1.75): m.add(B+a,bla(g,.11,520),.8)
beat(m,B+.3,W,152,.35,46,lead=False)
# het weer
for a in(0,1.05): m.add(W+a,whoosh(g,.42),.95);m.add(W+a+.2,wind(g,.85),.75)
beat(m,W+.2,AD,152,.35,52,lead=False)
# advertentie: de berg af
m.add(AD,whoosh(g,.4),.8)
for a in(.05,): m.add(AD+a,glij(1200,260,1.15),.18);m.add(AD+a+1.2,clink(),.6);m.add(AD+a+1.22,boom(g,90,.25),.7)
for a in(.2,.75): m.add(AD+a,ring(),.25)
# tel de koeien
m.add(Z,whoosh(g,.4),.8)
for k in range(11): m.add(Z+.2+k*.17,pluck((262,294,311,294,262,294,311,349,370,349,392)[k],.16),.6)
for a in(.75,1.25,1.72): m.add(Z+a,bell(1760,.4),.4);m.add(Z+a+.05,moo(.35),.3)
# koffie, krant, bonk
waltz(m,E,E+2.3,150,.5);m.add(E+.35,clink(),.4);m.add(E+1.3,ring(),.4);m.add(E+1.55,ring(),.35);m.add(E+2.2,whoosh(g,.4),.9)
m.add(E+2.62,hout(),1.2);m.add(E+2.63,boom(g,70,.3),.9);m.add(E+2.68,boing(),.7);m.add(E+2.95,moo(.6),.6);beat(m,E+3.1,L,152,.6,55,lead=False)
m.save(sys.argv[1])
