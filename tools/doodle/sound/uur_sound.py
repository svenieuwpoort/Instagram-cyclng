from synth import *
import sys
T1,T2,T3,T4,L=2.1,8.4,10.6,13.3,16;m=Mix(L);g=m.g
beat(m,0,T1,126,.55,55,False);m.add(0,ring(),.3)
m.add(T1-.02,boom(g,90,.4),.9);beat(m,T1,T2,142,.7,55);m.add(T1,cheer(g,T2-T1)*np.linspace(.2,1,int((T2-T1)*sr)),.35)
t=T1
while t<T2-.05: m.add(t,tick(1500),.2);t+=.21
c=T1+(T2-T1)*40/60;m.add(c,ring(),.35);m.add(c+.3,clink(),.4);m.add(c+1.1,clink(),.3)
m.add(T2,bell(988),.6);m.add(T2+.18,bell(988),.4);m.add(T2,cheer(g,2.0)*env(int(2.0*sr),.03,.7),.6)
waltz(m,T3,T4,170,.8);m.add(T3+.2,clink(),.35);m.add(T3+1.2,bla(g,.6,150),.3);m.add(T3+1.9,moo(.5),.14)
beat(m,T4,L,132,.8,55);m.add(T4,ring(),.25)
m.save(sys.argv[1])
