from synth import *
import sys
C=[0,2.3,5.4,8.2,11,13.4,15.9];L=18;m=Mix(L);g=m.g
def twist(s,e,bpm=164,v=1,root=82.4):
    b=60/bpm;t=s;k=0;w=[0,4,7,9,10,9,7,4];ch=[0,0,5,0,7,5,0,7]
    while t<e-.02:
        r=root*2**(ch[k//4%8]/12);m.add(t,bass(r*2**(w[k%8]/12),.24),.6*v);m.add(t,kick(),.5*v if k%2==0 else 0)
        if k%2: m.add(t,clap(g),.4*v);m.add(t,pluck(r*4*1.26,.12),.25*v)
        for h in(0,.5):
            if t+h*b<e: m.add(t+h*b,hat(g),.2*v)
        if k%8 in(0,3,6): m.add(t,pluck(r*8*2**([0,7,10][k%8//3]/12),.3),.3*v)
        t+=b;k+=1
twist(0,C[1],164,.9);m.add(0,ring(),.3);twist(C[1],C[2],164,.7)
for k in range(14): m.add(C[1]+k*.22,tick(900+(k%2)*200),.15)
twist(C[2],C[2]+1.0,176,.8);m.add(C[2]+1.0,whoosh(g,.6),1.0);z=T(.5);f=np.linspace(400,1100,len(z));m.add(C[2]+1.1,np.sin(2*np.pi*np.cumsum(f)/sr)*env(len(z),.02,.1),.4);twist(C[2]+1.7,C[3],176,.6)
m.add(C[3]+.65,bla(g,.28,240),.8);m.add(C[3]+1.7,bla(g,.45,130),.8);m.add(C[3]+1.35,bell(1568,.5),.3);twist(C[3],C[4],164,.35)
for k in range(9): m.add(C[4]+.2+k*.1,tick(800+110*k),.35)
m.add(C[4]+1.15,bell(988),.5);m.add(C[4]+1.15,cheer(g,1.2)*env(int(1.2*sr),.05,.4),.6)
for k in range(16): m.add(C[5]+.1+k*.1,tick(1500),.28)
m.add(C[5]+1.7,ring(),.35);m.add(C[5]+1.9,clink(),.35);twist(C[5],C[6],164,.45)
twist(C[6],L,164,.95);m.add(C[6]+.7,bla(g,.5,110),.6)
m.save(sys.argv[1])
