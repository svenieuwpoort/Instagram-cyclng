// rank 'em (idee Sven 27-12-2026): elke week een ranglijst die de kijker zelf maakt, antwoord = 5 letters. Editie 1: de vijf monumenten.
// Versie 2 (28-12-2026, niveau 3): beeld 1 meteen heel, camera per deel, ranglijst op een podium in de lucht, eindlijst op eigen kleur.
// Feiten: Luik-Bastenaken-Luik sinds 1892 en de oudste; Milaan-Sanremo bijna 300 km en de langste; Lombardije = koers van de vallende bladeren, oktober; Vlaanderen = korte steile kasseihellingen (en.wikipedia.org/wiki/Cycling_monument, efprocycling.com/cycling-101/cycling-101-the-monuments). Winnaar van Roubaix krijgt een kassei als prijs (en.wikipedia.org/wiki/Paris-Roubaix, cyclingweekly.com).
go(17.8,(t,D,C)=>{const K=D.K,W=D.WH,x=D.x,R='#d5202a',P='#ff5fa2',B='#2f7fe0',G='#8cc152',LB='#8fd0ee',AS='#8f8a86',T=[0,2.4,4.2,6.0,7.8,9.6,11.4,14.2];let i=T.findIndex((a,j)=>t>=a&&t<(T[j+1]||99));const u=t-T[i];D.begin(t);
 const KL=[B,'#f2a900','#8a6f55','#1f9d4d','#e0662f'],NM=['milan-sanremo','tour of flanders','paris-roubaix','liège-bastogne-liège','il lombardia'],MIJN=[2,1,0,3,4],me={col:P,helmet:W,belly:1.1,s:200},pro={col:B,helmet:K,s:300};
 const hd=(a,b,o={})=>{D.text(a,540,o.z>140?368:350,o.z||100,{s:i+3,p:i?on(u,-.12,.26):1,max:900});if(b)D.text(b,540,466,o.z2||72,{col:R,s:i+11,p:i?on(u,.12,.28):1,max:900});},
 vlak=(y0,y1,c,s=2)=>D.shape([[-30,y0],[1110,y0-4],[1110,y1],[-30,y1+3]],{fill:c,solid:true,w:12,s,c:false}),
 kaart=(a,b,z,j,o={})=>{x.save();x.translate(a,b);x.rotate(o.rot||0);D.shape([[-z,-z],[z,-z-4],[z+3,z],[-z-3,z+3]],{fill:KL[j],solid:true,w:Math.max(8,z*.13),s:500+j*7});D.text('abcde'[j],0,z*.42,z*1.5,{col:W,s:510+j});x.restore();},
 keien=(y0,y1,v,s)=>{for(let r=0;r*58<y1-y0;r++)for(let k=-1;k<11;k++){const a=k*118+(r%2)*59-((t*v)%118),b=y0+r*58;D.shape([[a+6,b+8],[a+104,b+5],[a+108,b+48],[a+8,b+50]],{fill:(k+r)%3?'#a39c94':'#8f8780',solid:true,w:6,s:s+r*13+((k%5)+5)%5,am:2});}};
 if(i==0){hd('rank these 5','monuments. best to worst',{z:152,z2:74});D.cam(1.01+.05*ease(u/2.4),540,1250);vlak(545,1960,LB);C.cloud(1250-(t*90)%1500,690,95,{s:21});C.heuvel(1420,210,330,'#7fb86a',t*420,{s:7,stap:300});C.veld(1410,'#5aa45a',{s:9});
  for(let j=0;j<5;j++){const q=1;kaart(182+j*179,748+Math.sin(t*6+j)*26-Math.max(0,Math.sin((u-j*.16)*7))*(u<1?40:0),82,j,{rot:Math.sin(t*5+j*1.7)*.09});}
  const mx=mix(200,520,ease(u/2.4));C.cow(870,1560,92,{s:88,flip:true,nod:C.kijk(t)*.15});C.rider(mx,1720,122,{...me,ph:t*12.5,mouth:'tanden'});D.uncam();}
 if(i==1){hd('a: milan-sanremo','almost 300 km of waiting',{z:104,z2:84});D.cam(1+.05*ease(u/1.8),400,1250);C.kamer(1560,{y0:545,col:'#9ec9e8',lijn:'#7fb0d4'});C.bank(300,1560,520,{col:'#8c5bb0'});const ad=Math.sin(t*3.4);C.guy(380,1532,104,{...me,belly:1.2+ad*.08,sit:true,mouth:'open',tired:1,rot:-.12});
  for(let j=0;j<3;j++){const q=(t*.6+j/3)%1;D.text('z',470+q*150+j*10,1010-q*220,50+q*60,{col:K,s:40+j,rot:.2});}
  C.tv(800,1560,430,290,(w,h)=>{D.shape([[0,h*.6],[w,h*.55],[w,h],[0,h]],{fill:'#3f8fd0',solid:true,w:6,s:60,c:false});D.shape([[0,h*.52],[w,h*.46],[w,h*.62],[0,h*.68]],{fill:AS,solid:true,w:6,s:61,c:false});for(let k=0;k<6;k++){const a=((t*60+k*34)%(w+80))-40;D.dot(a,h*.57-(a/w)*h*.06,11,[R,B,'#ffc400',P,K,'#1f9d4d'][k]);}D.text('6h to go',w/2,h*.3,54,{s:62});},{});
  kaart(150,700,74,0,{rot:Math.sin(t*4)*.06});C.cow(690,1840,74,{s:88,nod:C.kijk(t)*.08});D.uncam();}
 if(i==2){hd('b: tour of flanders','cobbles and beer at 10 am',{z:100,z2:70});D.cam(1.01+.05*ease(u/1.8),700,1250);vlak(545,1960,LB);C.cloud(1250-(t*80)%1500,680,90,{s:21});const f=X=>1500-(X-540)*.3;D.shape([[-30,f(-30)-40],[1110,f(1110)-40],[1110,1960],[-30,1960]],{fill:'#5aa45a',solid:true,w:11,s:5,c:false});
  x.save();x.translate(540,1500);x.rotate(-Math.atan(.3));x.translate(-540,-1500);keien(1470,1590,-260,70);x.restore();
  C.fans(-20,1130,f(540)-330,52,['#f2a900',K,'#f2a900',R,B],t,{s:3});for(let j=0;j<3;j++){const a=170+j*330,b=f(a)-330;D.line([[a,b+190],[a+3,b-30]],{w:10,s:30+j});D.shape([[a+4,b-30],[a+120,b-18+Math.sin(t*9+j)*10],[a+116,b+52+Math.sin(t*9+j)*10],[a+5,b+44]],{fill:'#f2c200',solid:true,w:8,s:33+j});D.dot(a+60,b+12+Math.sin(t*9+j)*8,17,K);}
  const rx=mix(250,470,u/1.8);C.rider(rx,f(rx)+30,96,{...pro,col:R,ph:t*8,rot:-.29+Math.sin(t*11)*.04,stand:.9,tired:.6,mouth:'open'});
  // me met bier langs de weg
  C.guy(860,f(860)+150,92,{...me,rh:[1.3,-3.6+Math.sin(t*7)*.12],lh:[-.7,-1.9],mouth:'smile'});const bx=860+1.3*92+10,by=f(860)+150+(-3.6+Math.sin(t*7)*.12)*92-30;D.shape([[bx-30,by-44],[bx+30,by-46],[bx+28,by+40],[bx-28,by+42]],{fill:'#f2a900',solid:true,w:8,s:55});D.shape([[bx-34,by-70],[bx+34,by-72],[bx+34,by-40],[bx-34,by-38]],{fill:W,solid:true,w:7,s:56});
  kaart(150,700,74,1,{rot:Math.sin(t*4)*.06});D.uncam();}
 if(i==3){hd('c: paris-roubaix','the winner gets a rock',{z:108,z2:84});D.cam(1.03+.03*ease(u/1.8),540,1250,Math.sin(t*41)*5,Math.sin(t*53)*6);vlak(545,1960,'#d9c8a8');C.cloud(1250-(t*60)%1500,680,90,{s:21});vlak(1180,1960,'#b59a6a',5);keien(1380,1560,900,70);vlak(1560,1960,'#b59a6a',8);
  const sx=Math.sin(t*37)*9,sy=Math.sin(t*43)*12;C.rider(330+sx,1490+sy,112,{...pro,col:'#1f9d4d',ph:t*13,rot:Math.sin(t*31)*.07,mouth:'open',tired:.4});for(let j=0;j<7;j++){const q=(t*1.6+j/7)%1;D.dot(250-q*230+j*9,1500-Math.sin(q*3.14)*150-j*12,16-q*9,'#8a6f55');}
  // de prijs: een kassei op een sokkel
  const wb=Math.sin(t*9)*.05;x.save();x.translate(800,1330);x.rotate(wb);D.shape([[-95,0],[-80,-90],[80,-94],[96,0]],{fill:W,solid:true,w:10,s:60});D.shape([[-78,-92],[-70,-200],[-10,-232],[62,-206],[80,-96]],{fill:'#8f8780',solid:true,w:11,s:61});D.text('1st',0,-28,50,{s:62});x.restore();for(let j=0;j<5;j++){const a=j/5*6.28+t*2;D.line([[800+Math.cos(a)*150,1160+Math.sin(a)*130],[800+Math.cos(a)*185,1160+Math.sin(a)*160]],{w:8,s:65+j,col:'#f2a900'});}
  kaart(150,700,74,2,{rot:Math.sin(t*4)*.06});C.cow(930,1780,66,{s:88,flip:true,nod:C.kijk(t)*.08});D.uncam();}
 if(i==4){hd('d: liège-bastogne-liège','since 1892. still hurts',{z:84,z2:84});D.cam(1.01+.05*ease(u/1.8),400,1200);vlak(545,1960,LB);C.sun(900,700,56,{col:'#ffc400'});C.heuvel(1500,290,590,'#7fb86a',t*90,{s:6,stap:210});C.heuvel(1500,60,330,'#5aa45a',t*230,{s:7,stap:260});C.veld(1475,'#3f8f4a',{s:9});
  ['hill 9','hill 10','hill 11'].forEach((n,j)=>{const a=1300-(u-(.1+j*.52))*1100;if(a>-200&&a<1300)C.post(n,a,1500,560,72,{s:90+j});});const ry=1470+Math.sin(t*5.5)*60,rr=Math.cos(t*5.5)*.22;C.rider(400,ry,106,{...pro,col:'#e0662f',ph:t*10,rot:rr,stand:rr<0?.7:0,tired:.7,mouth:'open'});
  ['hill 9','hill 10','hill 11'].forEach(()=>{});
  kaart(150,700,74,3,{rot:Math.sin(t*4)*.06});D.uncam();}
 if(i==5){hd('e: il lombardia','falling leaves. tired legs',{z:108,z2:80});D.cam(1.01+.05*ease(u/1.8),500,1300);vlak(545,1960,'#f7dfae');C.heuvel(1380,160,360,'#e09a4a',t*60,{s:6,stap:290});C.veld(1470,'#c9823a',{s:9});for(let j=0;j<5;j++){const a=1250-((t*200+j*300)%1500);C.tree(a,1480,170+(j%2)*40,{s:60+j,col:['#d5502a','#e08a1f','#c23b22'][j%3]});}
  D.shape([[-30,1500],[1110,1492],[1110,1640],[-30,1648]],{fill:AS,solid:true,w:11,s:10,c:false});
  for(let j=0;j<16;j++){const q=(t*.33*(.6+D.h1(j*5))+D.h1(j*3))%1,a=D.h1(j)*1080+Math.sin(t*2+j)*40,b=600+q*900,r=t*3+j;D.shape([[a-20*Math.cos(r),b-20*Math.sin(r)],[a+12*Math.sin(r),b-12*Math.cos(r)],[a+20*Math.cos(r),b+20*Math.sin(r)],[a-12*Math.sin(r),b+12*Math.cos(r)]],{fill:['#d5502a','#e08a1f','#f2c200'][j%3],solid:true,w:5,s:120+j});}
  C.rider(360+Math.sin(t*2)*10,1590,108,{...pro,col:'#8c5bb0',ph:t*6,tired:1,mouth:'open',rot:Math.sin(t*6)*.03});C.cow(830,1620,84,{s:88,flip:true,nod:.35});D.shape([[690,1600],[730,1560],[780,1575],[800,1612],[700,1618]],{fill:'#e08a1f',solid:true,w:7,s:140});
  kaart(150,700,74,4,{rot:Math.sin(t*4)*.06});D.uncam();}
 if(i==6){hd('my order: c b a d e','roubaix first. obviously',{z:100,z2:80});D.cam(1+.05*ease((u-1.2)/.25),700,1350);
  // bord met de vijf kaarten, grootste vooraan; partnerplek op het bord
  vlak(545,1960,'#ffc2dc');C.cloud(1250-(t*60)%1500,600,70,{s:21});C.veld(1500,'#8cc152',{s:9});for(const a of[180,900])D.line([[a,1160],[a+2,1510]],{w:20,s:12+a,col:'#7a4a25'});
  D.shape([[90,640],[990,632],[996,1160],[84,1166]],{fill:C.bc(W),solid:true,w:13,s:30,c:false});C.sign(C.br('the ranking'),540,650,62,{s:31,bg:K,col:W});
  MIJN.forEach((j,k)=>{const z=96-k*11,a=195+k*170+k*k*3,q=ease((u-.15-k*.16)/.25),wk=u>1.5&&j==4?Math.sin(t*22)*.12:Math.sin(t*4+k)*.04;if(q>0){kaart(a,mix(560,890,q)-(j==4&&u>1.5?Math.abs(Math.sin((u-1.5)*9))*70:0),z,j,{rot:wk});D.text(String(k+1),a,1105,60,{s:40+k,col:k?K:R});}});
  C.guy(190,1800,108,{...me,rh:[1.2,-4.3+Math.sin(t*8)*.1],lh:[-.7,-1.9],mouth:'smile'});const cx=mix(1300,810,ease((u-.6)/.5));C.cow(cx,1745,122,{s:88,flip:true,nod:u>1.2?-.1:C.kijk(t)*.1});if(u>1.2)C.bub('e! i eat leaves',702,1232,64,770,1330,{s:53,max:500});D.uncam();}
 if(i==7){hd('your order?','best one first',{z:138,z2:72});D.cam(1,540,1230);vlak(545,1960,'#bfe3f5');C.veld(1560,'#8cc152',{s:9});NM.forEach((n,j)=>{const p=on(u,.1+j*.07,.15),b=655+j*172-(u>1.1?Math.max(0,Math.sin((u-1.1-j*.16)*7))*24:0);if(p>0){kaart(150,b,62,j,{rot:Math.sin(t*5+j*1.3)*.07});D.text(n,245,b+24,j==3?56:64,{al:'l',s:60+j,p,max:700});}});
  C.guy(945,1860,88,{...me,rh:[1.1,-4.2+Math.sin(t*9)*.15],lh:[-1.1,-4.2+Math.cos(t*9)*.15],mouth:'open'});C.cow(640,1840,86,{s:88,flip:true,nod:C.kijk(t)*.15});D.uncam();}
 C.logo(62,196,44);
});
