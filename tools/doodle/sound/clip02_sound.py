from synth import *
import sys
C=[0,2.8,5.6,8.1,10.6,14.7];L=18.8;m=Mix(L);g=m.g
# eigen geluid, het geluid van de video zelf gaat eruit
def stempel(v=1): t=T(.3);return (np.sin(2*np.pi*(150*t-90*t*t))*np.exp(-t*17)*1.3+bp(g.normal(size=len(t)),300,2200)*np.exp(-t*45))*v
def fout(): t=T(.45);return lp(np.sign(np.sin(2*np.pi*(196-60*t)*t)),900)*env(len(t),.01,.2)*.8
for a in C: m.add(a,boom(g,78,.32),.9)
def loop(s,e,f=(110,110,147,131),st=.46):
    t=s;k=0
    while t<e-.08:
        m.add(t,kick(),.62);m.add(t+st/2,hat(g),.35)
        if k%2: m.add(t,clap(g),.34)
        m.add(t,bass(f[(k//2)%4]),.5);m.add(t+st*.75,pluck(f[(k//2)%4]*4*(1 if k%3 else 1.5),.2),.2);t+=st;k+=1
m.add(0,whoosh(g,.45),.9);m.add(.55,stempel(),.7)
loop(0,C[4],(110,131,147,131),.44);loop(C[4],C[4]+2.2,(131,165,196,165),.37);loop(C[5],L,(131,131,165,147),.42)
# rollen: zoemend achterwiel, tikkende ketting
def rol(d,f=92): t=T(d);return (lp(np.sign(np.sin(2*np.pi*f*t+2*np.sin(2*np.pi*3*t))),420)*.5+bp(g.normal(size=len(t)),500,1500)*.35*(1+.6*np.sin(2*np.pi*3*t)))*env(len(t),.1,.25)
m.add(0,rol(C[1]),.22);m.add(C[1],rol(2.8,108),.26);m.add(C[3],rol(2.5,96),.16)
for k in range(9): m.add(C[1]+.2+k*.29,pluck(2093,.05),.1)
m.add(1.15,pluck(659,.25),.5);m.add(1.27,pluck(880,.3),.5)
# koe en cijfers
for a,f in((C[1]+.7,.5),(C[2]+.6,.5),(C[3]+.95,.95)): m.add(a,moo(.55 if f<.9 else .95),f*.75)
for a in(C[1]+1.75,C[2]+1.2,C[3]+1.6): m.add(a-.1,whoosh(g,.2),.5);m.add(a+.04,stempel(),.9)
m.add(C[1]+1.15,whoosh(g,.35),.5);m.add(C[2]+1.28,fout(),.6)
for k in range(5): m.add(C[2]+.25+k*.17,bell(2400+120*(k%2),.08),.16)
for k,f in enumerate((784,988,1175,1568)): m.add(C[3]+1.65+k*.08,bell(f,.8),.5)
m.add(C[3]+1.6,cheer(g,.9)*env(int(.9*sr),.05,.4),.4)
# volgwagen: komt naast me, toetert en geeft gas
def auto(d,f0,f1): t=T(d);f=f0+(f1-f0)*(t/d)**1.6;return lp(np.sign(np.sin(2*np.pi*np.cumsum(f)/sr)),520)*env(len(t),.12,.2)
m.add(C[4],auto(2.25,62,78),.4);m.add(C[4]+2.25,auto(1.15,80,210),.6);m.add(C[4]+2.25,whoosh(g,1.0),.9)
for a in(.85,1.08): m.add(C[4]+a,lp(np.sign(np.sin(2*np.pi*392*T(.15)))+np.sign(np.sin(2*np.pi*494*T(.15))),2200)*env(int(.15*sr),.01,.04),.3)
m.add(C[4]+3.2,wind(g,.8)*env(int(.8*sr),.1,.3),.4);m.add(C[4]+2.8,pluck(440,.25),.45);m.add(C[4]+2.95,pluck(330,.4),.45)
m.add(C[5]+.5,moo(.55),.6)
for a in(0,1.45,2.6): m.add(C[5]+a,pluck(784,.3),.5);m.add(C[5]+a+.1,pluck(1046,.4),.5)
m.add(L-.8,moo(.6),.45)
m.save(sys.argv[1])
