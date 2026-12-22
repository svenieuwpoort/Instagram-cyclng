# Eigen geluid voor de 3D-video's. Alles wordt hier berekend: geen samples, geen muziek van anderen.
import numpy as np, wave
from scipy.signal import butter, sosfilt
sr=44100
class Mix:
    def __init__(s,sec,seed=4): s.n=int(sr*sec);s.a=np.zeros(s.n);s.g=np.random.default_rng(seed)
    def add(s,at,x,v=1):
        i=int(at*sr)
        if i<0: x=x[-i:];i=0
        m=min(len(x),s.n-i)
        if m>0: s.a[i:i+m]+=x[:m]*v
    def save(s,p,peak=.86):
        a=np.tanh(s.a*1.15);a[-int(.25*sr):]*=np.linspace(1,0,int(.25*sr));a/=abs(a).max()/peak
        w=wave.open(p,'wb');w.setparams((1,2,sr,s.n,'NONE',''));w.writeframes((a*32767).astype('<i2').tobytes())
def T(d): return np.arange(int(d*sr))/sr
def bp(x,lo,hi,o=2): return sosfilt(butter(o,[lo,hi],'band',fs=sr,output='sos'),x)
def lp(x,f,o=2): return sosfilt(butter(o,f,fs=sr,output='sos'),x)
def env(n,a=.05,r=.2):
    e=np.ones(n);i,j=int(a*sr),int(r*sr);e[:i]*=np.linspace(0,1,i);e[-j:]*=np.linspace(1,0,j);return e
def kick(): t=T(.28);return np.sin(2*np.pi*(48*t+9*(1-np.exp(-t*32))))*np.exp(-t*13)
def clap(g): t=T(.16);return bp(g.normal(size=len(t)),900,3800)*np.exp(-t*26)*1.6
def hat(g): t=T(.05);return bp(g.normal(size=len(t)),6500,14000)*np.exp(-t*80)
def bass(f,d=.2): t=T(d);return lp(np.sign(np.sin(2*np.pi*f*t))*.6+np.sin(2*np.pi*f*t),420)*np.exp(-t*5)*env(len(t),.004,.03)
def pluck(f,d=.35): t=T(d);return (np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t+.4)+.2*np.sin(6*np.pi*f*t))*np.exp(-t*11)
def bell(f=1318,d=1.1): t=T(d);return sum(v*np.sin(2*np.pi*f*k*t)*np.exp(-t*q) for k,v,q in((1,.6,4),(2.01,.3,6),(2.99,.2,9),(4.2,.1,14)))
def cowbell(f=540): t=T(.35);return bp(np.sign(np.sin(2*np.pi*f*t))+np.sign(np.sin(2*np.pi*f*1.48*t)),400,3000)*np.exp(-t*16)*.6
def ring(): t=T(.5);return (np.sin(2*np.pi*2350*t)+.6*np.sin(2*np.pi*3710*t))*np.exp(-t*7)*(.6+.4*np.sign(np.sin(2*np.pi*24*t)))
def cheer(g,d,e=1):
    t=T(d);x=np.zeros(len(t))
    for _ in range(46):
        f=g.uniform(170,430);ph=2*np.pi*np.cumsum(f*(1+.10*np.sin(2*np.pi*g.uniform(.3,1.5)*t+g.uniform(0,6))+.02*np.sin(2*np.pi*5.5*t+g.uniform(0,6))))/sr
        x+=((ph/np.pi)%2-1)*np.clip(np.sin(2*np.pi*g.uniform(.25,.8)*t+g.uniform(0,6))+.35,0,1)
    v=bp(x,600,1150)*1.3+bp(x,1250,2700)*.8;v/=abs(v).max();n=bp(g.normal(size=len(t)),700,4200);n/=abs(n).max();return (v*.75+n*.5)*e
def wind(g,d): t=T(d);return bp(g.normal(size=len(t)),180,700)*(.6+.4*np.sin(2*np.pi*.35*t))
def moo(d=1.0):
    t=T(d);f=np.interp(t/d,[0,.15,.6,1],[135,168,160,112]);p=2*np.pi*np.cumsum(f)/sr;x=((p/np.pi)%2-1);k=np.clip(t/.25,0,1)
    return (bp(x,180,420)*1.2+bp(x,480,900)*.8*k)*env(len(t),.09,.3)
def snore(g): t=T(.75);return bp(((2*np.cumsum(np.full(len(t),58))/sr)%2-1)+g.normal(size=len(t))*.5,120,650)*env(len(t),.3,.3)
def clink(): t=T(.2);return (np.sin(2*np.pi*3100*t)+.7*np.sin(2*np.pi*4650*t))*np.exp(-t*32)
def tick(f=1900): t=T(.03);return np.sin(2*np.pi*f*t)*np.exp(-t*160)
def whoosh(g,d=.35): t=T(d);return bp(g.normal(size=len(t)),500,3500)*np.sin(np.pi*t/d)**2
def beat(m,s,e,bpm=132,v=1,root=55,lead=True,full=True):
    b=60/bpm;k=0;t=s;line=[0,0,3,0,5,0,3,-2];mel=[12,15,19,15,22,19,15,17]
    while t<e-.02:
        m.add(t,kick(),.95*v)
        if k%2 and full: m.add(t,clap(m.g),.4*v)
        for h in(0,.5): 
            if t+h*b<e: m.add(t+h*b,hat(m.g),(.10 if h==0 else .17)*v);m.add(t+h*b,bass(root*2**(line[(2*k+int(h*2))%8]/12)),.42*v)
        if lead:
            for h in(0,.5): 
                if t+h*b<e and (2*k+int(h*2))%8 in(0,1,3,4,6): m.add(t+h*b,pluck(root*4*2**(mel[(2*k+int(h*2))%8]/12)),.20*v)
        t+=b;k+=1
