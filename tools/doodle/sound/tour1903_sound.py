from synth import *
import sys
T1,T2,T3,T4,T5=2.3,5.9,9.6,11.7,14.7;m=Mix(17);g=m.g
def acc(f,d,v=1):
    t=T(d);x=sum(((2*f*k*t)%2-1) for k in(1,1.006,.995))+.6*((4*f*t)%2-1);return lp(x,2400)*env(len(t),.03,.06)*(1+.12*np.sin(2*np.pi*6*t))*v*.22
N=dict(A2=110,D3=146.8,E3=164.8,A3=220,C4=261.6,D4=293.7,E4=329.6,F4=349.2,Gs4=415.3,A4=440,B4=493.9,C5=523.3,D5=587.3,E5=659.3,F5=698.5,Gs5=830.6,A5=880)
CH=[('A2',('A3','C4','E4')),('D3',('A3','D4','F4')),('E3',('B4','E4','Gs4')),('A2',('A3','C4','E4'))]
MEL=[('E5',2),('A5',1),('F5',1),('E5',1),('D5',1),('E5',1),('D5',1),('B4',1),('C5',2),('A4',1)]
def waltz(s,e,bpm=210,v=1,mel=True):
    b=60/bpm;t=s;i=0
    while t<e-.05:
        r,c=CH[i%4];m.add(t,bass(N[r],.3),.55*v)
        for q in(1,2):
            if t+q*b<e:
                for n in c: m.add(t+q*b,acc(N[n],b*.45),.22*v)
        t+=3*b;i+=1
    if mel:
        t=s;j=0
        while t<e-.05: n,l=MEL[j%len(MEL)];d=min(l*b*.92,e-t);m.add(t,acc(N[n],max(.1,d)),.62*v);t+=l*b;j+=1
def crash():
    x=np.zeros(int(.5*sr));t=T(.5);x+=bp(g.normal(size=len(t)),200,2500)*np.exp(-t*20)
    for f in g.uniform(900,4200,5): i=int(g.uniform(0,.12)*sr);x[i:]+=np.sin(2*np.pi*f*t[:len(t)-i])*np.exp(-t[:len(t)-i]*28)*.35
    return x
def crickets(d): t=T(d);return np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*31*t)>0)*(np.sin(2*np.pi*2.3*t)>.1)*.06
def owl():
    o=np.zeros(int(1.0*sr))
    for a,d in((0,.18),(.3,.5)): t=T(d);x=np.sin(2*np.pi*(390-30*t/d)*t)*env(len(t),.05,.12);i=int(a*sr);o[i:i+len(x)]+=x[:len(o)-i]
    return o
def meow(): t=T(.6);f=np.interp(t/.6,[0,.3,1],[520,760,430]);p=2*np.pi*np.cumsum(f)/sr;return bp((p/np.pi)%2-1,700,2400)*env(len(t),.08,.2)
m.add(0,cheer(g,2.4)*env(int(2.4*sr),.02,.5),.36);waltz(0,T1);m.add(0,ring(),.3)
m.add(T1,crickets(T2-T1),1);m.add(T1+.35,owl(),.30);waltz(T1,T2,190,.55,False)
for i in range(23): m.add(2.75+2.75*(i/22)**.85,crash(),.34)
waltz(T2,T3,250,.75)
for i in range(16): m.add(6.5+2.7*(i/15),crash(),.30)
m.add(T3,bell(988),.4);m.add(T3+.05,cheer(g,2.0)*env(int(2.0*sr),.05,.5),.6)
for k in range(12): m.add(T4+k*.1,tick(1700+60*k),.32)
m.add(T4+1.1,crickets(2.0),.8);m.add(T4+1.45,meow(),.35)
t=T4+1.9
for n,l in(('E5',.32),('D5',.32),('C5',.32),('A4',.75)): m.add(t,acc(N[n],l*.95),.5);t+=l
m.add(T5,ring(),.3);waltz(T5,17,210,.8)
m.save(sys.argv[1])
