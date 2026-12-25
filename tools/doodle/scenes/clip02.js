// DE KOE KEURT JE FILMPJE, nr 2: Luka Mezgec op de rollen. Maken: sh clip.sh clip02 <video> <uit.mp4>
// KNIP 0-2.8 3.0-5.8 6.9-9.4 9.8-12.3
// SCHUIF 300
// Feiten: rugnummer 177 met zijn naam erop in beeld, zelfde nummer op en.wikipedia.org (List of teams and cyclists in the 2021 Tour de France). Opname 17-7-2021 13:32 in Libourne = etappe 20, tijdrit Libourne - Saint-Emilion;
//   Mezgec startte om 14:05 (cyclingnews.com/news/2021-tour-de-france-stage-20-time-trial-start-times). Laatste koers EK Slovenie 4-10-2026, in 2027 ploegleider bij Red Bull-Bora-Hansgrohe
//   (cyclingnews.com, cyclinguptodate.com en idlprocycling.com, sept/okt 2026). Vanaf 1-1-2027 dus altijd in de verleden tijd als renner.
go(18.8,(t,D,C)=>{const K=D.K,W=D.WH,x=D.x,R='#d5202a',P='#ff5fa2',Y='#ffc400',MAKER='roxy',T=[0,2.8,5.6,8.1,10.6,14.7],ME={col:P,helmet:W,belly:1,s:400};let i=T.findIndex((a,j)=>t>=a&&t<(T[j+1]||99));const u=t-T[i];D.begin(t);
 const hd=(a,b,o={})=>{D.text(a,540,352,o.z||104,{s:i+(o.s||0),p:on(u-(o.v||0),-.12,.26)});if(b)D.text(b,540,470,o.z2||80,{col:R,s:i+9+(o.s||0),p:on(u-(o.v||0),o.d||.2,.32)});},
 pad=(L,v)=>{if(v<L[0][0]||v>L[L.length-1][0])return null;const k=Math.max(1,L.findIndex(e=>e[0]>=v)),a=L[k-1],b=L[k],q=(v-a[0])/(b[0]-a[0]);return[mix(a[1],b[1],q),mix(a[2],b[2],q)];},
 bord=(tx,a)=>{const v=u-a;if(v<0)return;const e=v<.14?v/.14:1+Math.sin(Math.min(1,(v-.14)/.4)*9)*.06*(1-Math.min(1,(v-.14)/.4)),y=mix(1960,1488,e);D.line([[238,1860],[240,y]],{w:16,s:70,col:'#7a4a25'});C.sign(C.br(tx),240,y,104,{s:71,bg:W});},
 koe=(tx,a,o={})=>{C.cow(mix(o.in?1500:900,900,ease((u-.1)/.4)),1810+Math.sin(t*7)*4,98,{s:88,flip:true,nod:Math.sin(t*(u>a?13:4))*(u>a?.16:.05)});if(tx&&u>a)C.bub(tx,o.x||760,o.y||1290,o.z||64,800,1420,{s:60+i});},
 hart=(X,Y0,s,c,q)=>D.shape([[X,Y0+s*.9],[X-s,Y0-s*.1],[X-s*.75,Y0-s*.75],[X-s*.25,Y0-s*.75],[X,Y0-s*.3],[X+s*.25,Y0-s*.75],[X+s*.75,Y0-s*.75],[X+s,Y0-s*.1]],{fill:c,solid:true,w:7,s:q}),
 // hoofd van de monteur, sec vanaf begin van scene 2 (scene 3 loopt door)
 hoofd=(v)=>{const m=pad([985,985,907,778,713,626,583,510,454,402,380,354,346,346,354,410,445,510,570,618,670,734,778,799,886,950,1015,1080,1250].map((X,k)=>[k/6,X,[821,821,800,800,778,756,734,726,695,691,683,691,691,691,704,704,717,717,717,730,739,747,760,760,741,762,784,784,784][k]]),v);if(m&&m[0]<1150)C.sign('not luka',Math.min(m[0],868),m[1]+30,58,{s:81,bg:Y});};
 if(i<4){const e=i==0?ease((t-.05)/.5):1;gat(D,mix(-40,50,e),540,mix(1120,1030,e),mix(1980,1750,e),t);
  if(e>.95)for(const[X,Y0]of[[70,548],[1012,1740]]){const c=Math.cos(-.7),s=Math.sin(-.7),q=(p,r)=>[X+p*c-r*s,Y0+p*s+r*c];D.shape([q(-70,-22),q(70,-22),q(70,22),q(-70,22)],{fill:P,solid:true,w:8,s:X,c:false});}
  if(MAKER)D.text('clip: '+MAKER,1022,196,42,{al:'r',s:77,max:560});}
 if(i==0){// hij staat stil op de rollen, ik fiets er vrolijk naast
  hd('the only pro','i can keep up with',{z:122,z2:92});const e=Math.min(1,t/.85),k=1-Math.pow(1-e,3),X=(e<.55?mix(-260,900,e/.55):mix(900,740,ease((e-.55)/.45)))+(e<1?0:Math.sin(t*5)*14),S=mix(250,128,k),Yb=mix(1900,1850,k);for(let j=0;j<7;j++){const a=1250-((t*2300+j*330)%1950),d=t<.8;if(d||j<4)D.line([[a,d?1240+j*92:1862+j%2*26],[a+(d?330:190),d?1236+j*92:1860+j%2*26]],{w:d?17:12,s:15+j,col:W});}C.rider(X,Yb,S,{...ME,ph:t*(t<.8?24:15),mouth:t<.8?'open':'smile',rot:t<.8?-.06:0});if(u>1.15)C.bub('easy',X-230,1135,76,X+70,1235,{s:61});}
 if(i==1){hd('luka mezgec','tour 2021, last time trial',{z:120,z2:72});const m=pad([[1,615,640],[1.2,600,572],[1.4,600,608],[1.6,600,640],[1.8,552,660],[2,540,680],[2.2,552,700],[2.4,512,780],[2.6,500,868],[2.8,500,940]],u);if(m&&u>1.15){const a=[];for(let k=0;k<=16;k++){const q=-2.6+k*.41;a.push([m[0]+Math.cos(q)*(188+k*.8),m[1]+Math.sin(q)*(56+k*.6)]);}D.line(a,{w:17,col:R,s:62,p:on(u,1.15,.4)});}koe(u<1.75?'any spots?':'a few',.7,{in:1});bord('3/10',1.75);}
 if(i==2){hd('pro bike: 2 mechanics',u>.7?'my bike: youtube':'',{z:88,z2:92,d:.7});koe('no spots',.6);bord('1/10',1.2);hoofd(u);}
 if(i==3){hd('then she saw the bus','',{z:94});if(u>.45)D.text('black. white. spots.',540,470,80,{col:R,s:44,p:on(u,.45,.32)});hoofd(u+2.5);const a=on(u,1.0,.35);if(a>0)D.circ(205,730,200,{w:18,col:R,s:63,p:a});if(u>1.1)for(let j=0;j<6;j++){const q=((u-1.1)*.75+j/6)%1;hart(mix(800,250,q)+Math.sin(q*9+j)*40,mix(1480,820,q),30+j%3*9,[R,P,W][j%3],90+j);}koe('mum?',.95,{z:96,x:770,y:1270});bord('10/10',1.6);}
 if(i==4){// 2027: hij zit in de volgwagen en ik kan hem niet meer bijhouden
  if(u<2.1)hd('luka retired in 2026','new job: team car',{z:92,z2:92});else hd("aaand he's gone",'i lasted 12 seconds',{z:104,z2:80,v:2.1,s:3});
  D.shape([[-30,560],[1110,555],[1110,1960],[-30,1960]],{fill:'#8fd0ee',solid:true,w:14,s:2,c:false});C.cloud(1290-((t*160)%1560),690,110,{s:20});C.heuvel(1330,120,330,'#5aa45a',t*210,{s:7,stap:330});C.veld(1325,'#8cc152',{s:9});C.hek(1330,110,t*620,{w:120});C.veld(1470,'#6b6a70',{s:10});for(let j=0;j<4;j++){const a=1300-((t*1300+j*430)%1750);D.line([[a,1800],[a+210,1797]],{w:16,s:15+j,col:W});}
  const v=u-2.25,cx=u<2.25?mix(-520,735,ease(u/.75))+Math.sin(t*4)*8:735+Math.pow(Math.max(0,v),2)*1900,cy=1560+Math.sin(t*22)*4,S=158;
  if(cx<1700){C.car(cx,cy,S,'#2b3566',{head:z=>{for(const a of[-.55,.35])C.bike(...z(a,-2.12),36,{frame:a<0?R:Y,ph:0,s:520+a*10,lw:7});}});C.head(cx+S*.36,cy-S*1.72,84,{helmet:'#2b3566',top:'cap',mouth:'smile',s:560});D.limb([[cx+S*.1,cy-S*1.3],[cx-S*.35,cy-S*1.75],[cx-S*.4+Math.sin(t*14)*22,cy-S*2.35]],26,C.SK,{lw:8,s:570});}
  if(v>0)for(let j=0;j<6;j++){const q=v*1.6-j*.12;if(q>0&&q<1)D.circ(520+j*90,1590-q*90,26+q*46,{fill:W,solid:true,w:8,s:580+j});}
  C.rider(mix(250,190,ease((u-2.25)/1.2)),1790,124,{...ME,ph:t*(u<2.25?15:9),mouth:u<2.25?'smile':'open',tired:u<2.25?.1:.9});if(u>2.75)C.bub('luka?',330,1010,92,330,1120,{s:66});if(u>3)C.cow(mix(1400,900,ease((u-3)/.4)),1600,66,{s:88,flip:true,nod:Math.sin(t*12)*.16});}
 if(i==5)C.jouwclip(t,u,['old clips are fine','your group ride','a bus with spots'],'mum?');
 C.logo(62,196,44);
});
