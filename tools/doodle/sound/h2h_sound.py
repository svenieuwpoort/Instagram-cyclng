from synth import *
import sys
T1,T2,T3,T4,T5=2.1,6.3,8.3,12.2,13.8;m=Mix(16);g=m.g
m.add(0,ring(),.35);beat(m,0,T1,lead=False,full=False);beat(m,T1,T2,bpm=140);m.add(0,cheer(g,6.3),.10)
m.add(4.3,cheer(g,1.4,1)*env(int(1.4*sr),.4,.6),.42)             # nederlandse bocht
for k in range(int((T2-T1)/.2)): m.add(T1+k*.2,tick(),.12)
m.add(T2,bell(988),.55);m.add(T2,cheer(g,1.7)*env(int(1.7*sr),.03,.9),.55);m.add(T2+.75,clink(),.3);m.add(T2+1.25,clink(),.2)
w=wind(g,T5-T3+2.2);n=len(w);m.add(T3-.2,w*np.interp(np.arange(n)/sr,[0,1.2,2.4,4.2,5.2,7.7],[.1,.5,1.5,1.7,.6,.15]),.9)
wh=T(4.0);p=2*np.pi*np.cumsum(620+190*np.sin(2*np.pi*.45*wh)+60*np.sin(2*np.pi*1.7*wh))/sr;m.add(T3+.9,np.sin(p)*env(len(p),.8,.9),.05)   # fluitende wind
b=60/70
for k in range(5): m.add(T3+k*b,kick(),.7);m.add(T3+k*b,bass(41,.6),.5)
m.add(T4+.05,bell(784),.3)
m.add(T4+.93,kick(),1.1);m.add(T4+.93,bp(g.normal(size=int(.25*sr)),150,1600)*np.exp(-T(.25)*18),1.1)
for i,f in enumerate((2100,1900,2200,1800)): m.add(T4+.98+i*.09,np.sin(2*np.pi*f*T(.12))*np.exp(-T(.12)*40),.18)   # tikkende naaf
for i in range(9): m.add(T4+1.1+i*.055*(1+i*.12),tick(2600),.14)
m.add(T5,ring(),.3);beat(m,T5,16,v=.72)
m.save(sys.argv[1])
