# Muziek onder de video's: 15 stijlen, zelf gecomponeerd (akkoorden en melodieen staan hieronder), gespeeld op de instrumenten van
# FluidR3 GM (Frank Wen, MIT-licentie, apt: fluidsynth fluid-soundfont-gm). Geen bestaande liedjes, geen opnames van anderen, dus geen claim.
# Per video een regel in KEUZE: scene -> (stijl, toonsoort in halve tonen, tempo x, met welke melodie hij begint). Nooit twee dagen achter elkaar dezelfde stijl.
import numpy as np, subprocess, struct, tempfile, os, wave, random
SF='/usr/share/sounds/sf2/FluidR3_GM.sf2'
MAJ=[0,2,4,5,7,9,11];MIN=[0,2,3,5,7,8,10]
Q={'':(0,4,7),'m':(0,3,7),'7':(0,4,7,10),'m7':(0,3,7,10),'M7':(0,4,7,11),'5':(0,7,12),'dim':(0,3,6),'6':(0,4,7,9)}
# akkoorden: halve tonen vanaf de grondtoon plus soort, een per maat. melodie: trap:tellen, 8 = octaaf hoger, - = rust, # = verhoogd
# drums: 16 (of 12) stapjes per maat, x hard, o zacht. bas: r grondtoon, 5 kwint, 8 octaaf, 3 terts
S=dict(
 ska=dict(bpm=152,sc=MAJ,mel=(56,72,96),mel2=(66,64,70),comp=(27,60,78),pad=(16,55,45),bas=(33,92),
  a=('0 9m 5 7','5:.5 5:.5 6:.5 5:.5 3:1 1:1|6:.5 6:.5 8:.5 6:.5 3:1 6:1|4:.5 4:.5 6:.5 8:.5 6:1 4:1|5:.5 6:.5 7:.5 5:.5 9:1 -:1'),
  b=('0 0 5 7','8:1.5 7:.5 8:1 5:1|3:.5 5:.5 8:.5 5:.5 10:1 8:1|6:1.5 8:.5 6:1 4:1|5:.5 5:.5 7:.5 9:.5 9:1 7:1'),
  dr={36:'x.......x.......',38:'....x.......x..o',42:'..x...x...x...x.'},cp='..x...x...x...x.',cd=.18,bs='r...5...8...5...'),
 rock=dict(bpm=138,sc=MIN,mel=(29,64,92),comp=(30,45,84),bas=(34,98),pow=1,
  a=('0 0 8 10','1:.5 1:.5 3:.5 4:.5 5:1 4:.5 3:.5|1:1 5:1 7:1 5:1|6:.5 6:.5 8:.5 6:.5 5:1 3:1|7:.5 7:.5 6:.5 4:.5 7:1 -:1'),
  b=('0 5m 8 10','8:1.5 7:.5 5:1 3:1|4:1.5 6:.5 8:1 6:1|3:1 6:1 8:1 6:1|7:1 9:1 11:1 -:1'),
  dr={36:'x..x..x...x.x...',38:'....x.......x...',42:'x.x.x.x.x.x.x.x.'},cp='x..x..x.x..x..x.',cd=.3,bs='r.r.r.r.r.r.r.r.'),
 surf=dict(bpm=166,sc=MIN,mel=(27,64,100),comp=(25,57,62),bas=(33,92),trem=1,
  a=('0m 0m 5m 7','1:1 5:1 8:1 5:1|7:.5 6:.5 5:1 3:1 1:1|4:1 6:1 8:1 6:1|7#:.5 7#:.5 5:.5 4:.5 2:1 5:1'),
  b=('8 10 0m 7','6:1.5 5:.5 3:1 1:1|7:1.5 6:.5 4:1 2:1|3:.5 4:.5 5:.5 8:.5 5:1 3:1|5:1 7#:1 9:1 -:1'),
  dr={36:'x.......x.x.....',38:'....x.x.....x...',51:'x.x.x.x.x.x.x.x.'},cp='....x.......x...',cd=.25,bs='r.r.5.5.r.r.5.5.'),
 swing=dict(bpm=172,sc=MAJ,mel=(71,69,92),comp=(25,57,80),bas=(32,96),sw=1,
  a=('0 9:7 2m7 7:7','5:1 6:.5 5:.5 3:1 1:1|3:.5 5:.5 6:1 8:1 6:1|4:.5 6:.5 8:1 9:1 8:1|7:1 5:.5 4:.5 2:1 5:1'),
  b=('5 5 0 7:7','6:1.5 8:.5 6:1 4:1|8:.5 9:.5 8:.5 6:.5 4:2|5:1.5 8:.5 5:1 3:1|2:.5 4:.5 5:.5 7:.5 9:1 -:1'),
  dr={36:'o.......o.......',37:'....o.......o...',51:'x...x.x.x...x.x.'},cp='x...x...x...x...',cd=.16,bs='r...3...5...3...'),
 musette=dict(bpm=196,sc=MIN,n=3,mel=(21,71,96),mel2=(40,64,58),comp=(21,57,58),bas=(32,96),
  a=('0m 5m 7:7 0m','5:1 8:1 7#:.5 8:.5|6:2 4:1|7#:.5 8:.5 9:1 7#:1|8:2 5:1'),
  b=('8 3 7:7 0m','8:1 6:1 8:1|10:2 7:1|9:1 7#:1 5:1|8:2 -:1'),
  dr={42:'....o...o...'},cp='....x...x...',cd=.2,bs='r...........'),
 western=dict(bpm=116,sc=MIN,mel=(78,76,92),mel2=(22,64,60),comp=(25,57,82),bas=(32,96),
  a=('0m 0m 10 0m','1:.5 5:.5 5:2 4:.5 3:.5|4:.5 3:.5 1:3|7:.5 6:.5 4:1.5 6:.5 7:1|5:3 -:1'),
  b=('8 3 10 7','6:1 8:1.5 7:.5 6:1|5:2 3:1 5:1|4:1 7:1.5 6:.5 4:1|5:3 -:1'),
  dr={36:'x.......x.......',37:'....x.......x...',69:'o.ooo.ooo.ooo.oo'},cp='x.xxx.xxx.xxx.xx',cd=.12,bs='r.......5.......'),
 ragtime=dict(bpm=176,sc=MAJ,mel=(3,72,98),oct=1,comp=(3,60,74),bas=(3,84),
  a=('0 0 7:7 0','3:.5 5:1 3:.5 5:1 8:1|6:.5 5:1 3:.5 2:1 1:1|2:.5 4:1 2:.5 7:1 5:1|8:.5 5:1 3:.5 1:1 -:1'),
  b=('5 0 2:7 7:7','6:.5 8:1 6:.5 4:1 6:1|5:.5 8:1 5:.5 3:1 5:1|4#:.5 6:1 4#:.5 8:1 6:1|7:.5 5:1 4:.5 2:1 -:1'),
  dr={76:'x.......x.......',77:'....o.......o...'},cp='....x.......x...',cd=.2,bs='r.......5.......'),
 mystery=dict(bpm=118,sc=MIN,mel=(8,76,98),mel2=(70,52,70),comp=(45,57,88),pad=(48,55,46),bas=(43,82),
  a=('0m 0m 8 7:7','1:.5 3:.5 5:.5 8:.5 7#:1 5:1|6:.5 5:.5 4:.5 3:.5 5:1 1:1|3:.5 6:.5 8:.5 10:.5 8:1 6:1|7#:.5 9:.5 7#:.5 5:.5 4:1 2:1'),
  b=('5m 0m 2dim 7:7','4:1 6:.5 8:.5 11:1 8:1|10:1 8:.5 5:.5 3:1 5:1|4:.5 6:.5 9:.5 8:.5 6:1 4:1|5:1 7#:1 9:1 -:1'),
  dr={81:'....o.......o...',75:'o.....o...o.....'},cp='x..x..x.x..x..x.',cd=.14,bs='r.......5.......'),
 fanfare=dict(bpm=126,sc=MAJ,mel=(56,69,104),mel2=(60,62,92),comp=(48,57,74),pad=(61,50,76),bas=(58,88),
  a=('0 5 0 7','1:.75 1:.25 5:2 3:.5 5:.5|6:1.5 5:.5 4:1 6:1|5:.75 5:.25 8:2 7:.5 8:.5|9:1.5 8:.5 7:1 5:1'),
  b=('9m 5 2m 7','8:1.5 7:.5 6:1 3:1|6:1.5 8:.5 6:1 4:1|4:.5 5:.5 6:1 9:1 6:1|7:1 5:1 9:1 -:1'),
  dr={36:'x.......x.......',38:'x..ox.oox..oxooo',49:'x...............'},cp='x.x.x.x.x.x.x.x.',cd=.2,bs='r.......5...5...',pauk=1),
 funk=dict(bpm=106,sc=MIN,mel=(61,67,92),comp=(7,60,84),pad=(16,55,46),bas=(36,104),
  a=('0m7 0m7 5:7 5:7','-:.5 5:.25 7:.25 8:.5 7:.5 5:1 -:1|-:.5 3:.25 4:.25 5:.5 4:.5 1:1 -:1|-:.5 6#:.5 8:.5 6#:.5 4:1 -:1|8:.5 8:.25 7:.25 6#:.5 4:.5 8:1 -:1'),
  b=('8 10 0m7 0m7','6:.75 8:.25 10:1 8:1 6:1|7:.75 9:.25 11:1 9:1 7:1|8:.5 10:.5 8:.5 7:.5 5:1 3:1|5:.5 7:.5 8:1 -:2'),
  dr={36:'x..x..x...x..x..',38:'....x..o.o..x..o',42:'xoxoxoxoxoxoxoxo'},cp='..x..x....x..x.x',cd=.1,bs='r..r..8...r.5.7.'),
 bossa=dict(bpm=134,sc=MAJ,mel=(73,76,88),comp=(24,57,78),pad=(11,60,44),bas=(32,90),
  a=('0M7 9m7 2m7 7:7','7:1.5 5:.5 3:1 5:1|8:1.5 5:.5 3:2|6:1.5 8:.5 6:1 4:1|4:1 2:.5 7:.5 5:2'),
  b=('5M7 5m7 0M7 7:7','10:1.5 8:.5 6:1 8:1|8:1.5 4:.5 8:2|7:1.5 5:.5 3:1 5:1|4:1 7:1 9:1 -:1'),
  dr={36:'o..oo..oo..oo..o',37:'x..x..x...x..x..',42:'o.o.o.o.o.o.o.o.'},cp='x..x..x...x..x..',cd=.18,bs='r.....5.5.....r.'),
 cumbia=dict(bpm=98,sc=MIN,mel=(21,70,96),mel2=(56,70,66),comp=(25,60,74),bas=(33,98),
  a=('0m 0m 7:7 0m','5:.5 8:.5 8:.25 7:.25 5:.5 3:.5 5:.5 1:1|3:.5 5:.5 5:.25 4:.25 3:.5 1:1 -:1|2:.5 4:.5 4:.25 5:.25 7#:.5 9:.5 7#:.5 5:1|8:.5 5:.5 3:.5 5:.5 1:1 -:1'),
  b=('5m 0m 7:7 0m','8:.75 6:.25 4:.5 6:.5 8:1 6:1|8:.75 5:.25 3:.5 5:.5 8:1 5:1|7#:.5 9:.5 11:.5 9:.5 7#:1 5:1|8:1 8:.5 8:.5 8:1 -:1'),
  dr={36:'x.......x.......',69:'x.oox.oox.oox.oo',62:'....x.o.....x.oo',56:'x...x...x...x...'},cp='....x.......x...',cd=.2,bs='r.....3.5.......'),
 disco=dict(bpm=124,sc=MIN,mel=(48,69,90),mel2=(81,69,52),comp=(4,60,74),pad=(50,57,52),bas=(38,96),
  a=('0m 8 3 10','5:1.5 8:.5 7:.5 5:.5 3:1|6:1.5 8:.5 6:.5 5:.5 3:1|5:1.5 7:.5 5:.5 4:.5 3:1|4:1 7:1 9:1 7:1'),
  b=('5m 0m 8 10','8:.5 8:.5 6:.5 8:.5 11:1 8:1|10:.5 10:.5 8:.5 5:.5 8:2|10:.5 8:.5 6:.5 8:.5 10:1 8:1|9:1 11:1 7:1 -:1'),
  dr={36:'x...x...x...x...',39:'....x.......x...',46:'..x...x...x...x.',42:'x...x...x...x...'},cp='..x..x..x..x..x.',cd=.14,bs='r.8.r.8.r.8.r.8.'),
 quiz=dict(bpm=144,sc=MAJ,mel=(13,76,104),mel2=(12,64,84),comp=(16,60,66),bas=(33,94),
  a=('0 9:7 2:7 7:7','1:.5 3:.5 5:.5 3:.5 6:1 5:1|8:.5 6:.5 5:.5 3:.5 6:1 -:1|9:.5 8:.5 6:.5 4#:.5 6:1 2:1|5:.5 6:.5 7:.5 9:.5 5:1 -:1'),
  b=('5 0 7:7 0','8:1 6:.5 4:.5 6:1 8:1|5:1 3:.5 1:.5 3:1 5:1|7:.5 5:.5 4:.5 2:.5 4:1 7:1|8:.5 5:.5 3:.5 5:.5 8:1 -:1'),
  dr={36:'x.....x.x.......',38:'....x.......x..o',42:'x.x.x.x.x.x.x.x.',54:'....x.......x...'},cp='..x...x...x...x.',cd=.14,bs='r...5...r...5...'),
 rustig=dict(bpm=88,sc=MAJ,mel=(11,74,74),mel2=(24,62,40),comp=(4,60,56),pad=(89,57,46),bas=(32,74),
  a=('0M7 9m7 5M7 7','5:2 3:1 5:1|8:2 7:1 5:1|6:2 5:1 3:1|2:3 -:1'),
  b=('9m7 5M7 2m7 7','8:2 10:1 8:1|6:2 8:1 6:1|4:2 6:1 5:1|7:3 -:1'),
  dr={42:'o...o...o...o...',37:'........o.......'},cp='x.....x...x.....',cd=.4,bs='r.......5.......'),
 chip=dict(bpm=150,sc=MAJ,mel=(80,72,70),mel2=(80,60,40),comp=(81,60,40),arp=1,bas=(87,78),
  a=('0 7 9m 5','8:.5 5:.5 8:.5 10:.5 12:1 10:1|9:.5 7:.5 5:.5 7:.5 9:1 11:1|10:.5 8:.5 6:.5 8:.5 10:1 8:1|8:.5 6:.5 4:.5 6:.5 8:1 -:1'),
  b=('5 7 0 0','6:.5 8:.5 11:.5 8:.5 10:1 8:1|7:.5 9:.5 12:.5 9:.5 11:1 9:1|12:1 10:.5 8:.5 5:1 8:1|10:.5 9:.5 8:1 5:1 -:1'),
  dr={36:'x...x...x...x...',38:'....x.......x...',42:'x.x.x.x.x.x.x.x.'},cp='xxxxxxxxxxxxxxxx',cd=.08,bs='r.r.8.r.r.r.8.5.'),
)
KEUZE=dict(tijdlijn=('rustig',0,1,0),lies=('surf',2,1,0),dave=('surf',0,.96,0),ooo=('bossa',2,1.04,0),galibier=('musette',0,1,0),stelvio=('western',2,1,0),types2=('ska',0,1,0),helm=('mystery',0,1,0),radio=('funk',4,1,0),uur2=('disco',0,1.02,0),jaar2=('swing',0,1,0),pauze=('chip',0,1,0),
 rank=('quiz',0,1,0),klas=('ska',5,.96,1),strada=('ragtime',0,1,0),cup=('fanfare',-2,1,0),rex=('chip',4,1.06,1),koe01=('cumbia',2,1,0),clip01=('musette',0,.96,0),clip02=('surf',4,1,0),
 etappes=('quiz',4,.95,1),appgroep=('bossa',0,1,0),knechten=('rock',4,1,0),braet=('funk',0,1.04,1),wind=('surf',0,1,1),letras=('cumbia',-3,1.05,1),burton=('ragtime',3,.98,1),
 teckel=('swing',4,1.04,1),steil=('rock',0,1.04,1),trui=('disco',4,1,1),plassen=('mystery',3,1.05,1),bank=('bossa',5,.96,1),elleboog=('western',-2,1.05,1),club=('fanfare',2,1,1),veldrit=('ska',-3,1.04,0),
 muiltje=('rock',2,1.05,0),moovideo=('swing',2,1.02,0),vos2=('musette',2,1,1),rollen=('disco',-2,1,0),eten=('cumbia',4,1,0),gelost=('western',4,1.08,0),geel=('musette',-2,1,0),
 uitslag=('fanfare',0,1.05,0),race=('surf',2,1,0),coffee2=('bossa',2,1,0),tour1903=('ragtime',-2,1,0),tour1904=('ragtime',5,1.04,1),girmay=('fanfare',4,1,1),agent=('funk',2,1,0),h2h=('western',0,1.1,0))
def toon(d,sc,k):
    up=d.endswith('#');n=int(d.rstrip('#'))-1;return k+12*(n//7)+sc[n%7]+(1 if up else 0)
def akk(s):
    import re
    r=re.match(r'(\d+):?(.*)',s);return int(r[1]),Q[r[2]]
def dicht(pc,c): # noot met deze toonnaam die het dichtst bij c ligt
    return c+((pc-c+6)%12)-6
def noten(naam,key,maten,van,seed=1):
    s=S[naam];n=s.get('n',4);R=random.Random(seed);N=[];st=n*4
    def add(ch,t,d,p,v):
        N.append((ch,max(0,t+R.uniform(-.008,.008)),d,int(p),max(1,min(127,int(v+R.uniform(-6,6))))))
    sw=lambda t:t+(.16 if s.get('sw') and abs(t%1-.5)<.01 else 0)
    for b in range(maten):
        deel=s['ab'[((b//4)+van)%2]];ch=[akk(c) for c in deel[0].split()][b%4];r,q=ch;t0=b*n;tx=deel[1].split('|')[b%4].split()
        t=0;ml=s['mel'];k=ml[1]//12*12+key%12;hoog=(b//4)%3==2
        assert abs(sum(float(x.split(':')[1]) for x in tx)-n)<1e-6,(naam,b,tx)
        for x in tx:
            d,l=x.split(':');l=float(l)
            if d!='-':
                p=toon(d,s['sc'],k)
                while p>ml[1]+17: p-=12
                while p<ml[1]-10: p+=12
                if s.get('trem') and l>=1:
                    for j in range(int(l*4)): add(0,t0+t+j*.25,.24,p,ml[2]-(0 if j==0 else 14))
                else: add(0,t0+sw(t),l*.9,p,ml[2])
                if s.get('oct'): add(0,t0+sw(t),l*.9,p+12,ml[2]-22)
                if 'mel2' in s: # tweede stem: dichtstbijzijnde akkoordnoot onder de melodie
                    m2=s['mel2'];o=[p-z for z in range(3,10) if (p-z-key-r)%12 in [y%12 for y in q]]
                    if o and (b//4)%2==0 or 'mel2' in s and naam in('ska','fanfare') and o: add(1,t0+sw(t),l*.85,o[0],m2[2])
            t+=l
        cs=[dicht((key+r+i)%12,s['comp'][1]) for i in q];
        if s.get('pow'): g=36+(key+r)%12;g+=12 if g<40 else 0;cs=[g,g+7,g+12]
        for j,c in enumerate(s['cp'][:st]):
            if c=='.': continue
            t=t0+sw(j/4)
            if s.get('arp'): add(2,t,.2,cs[j%len(cs)]+(12 if j%8>3 else 0),s['comp'][2])
            else:
                for z,p in enumerate(sorted(cs)): add(2,t+z*.012,s['cd']*n if 0 else s['cd']/60*s['bpm'],p,s['comp'][2]-(0 if j%4==0 else 8))
        if 'pad' in s:
            for i in q: add(3,t0,n*.96,dicht((key+r+i)%12,s['pad'][1]),s['pad'][2])
        bk=28+((key+r)-28)%12;iv={'r':0,'5':7,'8':12,'3':q[1],'7':10}
        idx=[j for j,c in enumerate(s['bs'][:st]) if c!='.']
        for a,j in enumerate(idx): add(4,t0+sw(j/4),min(((idx+[st])[a+1]-j)/4*.9,1.4),bk+iv[s['bs'][j]],s['bas'][1])
        if s.get('pauk') and b%2==0: add(5,t0,1,36+(key+r)%12,96)
        for d,pat in s['dr'].items():
            for j,c in enumerate(pat[:st]):
                if c!='.' and not(d==49 and b%4): add(9,t0+sw(j/4),.2,d,102 if c=='x' else 66)
        if b%4==3 and 38 in s['dr']: # roffel naar het volgende deel
            for j in range(2): add(9,t0+n-.5+j*.25,.2,(45,43)[j],88)
    # slotklap
    e=maten*n;q=(0,3,7) if s['sc'] is MIN else (0,4,7)
    for i in q:
        add(0,e,2,dicht((key+i)%12,s['mel'][1]),s['mel'][2]);add(2,e,2,dicht((key+i)%12,s['comp'][1]),s['comp'][2])
    add(4,e,2,28+(key-28)%12,s['bas'][1]);add(9,e,1,36,110);add(9,e,1,49 if naam not in('bossa','mystery','musette','ragtime') else 81,84)
    return N
def midi(naam,N,bpm,pad):
    s=S[naam];ev=[];P=480
    prog={0:s['mel'][0],2:s['comp'][0],4:s['bas'][0],5:47};pan={0:64,1:84,2:40,3:92,4:64,5:58}
    if 'mel2' in s: prog[1]=s['mel2'][0]
    if 'pad' in s: prog[3]=s['pad'][0]
    for c,p in prog.items(): ev+=[(0,0,bytes([0xC0|c,p])),(0,0,bytes([0xB0|c,10,pan[c]])),(0,0,bytes([0xB0|c,91,38]))]
    for c,t,d,p,v in N: a=int(t*P);ev+=[(a,2,bytes([0x90|c,p,v])),(a+max(30,int(d*P)),1,bytes([0x80|c,p,0]))]
    ev.sort(key=lambda e:(e[0],e[1]));o=bytearray(b'\0\xff\x51\x03'+int(6e7/bpm).to_bytes(3,'big'));l=0
    def vl(n):
        b=[n&127];n>>=7
        while n: b.append(n&127|128);n>>=7
        return bytes(b[::-1])
    for t,_,m in ev: o+=vl(t-l)+m;l=t
    o+=b'\0\xff\x2f\0';open(pad,'wb').write(b'MThd'+struct.pack('>IHHH',6,0,1,P)+b'MTrk'+struct.pack('>I',len(o))+o)
def spoor(naam,key,tempo,van,duur,sr=44100,seed=1):
    """stereo muziek van precies duur seconden, met de slotklap ongeveer 1 seconde voor het einde"""
    s=S[naam];n=s.get('n',4);bpm=s['bpm']*tempo;eind=duur-1.0;maten=max(1,round(eind/(n*60/bpm)));bpm=maten*n*60/eind
    d=tempfile.mkdtemp();midi(naam,noten(naam,key,maten,van,seed),bpm,d+'/a.mid')
    subprocess.run(['fluidsynth','-ni','-q','-g','.6','-r',str(sr),'-o','synth.chorus.active=0','-F',d+'/a.wav',SF,d+'/a.mid'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    w=wave.open(d+'/a.wav');a=np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2)/32768.;m=int(duur*sr);a=np.vstack([a,np.zeros((max(0,m-len(a)),2))])[:m].copy()
    a/=np.sqrt((a**2).mean())+1e-9;return a,bpm,maten
