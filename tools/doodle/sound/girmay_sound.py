from synth import *
import sys
T1,T2,T3,T4,T5,tc=2.5,5.4,7.6,9.7,11.9,5.55;L=14;m=Mix(L);g=m.g
def whistle(): t=T(.32);return np.sin(2*np.pi*np.cumsum(2100+500*np.sin(np.pi*t/.32))/sr)*env(len(t),.03,.08)
def drum(f=82,v=1): t=T(.4);return (np.sin(2*np.pi*(f*t+5*(1-np.exp(-t*28))))+.25*bp(g.normal(size=len(t)),300,1500)*np.exp(-t*30))*np.exp(-t*9)*v
def groove(s,e,bpm,v=1,mel=True):
    b=60/bpm;t=s;k=0;sc=[0,3,5,7,10,12]
    while t<e-.02:
        for h,f,w in((0,82,1),(.5,124,.55),(.75,164,.4)):
            if t+h*b<e: m.add(t+h*b,drum(f),w*v*.85)
        for h in(0,.25,.5,.75):
            if t+h*b<e: m.add(t+h*b,hat(g),.12*v)
        if k%2: m.add(t,clap(g),.42*v)
        if mel:
            for h,i in((0,[0,2,3,1][k%4]),(.5,[3,4,2,3][k%4]),(.75,[4,5,4,2][k%4])):
                if t+h*b<e: m.add(t+h*b,pluck(220*2**(sc[i]/12),.4),.3*v)
        t+=b;k+=1
m.add(0,cheer(g,tc)*np.linspace(.35,.8,int(tc*sr)),.5);groove(0,T1,150,.8,False)
for a in(.4,1.5,3.3,4.2,6.6,10.3,12.6): m.add(a,whistle(),.12)
groove(T1,tc-.05,164,.95,True)
for i in range(7): m.add(T1+.35+i*.33,tick(900+120*i),.4)
m.add(tc,cheer(g,T4-tc)*env(int((T4-tc)*sr),.02,.4),1.0);m.add(tc,bell(988),.35);groove(tc+.35,T3,150,.6)
for n in range(3): m.add(T3+n*.7,drum(70),1.3);m.add(T3+n*.7,bell([784,988,1175][n]),.45);m.add(T3+n*.7+.02,whoosh(g),.3)
m.add(T4,cheer(g,L-T4)*env(int((L-T4)*sr),.1,.4),.5);groove(T4,L,138,.95)
for i,a in enumerate((T5+.05,T5+.25,T5+.42)): m.add(a,ring(),.13)
m.save(sys.argv[1])
