# Eigen geluid voor de 3D-video's. Alles wordt hier berekend: geen samples, geen muziek van anderen.
import numpy as np, wave, sys, os
from scipy.signal import butter, sosfilt
sr=44100
def stijl():
    """muziekstijl van deze video uit muziek.KEUZE; MUZIEK=uit geeft de oude trom terug, MUZIEK=stijl,toonsoort,tempo,melodie kiest zelf"""
    k=os.environ.get('MUZIEK')
    if k=='uit': return None
    if k: a=k.split(',');return (a[0],int(a[1]) if len(a)>1 else 0,float(a[2]) if len(a)>2 else 1,int(a[3]) if len(a)>3 else 0)
    import muziek
    n=os.path.basename(sys.argv[0]).replace('_sound.py','')
    if n=='moovideo' and os.environ.get('EDITION','')[:2]=='20': # de krant krijgt elke week een andere stijl
        import datetime;w=datetime.date.fromisoformat(os.environ['EDITION']).isocalendar()[1];return (('swing','cumbia','ska','ragtime','funk','surf')[w%6],w%5,1,w%2)
    return muziek.KEUZE.get(n)
class Mix:
    def __init__(s,sec,seed=4): s.n=int(sr*sec);s.a=np.zeros(s.n);s.g=np.random.default_rng(seed);s.seg=[];s.K=stijl()
    def add(s,at,x,v=1):
        i=int(at*sr)
        if i<0: x=x[-i:];i=0
        m=min(len(x),s.n-i)
        if m>0: s.a[i:i+m]+=x[:m]*v
    def save(s,p,peak=.86):
        if s.K and s.seg: return s.save2(p,peak)
        a=np.tanh(s.a*1.15);a[-int(.25*sr):]*=np.linspace(1,0,int(.25*sr));a/=abs(a).max()/peak
        w=wave.open(p,'wb');w.setparams((1,2,sr,s.n,'NONE',''));w.writeframes((a*32767).astype('<i2').tobytes())
    def save2(s,p,peak):
        # doorlopende muziek (stereo) onder de effecten: vol waar de scene een ritme vraagt, zachter daarbuiten, en even opzij voor een harde klap
        import muziek
        k,key,tempo,van=s.K;M,_,_=muziek.spoor(k,key,tempo,van,s.n/sr);M=np.vstack([M,np.zeros((max(0,s.n-len(M)),2))])[:s.n]
        g=np.full(s.n,.6)
        for a,b,v in s.seg: g[int(max(0,a)*sr):int(b*sr)]=np.maximum(g[int(max(0,a)*sr):int(b*sr)],min(1,.72+.4*v))
        for a,b in getattr(s,'stil',[]): g[int(a*sr):int(b*sr)]*=.12
        g[-int(1.1*sr):]=1;w=int(.12*sr);z=lambda x:np.convolve(np.pad(x[::50],w//100,mode='edge'),np.ones(w//50//1|1)/(w//50|1),'same')
        g=np.interp(np.arange(s.n),np.arange(len(g[::50]))*50,z(g)[w//100:w//100+len(g[::50])])
        e=np.tanh(s.a*1.05);q=lp(np.abs(e),6,1);g*=1-.5*np.clip(q/.3,0,1)
        o=e[:,None]*.85+M*(g*.15)[:,None];o=np.tanh(o*1.1);f=int(.12*sr);o[-f:]*=np.linspace(1,0,f)[:,None];o*=peak/abs(o).max()
        w=wave.open(p,'wb');w.setparams((2,2,sr,s.n,'NONE',''));w.writeframes((o*32767).astype('<i2').tobytes())
def T(d): return np.arange(int(d*sr))/sr
def bp(x,lo,hi,o=2): return sosfilt(butter(o,[lo,hi],'band',fs=sr,output='sos'),x)
def lp(x,f,o=2): return sosfilt(butter(o,f,fs=sr,output='sos'),x)
def env(n,a=.05,r=.2):
    e=np.ones(n);i,j=int(a*sr),int(r*sr);e[:i]*=np.linspace(0,1,i);e[-j:]*=np.linspace(1,0,j);return e
def kick(): t=T(.28);return np.sin(2*np.pi*(48*t+9*(1-np.exp(-t*32))))*np.exp(-t*13)
def clap(g): t=T(.16);return bp(g.normal(size=len(t)),900,3800)*np.exp(-t*26)*1.6
def hat(g): t=T(.05);return bp(g.normal(size=len(t)),6500,14000)*np.exp(-t*80)
def bass(f,d=.2): t=T(d);return lp(np.sign(np.sin(2*np.pi*f*t))*.6+np.sin(2*np.pi*f*t),420)*np.exp(-t*5)*env(len(t),.004,.03)
def pluck(f,d=.35): t=T(d);return (.4 if stijl() else 1)*(np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t+.4)+.2*np.sin(6*np.pi*f*t))*np.exp(-t*11)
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
    if m.K: m.seg.append((s,e,v));return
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

# accordeon, gemompel, fluitje, trom, plof: gedeeld door meerdere scenes
NOTE=dict(A2=110,C3=130.8,D3=146.8,E3=164.8,F3=174.6,G3=196,A3=220,B3=246.9,C4=261.6,D4=293.7,E4=329.6,F4=349.2,G4=392,A4=440,B4=493.9,C5=523.3,D5=587.3,E5=659.3,F5=698.5,G5=784,A5=880)
def acc(f,d,v=1):
    v*=.3 if stijl() else 1;t=T(d);x=sum(((2*f*k*t)%2-1) for k in(1,1.006,.995))+.6*((4*f*t)%2-1);return lp(x,2400)*env(len(t),.03,min(.06,d/3))*(1+.12*np.sin(2*np.pi*6*t))*v*.22
def waltz(m,s,e,bpm=180,v=1,mel=None):
    if m.K: m.seg.append((s,e,v));return
    CH=[('C3',('E4','G4','C5')),('A2',('E4','A4','C5')),('F3',('F4','A4','C5')),('G3',('F4','G4','B4'))]
    mel=mel or [('E5',2),('G5',1),('E5',1),('C5',1),('E5',1),('A5',2),('G5',1),('D5',1),('F5',1),('B4',1)];b=60/bpm;t=s;i=0
    while t<e-.05:
        r,c=CH[i%4];m.add(t,bass(NOTE[r]/2,.3),.6*v)
        for q in(1,2):
            if t+q*b<e:
                for n in c: m.add(t+q*b,acc(NOTE[n],b*.4),.17*v)
        t+=3*b;i+=1
    t=s;j=0
    while t<e-.12: n,l=mel[j%len(mel)];d=max(.12,min(l*b*.9,e-t));m.add(t,acc(NOTE[n],d),.52*v);t+=l*b;j+=1
def bla(g,d,f0=170):
    o=np.zeros(int(d*sr));p=0
    while p<d-.16:
        l=g.uniform(.1,.17);t=T(l);f=f0*g.uniform(.85,1.25);x=((2*f*t*(1+.1*t/l))%2-1);q=g.uniform(500,1100);x=(bp(x,q*.8,q*1.25)+.6*bp(x,1500,2300))*env(len(t),.015,.04);i=int(p*sr);o[i:i+len(x)]+=x[:len(o)-i];p+=l+g.uniform(.0,.05)
    return o
def boom(g,f=60,d=.5): t=T(d);return (np.sin(2*np.pi*(f*t+7*(1-np.exp(-t*22))))+.4*lp(g.normal(size=len(t)),500))*np.exp(-t*8)
def motor(g,d,f0=40,f1=160,v=1):
    t=T(d);f=np.linspace(f0,f1,len(t))*(1+.04*np.sin(2*np.pi*9*t));p=np.cumsum(f)/sr;return lp(((2*p)%2-1)+.7*((3.01*p)%2-1)+.25*g.normal(size=len(t)),1500)*env(len(t),.04,.08)*v
def horn(f=233,d=.5): t=T(d);return lp(((2*f*t)%2-1)+((2*f*1.26*t)%2-1),1800)*env(len(t),.02,.06)*.5
def shutter(g): t=T(.09);x=bp(g.normal(size=len(t)),2000,8000)*np.exp(-t*70);return np.concatenate([x,x*.7])
