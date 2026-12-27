// klimduel 2: Stelvio (lang) tegen Mortirolo (steil), zelfde snelheid. Vervolg op h2h (Ventoux/Alpe), op Facebook de eerste uitschieter (169.000 keer bekeken, 150 reacties, stand 26-12-2026).
// Feiten: Stelvio vanaf Prato 24,3 km, 7,4%, 2758 m, 48 genummerde bochten die aftellen (bikeraceinfo.com, biketips.com). Mortirolo vanaf Mazzo 12,4 km, 10,5%, 1852 m (bormio.eu, wikipedia). Bratwurst op de top (bikeraceinfo.com, cycleblaze.com).
// 27-12-2026 nagekeken door de experts ontwerp en animatie (.claude/agents): grap boven y=1570, onderste weg echt steil, koe haalt in, val, stilte voor de oom-grap, wissels op de maat.
// Som: 12,4/8 = 1h33, 24,3/8 = 3h02, dan nog 11,9 km te gaan
go(18.4,(t,D,C)=>{const K=D.K,W=D.WH,R='#d5202a',P='#ff5fa2',B='#2f7fe0',O='#ff6b35',G='#8cc152',LB='#8fd0ee',AS='#8f8a86',T=[0,2.7,6.5,9.24,13.05,15.75];let i=T.findIndex((a,j)=>t>=a&&t<(T[j+1]||99));const u=t-T[i];D.begin(t);
 const S={col:B,helmet:W,belly:1,s:200},M={col:O,helmet:K,s:300},hm=k=>{const m=k/8*60;return Math.floor(m/60+1e-6)+':'+String(Math.floor(m%60+.001)).padStart(2,'0');};
 const hd=(a,b,o={})=>{D.text(a,540,350,o.z||112,{s:i+3,p:i?on(u,-.12,.26):1,max:930});if(b)D.text(b,540,466,o.z2||76,{col:R,s:i+11,p:i?on(u,.15,.3):1,max:930});},
 vlak=(y0,y1,c,s=2)=>D.shape([[-30,y0],[1110,y0-4],[1110,y1],[-30,y1+3]],{fill:c,solid:true,w:12,s,c:false}),
 berg=(X,Y0,s,c,sn=1,q=1)=>{D.shape([[X-s*1.1,Y0],[X-s*.45,Y0-s*.95],[X,Y0-s*1.5],[X+s*.5,Y0-s*.8],[X+s*1.15,Y0]],{fill:c,solid:true,w:11,s:q,am:2});if(sn)D.shape([[X-s*.3,Y0-s*1.12],[X,Y0-s*1.5],[X+s*.28,Y0-s*1.1],[X+s*.08,Y0-s*1.2],[X-s*.08,Y0-s*1.02]],{fill:W,solid:true,w:8,s:q+1,c:false,am:1.5});},
 // schuine weg door (540,y) met helling h, gevuld tot yb
 helling=(y,h,yb,gr,s)=>{const f=X=>y-(X-540)*h;D.shape([[-30,f(-30)-26],[540,f(540)-32],[1110,f(1110)-26],[1110,yb],[-30,yb]],{fill:gr,solid:true,w:11,s,c:false});D.shape([[-30,f(-30)-6],[1110,f(1110)-6],[1110,f(1110)+74],[-30,f(-30)+74]],{fill:AS,solid:true,w:11,s:s+1,c:false});return f;},
 strepen=(f,v,s)=>{for(let j=0;j<4;j++){const a=1300-((t*v+j*400)%1600);D.line([[a,f(a)+38],[a+150,f(a+150)+36]],{w:12,s:s+j,col:W});}};
 // twee banen onder elkaar: boven de Stelvio, onder de Mortirolo
 const duo=(o)=>{const v=o.v||520;vlak(545,1020,LB,2);for(let j=0;j<5;j++){const a=1500-((t*v*.12+j*330)%1650);berg(a,1000,210+(j%2)*70,j%2?'#8a86b8':'#a5a2c9',1,20+j*3);}
  const f=helling(940,.074,1100,G,5);strepen(f,v*2.4,40);
  vlak(1045,1960,'#bfe3a8',3);D.x.save();D.x.beginPath();D.x.rect(0,1048,1080,912);D.x.clip();for(let j=0;j<7;j++){const a=1250-((t*v*.9+j*215)%1505);C.tree(a,1555-(a-540)*.2,150+(j%3)*34,{s:60+j,col:j%2?'#1f8a4c':'#2f6b3a'});}D.x.restore();
  const g=helling(1520,.2,1980,'#5aa45a',7);strepen(g,v*2.0,46);D.line([[-20,1046],[540,1041],[1100,1046]],{w:18,s:9});return[f,g];};
 if(i==0){hd('stelvio vs mortirolo','which one hurts more?',{z:100,z2:80});const[f,g]=duo({v:700}),q=ease((u+.1)/.6),x1=mix(110,215,q)+Math.sin(t*4)*8,x2=mix(80,268,q)+Math.sin(t*5)*8;
  C.rider(x1,f(x1)+22,66,{...S,ph:t*13,rot:-.074,mouth:'smile'});C.rider(x2,g(x2)+26,84,{...M,ph:t*9,rot:-.2+Math.sin(t*10)*.03,stand:.9,tired:.6,mouth:'open'});
  const kx=mix(-200,690,ease((u-.9)/1.2));C.cow(kx,g(kx)+52-Math.abs(Math.sin(t*10))*20,62,{s:88,nod:Math.sin(t*10)*.16});
  C.sign('24.3 km',750,640,96,{s:12,bg:B,col:W,p:on(u,.25,.2)});C.sign('10.5%',790,1160,110,{s:14,bg:O,col:W,p:on(u,.5,.2)});}
 if(i==1){// profielen op dezelfde schaal
  hd('both at 8 km/h','one long, one steep',{z:112,z2:82});const km=mix(.5,12.4,Math.min(1,u/3.75)),sx=38,X0=70,ys=k=>1035-k*12.6-8*Math.sin(k*1.3),ym=k=>1560-k*19.8-7*Math.sin(k*1.5),pr=(y,n,b)=>{const Q=[];for(let k=0;k<=n;k+=.5)Q.push([X0+k*sx,y(k)]);Q.push([X0+n*sx,y(n)],[X0+n*sx+60,b],[X0,b]);return Q;};
  vlak(545,1045,LB,2);C.cloud(1250-(t*70)%1500,650,90,{s:21});C.cloud(1250-(t*50+700)%1500,760,60,{s:24});D.shape(pr(ys,24.3,1040),{fill:'#a5a2c9',solid:true,w:12,s:30,c:false,am:2});D.shape([20,21,22,23,24.3].map(k=>[X0+k*sx,ys(k)]).concat([[X0+24.3*sx+22,ys(24.3)+120],[X0+23*sx,ys(23)+70],[X0+22*sx,ys(22)+110],[X0+21*sx,ys(21)+50]]),{fill:W,solid:true,w:9,s:31,c:false,am:1.5});
  vlak(1045,1960,'#ffe9a8',3);D.shape(pr(ym,12.4,1566),{fill:'#5aa45a',solid:true,w:12,s:33,c:false,am:2});for(let j=0;j<8;j++)C.tree(X0+sx*(4.6+j*1.0),1555,40+j*6,{s:70+j,col:'#1f7a3f'});vlak(1562,1960,G,8);
  D.text('stelvio 7.4%',985,1005,66,{al:'r',s:12});D.text('mortirolo',1005,1150,56,{al:'r',s:13});D.text('10.5%',1005,1262,78,{al:'r',s:18});
  const a=X0+km*sx,z=Math.min(1,km/12);C.rider(a,ys(km)-3,39,{...S,ph:t*13,rot:-.35,mouth:'smile'});C.rider(a,ym(km)-3,39,{...M,ph:t*(9-z*4),rot:-.48+Math.sin(t*13)*.1*z,stand:.9,tired:z,mouth:'open'});
  C.sign(hm(km),830,1396,120,{s:36});if(km>5&&km<10.4)C.bub('48 turns. lovely',a+235,Math.max(612,ys(km)-335),44,a+42,ys(km)-248,{s:52,max:470});if(km>9)C.bub('help',a-235,ym(km)-235,56,a-75,ym(km)-165,{s:17});
  C.cow(960,1690,46,{s:88,nod:Math.sin(t*6)*.14,flip:true});}
 if(i==2){hd('mortirolo in 1:33','legs: gone',{z:112,z2:92});vlak(545,1100,'#f6a99c');C.sun(900,690,62,{col:'#ffc400'});C.cloud(1250-(t*110)%1500,700,110,{s:21});C.heuvel(1100,150,330,'#7fb86a',t*40,{s:7,stap:300});C.veld(1095,'#5aa45a',{s:9});D.shape([[-30,1220],[1110,1210],[1110,1410],[-30,1420]],{fill:AS,solid:true,w:12,s:10,c:false});
  C.post('1852 m',250,1200,330,84,{s:44});D.x.save();D.x.translate(600,1300);D.x.rotate(.12);C.bike(0,0,92,{ph:t*7,s:40,rot:-.05,frame:O});D.x.restore();
  const ad=Math.sin(t*8)*5;const val=ease(u/.33),veer=u>.33&&u<.6?Math.sin((u-.33)/.27*3.14)*30:0;C.guy(730,1480+ad*.4-veer,120,{...M,belly:.25+ad*.02,rot:mix(-.1,-1.5,val*val),lh:[-1.5,-3.6],rh:[1.5,-3.4],mouth:'open',tired:1});for(let j=0;j<5;j++){const q=(t*1.3+j/5)%1;D.shape([[70+j*62,1330-q*150],[96+j*62,1350-q*150],[70+j*62,1382-q*150]],{fill:'#e8fbff',solid:true,w:6,s:73+j,am:1});}
  const cx=mix(1300,900,ease(u/1.5));C.cow(cx,1540-(u<1.5?Math.abs(Math.sin(t*9))*22:0),112,{s:88,flip:true,nod:u>1.4?.42+Math.sin(t*9)*.12:Math.sin(t*10)*.1});if(u>1.5)C.bub('is he done?',735,1000,68,770,1190,{s:53});}
 if(i==3){const v=900,k=mix(12.4,24.3,ease(u/3.1)),L3=u>1.85;D.text(L3?'stelvio: last 3 turns':'stelvio: 12 km to go',540,350,L3?96:100,{s:6,max:930,p:on(u-(L3?1.85:0),-.12,.26)});D.text(L3?'almost there':'still climbing',540,466,84,{col:R,s:14,p:on(u-(L3?1.85:0),.1,.3)});vlak(545,1960,LB);for(let j=0;j<5;j++){const a=1500-((t*v*.1+j*330)%1650);berg(a,1500,480+(j%2)*120,j%2?'#8a86b8':'#a5a2c9',1,20+j*3);}
  const z=ease((k-13)/9),f=helling(1500,.074,1980,z>.55?W:G,5);strepen(f,v*1.7,40);
  // sneeuwmuur en bochtbordjes 3, 2, 1
  if(z>.55)for(let j=0;j<4;j++){const a=1500-((t*v*.8+j*380)%1650);D.shape([[a-200,f(a-200)-20],[a-170,f(a-170)-150*z],[a,f(a)-190*z],[a+150,f(a+150)-140*z],[a+190,f(a+190)-20]],{fill:W,solid:true,w:10,s:80+j});}
  [3,2,1].forEach((n,j)=>{const a=1280-(u-(.85+j*.72))*640;if(a>-150&&a<1250){D.line([[a,f(a)-10],[a+3,f(a)-330]],{w:16,s:90+n});C.sign('turn '+n,a,f(a)-350,74,{s:93+n,bg:n==1?'#ffc400':W});}});
  C.rider(330+Math.sin(t*3)*12,f(330)+34,122,{...S,ph:t*12,rot:-.074+Math.sin(t*9)*.03*z,stand:z*.8,tired:.25+z*.6,mouth:z>.5?'open':'flat'});if(z>.4)C.snow(t*2.2,{y0:560,y1:1500,r:9});C.sign(hm(k),770,700,126,{s:36,bg:k>24.2?B:W,col:k>24.2?W:K});}
 if(i==4){hd('3:02. the top','sausage time',{z:118,z2:88});vlak(545,1420,'#5b8fd6');berg(180,1420,420,'#a5a2c9',1,20);berg(930,1420,500,'#8a86b8',1,24);C.snow(t*1.6,{y0:560,y1:1400,r:8});vlak(1410,1960,W,8);
  // kraam: partnerplek op het bord
  D.shape([[560,1560],[560,1190],[1040,1186],[1040,1560]],{fill:C.bc('#c98a54'),solid:true,w:13,s:30,c:false});for(let j=0;j<5;j++)D.shape([[540+j*104,960],[644+j*104,958],[650+j*104,1060],[596+j*104,1096],[534+j*104,1062]],{fill:j%2?W:R,solid:true,w:10,s:31+j,c:false});D.line([[575,1090],[575,1200]],{w:14,s:37});D.line([[1026,1090],[1026,1200]],{w:14,s:38});C.sign(C.br('bratwurst'),800,925,74,{s:39,max:430});D.text('2758 m',540,680,84,{s:40});for(let j=0;j<3;j++)D.line([[690+j*110,1165],[690+j*110+Math.sin(t*7+j)*16,1125],[690+j*110,1100]],{w:8,s:41+j,col:'#7a7670'});
  // me met broodje, hapt
  const h=u<.95?Math.sin(t*7):-.2,hx=.95-.18*(h>0?h:0),hy=-4.15,s=128,gx=290,gy=1640;C.guy(gx,gy,s,{...S,rh:[hx,hy],lh:[-.8,-1.9],mouth:u>.95?'flat':h>0?'open':'smile'});const bx=gx+hx*s+18,by=gy+hy*s-20;D.shape([[bx-70,by-6],[bx-62,by-34],[bx+66,by-38],[bx+76,by-8],[bx+66,by+24],[bx-60,by+26]],{fill:'#e9b872',solid:true,w:9,s:50});D.line([[bx-92,by-12],[bx,by-20],[bx+98,by-14]],{w:34,s:51,col:K});D.line([[bx-90,by-12],[bx,by-20],[bx+96,by-14]],{w:20,s:51,col:'#a8431f'});D.line([[bx-62,by-16],[bx-34,by-30],[bx-8,by-14],[bx+22,by-30],[bx+54,by-14]],{w:8,s:52,col:'#ffc400'});
  const cx=mix(1350,850,ease((u-.1)/.55));C.cow(cx,1790-(u<.65?Math.abs(Math.sin(t*14))*24:0),118,{s:88,flip:true,nod:u>.7?-.12+Math.sin(t*22)*.05:Math.sin(t*10)*.1});if(u>.7)C.bub('is that my uncle?',755,1262,54,735,1400,{s:54,max:460});}
 if(i==5){hd('long or steep?','which one hurts more?',{z:128,z2:76});const[f,g]=duo({v:560});C.rider(300,f(300)+22,66,{...S,ph:t*12,rot:-.074,tired:.8,mouth:'open'});C.rider(270,g(270)+26,84,{...M,ph:t*6,rot:-.2+Math.sin(t*12)*.05,stand:.9,tired:1,mouth:'open'});const wp=Math.sin((t-15.77)*5.78)*24;C.sign('long',735,715-Math.max(0,wp),118,{s:36,bg:B,col:W,p:on(u,.25,.2)});C.sign('steep',750,1165-Math.max(0,-wp),118,{s:37,bg:O,col:W,p:on(u,.5,.2)});C.cow(880,g(880)+62,54,{s:88,flip:true,nod:Math.sin(t*8)*.15});}
 C.logo(62,196,44);
});
