from synth import *
import sys
L=20.0;m=Mix(L);g=m.g;n,DU,T1,TK=5,2.2,2.3,1.2;T2=T1+n*DU;T3=T2+3.0;W=[0,1,0,0,1]
def rek(d,a,b): t=T(d);f=np.linspace(a,b,len(t))*(1+.05*np.sin(2*np.pi*11*t));return lp(((2*np.cumsum(f)/sr)%2-1),900)*env(len(t),.03,.05)*.6
def scheur(): t=T(.5);return bp(g.normal(size=len(t)),900,7000)*(.4+.6*(np.sin(2*np.pi*36*t)>0))*env(len(t),.01,.1)
def plop(): t=T(.14);return np.sin(2*np.pi*(260*t+900*t*t))*np.exp(-t*20)
for d in(0,.18,.35,.5,.7,.85): m.add(d,whoosh(g,.25),.6);m.add(d+.22,plop(),.5)
m.add(.2,cheer(g,1.9)*env(int(1.9*sr),.05,.5),.35);m.add(1.35,moo(.6),.6);beat(m,.1,T1-.05,144,.55,55)
for i in range(n):
    a=T1+i*DU;m.add(a,whoosh(g,.25),.6)
    for k in range(4): m.add(a+.12+k*.25,rek(.22,95+k*14,125+k*22),.5)
    m.add(a+TK-.03,plop(),1.1);m.add(a+TK,boom(g,72,.3),1.0);m.add(a+TK+.05,cheer(g,.95)*env(int(.95*sr),.04,.35),.45);m.add(a+TK+.1,bell(NOTE['G5' if W[i] else 'D5'],.8),.45)
    if i==2:
        for k in range(4): m.add(a+TK+.1+k*.22,tick(2300),1.2)
    beat(m,a+.03,a+DU-.05,144,.55,(55,58,60,62,65)[i])
m.add(T2,boom(g,60,.5),1.0);m.add(T2+.05,cheer(g,2.7)*env(int(2.7*sr),.05,1.0),.6);beat(m,T2,T3-.05,144,.8,62)
for k in range(5): m.add(T2+.1+k*.2,pluck(NOTE[('D4','G4','D4','D4','C5')[k]],.3),.6)
beat(m,T3+.05,T3+1.4,144,.45,55)
for k in range(5): m.add(T3+.15+k*.26,rek(.24,90+k*16,120+k*24),.55)
m.add(T3+1.5,scheur(),1.1);m.add(T3+2.0,moo(.8),1.0);m.add(T3+2.7,bell(1318),.35);beat(m,T3+2.0,L,144,.5,55,lead=False)
m.save(sys.argv[1])
