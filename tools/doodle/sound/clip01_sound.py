from synth import *
import sys
C=[0,2.5,6.6,9.1,11.8,14.3,16.5];L=20.6;m=Mix(L);g=m.g
# eigen geluid, het geluid van de video zelf gaat eruit
def stempel(v=1): t=T(.3);return (np.sin(2*np.pi*(150*t-90*t*t))*np.exp(-t*17)*1.3+bp(g.normal(size=len(t)),300,2200)*np.exp(-t*45))*v
def fout(): t=T(.45);return lp(np.sign(np.sin(2*np.pi*(196-60*t)*t)),900)*env(len(t),.01,.2)*.8
for a in C: m.add(a,boom(g,78,.32),.9)
m.add(0,whoosh(g,.5),.9);m.add(.1,whoosh(g,.6),.7);m.add(.72,stempel(),.8)
def loop(s,e,f=(110,110,147,131),st=.46):
    t=s;k=0
    while t<e-.08:
        m.add(t,kick(),.62);m.add(t+st/2,hat(g),.35)
        if k%2: m.add(t,clap(g),.34)
        m.add(t,bass(f[(k//2)%4]),.5);m.add(t+st*.75,pluck(f[(k//2)%4]*4*(1 if k%3 else 1.5),.2),.2);t+=st;k+=1
loop(0,C[3]);loop(C[3]+1.1,C[4]);loop(C[5],L,(131,131,165,147),.42)
m.add(0,cheer(g,2.4)*env(int(2.4*sr),.1,1),.35);m.add(C[1],cheer(g,1.6)*env(int(1.6*sr),.05,.7),.5)
# koe zegt iets, bord klapt omhoog
for a,v in((1.25,.5),(C[1]+1,.6),(C[2]+1.15,.5),(C[3]+1.5,.55),(C[4]+1,.6)): m.add(a,moo(.55),v)
for a in(C[1]+1.9,C[2]+1.5,C[3]+2,C[4]+1.45): m.add(a-.1,whoosh(g,.2),.5);m.add(a+.04,stempel(),.9)
for k,f in enumerate((1046,1318,1568)): m.add(C[1]+1.98+k*.08,bell(f,.7),.5);m.add(C[3]+2.08+k*.08,bell(f*.94,.6),.4)
m.add(C[2]+1.58,fout(),.6);m.add(C[4]+1.53,fout(),.75)
m.add(C[2]+.55,whoosh(g,.9),.75);m.add(C[4]+.6,whoosh(g,.9),.75)
m.add(C[3],wind(g,1.1)*env(int(1.1*sr),.1,.3),.4);m.add(C[4],wind(g,.6)*env(int(.6*sr),.05,.2),.3)
m.add(C[3]+1.1,boom(g,60,.4),.9)
for k in range(8): m.add(C[5]+.1+k*.217,pluck(523*2**(k/8),.22),.5)
m.add(C[5]+1.75,cheer(g,.7)*env(int(.7*sr),.05,.3),.45)
m.add(C[6]+.5,moo(.55),.6);m.add(C[6]+.7,whoosh(g,.2),.5);m.add(C[6]+.84,stempel(),.9)
for a in(0,1.45,2.6): m.add(C[6]+a,pluck(784,.3),.5);m.add(C[6]+a+.1,pluck(1046,.4),.5)
m.add(L-.8,moo(.6),.45)
m.save(sys.argv[1])
