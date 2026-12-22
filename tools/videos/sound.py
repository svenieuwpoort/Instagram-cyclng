# eigen gesynthetiseerd geluid, geen samples of muziek van anderen
import sys,json,wave,numpy as np
d='/tmp/v/'+sys.argv[1];e=json.load(open(d+'/ev.json'));sr=44100;N=int(sr*e['len']);t=np.arange(N)/sr;g=np.random.default_rng(3);a=np.convolve(g.normal(size=N),np.ones(140)/140,'same')*.25*np.clip(t/.4,0,1)
def hit(at,f,dec,v,nz=0,sl=0):
    i=int(at*sr);m=min(int(dec*6*sr),N-i)
    if m<=0:return
    u=np.arange(m)/sr;a[i:i+m]+=v*np.exp(-u/dec)*(np.sin(2*np.pi*(f*u+sl*u*u))*(1-nz)+nz*g.normal(size=m))
if 'tick' in e:
    s,z=e['tick'];c=s
    while c<z: hit(c,2600,.006,.2,.5); c+=.1-.045*(c-s)/(z-s)
    for k in np.arange(s,z,.5): hit(k,70,.07,.4)
for i,p in enumerate(e.get('pop',[])): hit(p,620-9*i,.05,.35,.1,-1800); hit(p,150,.03,.2,.6)
for p in e.get('plate',[]): hit(p+.12,1800,.09,.3); hit(p+.12,2750,.06,.2); hit(p+.12,120,.05,.4)
sc=[392,440,494,587,659,784,880,988,1175,1319,1568,1760,1976]
for i,p in enumerate(e.get('note',[])): hit(p,sc[i],.28,.4); hit(p,sc[i]*2,.15,.12); hit(p,90,.05,.3)
for p in e.get('ding',[]):
    for k in(0,.22):
        for f,v in((1318,.3),(1976,.2),(2637,.12)): hit(p+k,f,.45,v)
for p in e.get('thump',[]): hit(p,130,.13,.6,0,-60)
a*=np.clip((e['len']-t)/.5,0,1);a/=abs(a).max()*1.25
w=wave.open(d+'/a.wav','wb');w.setparams((1,2,sr,N,'NONE',''));w.writeframes((a*32767).astype('<i2').tobytes())
