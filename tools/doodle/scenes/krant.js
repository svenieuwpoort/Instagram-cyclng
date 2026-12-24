// voorpagina van onze eigen sensatiekrant De Koerier. SIZE=1500x2120 node rec.js krant 1
go(1,(t,D,C)=>{const K=D.K,W=D.WH,x=D.x,R='#d5202a',P='#ff5fa2',B='#1c4fb0',G='#2FA84F',Y='#FFD21F',ME={col:P,helmet:W,belly:1};D.begin(.01,'#f6f1e3');
 const fit=(s,w)=>w/D.wid(s,1),big=(s,px,y,w,col,k=.21)=>{const z=fit(s,w);D.text(s,px,y,z,{al:'l',col,w:z*k,max:9999});return z;},
 box=(a,b,c,d,fill,o={})=>D.shape([[a,b],[c,b-3],[c+2,d],[a-2,d+3]],{fill,solid:true,c:false,w:9,am:2.4,...o}),
 // regels die niemand leest
 col=(a,b,w,n,q)=>{for(let j=0;j<n;j++){const e=j==n-1?.55:.92+D.h1(q+j)*.08,P=[];for(let i=0;i<=26;i++)P.push([a+w*e*i/26,b+j*25+(i%2?-4:4)*(.5+D.h1(q+j*31+i))]);D.line(P,{w:3.6,s:q+j,am:1.2,col:'#5a5348'});}},
 kop=(s,px,py)=>{const c=document.createElement('canvas');const I=Ink(c,Math.ceil(3.1*s),Math.ceil(3.3*s),2);I.x.translate(1.5*s,1.55*s);I.x.scale(s*.0031,s*.0031);vaart(I,{los:1,w:28,tong:0,stuur:1});x.drawImage(c,px-1.5*s,py-1.55*s,3.1*s,3.3*s);};
 // titelbalk
 D.text('donderdag 24 december 2026',52,72,34,{al:'l'});D.text('gratis. cappuccino 4,50',1448,72,34,{al:'r'});
 box(40,96,1460,318,B,{w:11,s:3});{const z=170,y=294;D.text('de k',86,y,z,{al:'l',col:W,w:z*.2});const a=86+D.wid('de k',z);D.text('erier',a+222,y,z,{al:'l',col:W,w:z*.2});kop(84,a+112,212);}
 D.text('de krant van wakker fietsend nederland',750,367,32);
 // drie lokkertjes
 [[40,500,Y,K,'wind weer tegen','ook op de terugweg'],[516,980,R,W,'kerst op de rollen','4 uur naar een muur kijken'],[996,1460,Y,K,'uur in de rij','voor 1 plak bananenbrood']].forEach(([a,b,f,c,s,u],i)=>{box(a,382,b,498,f,{s:10+i});D.text(s,(a+b)/2,439,46,{col:c,max:b-a-44});D.text(u,(a+b)/2,481,29,{col:c,max:b-a-44});});
 // de schreeuwkop
 big('politie stopt',52,712,1396,K);big('pogačar',52,1088,1396,R,.2);
 D.text('eerst het klimrecord, toen het zwaailicht',52,1178,46,{al:'l',max:1396});
 // de foto
 x.save();x.translate(0,92);
 const f=[40,1108,1000,1640];x.save();x.beginPath();x.rect(...[f[0],f[1],f[2]-f[0],f[3]-f[1]]);x.clip();x.fillStyle='#bfe0f2';x.fillRect(f[0],f[1],1000,600);C.sun(120,1190,40);C.hills(1420,{h:1.2});D.shape([[20,1580],[500,1572],[1020,1582],[1020,1660],[20,1660]],{fill:'#cdbf9d',solid:true,c:false,w:10,s:20});C.palm(80,1584,74);
  C.car(805,1576,66,W,{flip:true});D.line([[660,1522],[950,1520]],{w:13,col:'#2f7fe0',s:730});D.shape([[772,1436],[776,1410],[826,1410],[830,1436]],{fill:'#2f7fe0',solid:true,w:7,s:731,c:false});for(let j=0;j<5;j++){const a=-2.6+j*.52;D.line([[800+Math.cos(a)*48,1420+Math.sin(a)*48],[800+Math.cos(a)*78,1420+Math.sin(a)*78]],{w:8,col:'#2f7fe0',s:732+j});}
  C.rider(300,1582,65,{col:W,helmet:W,ph:.4,mouth:'open',s:280});
  {const a=585,y=1588,s=64,z=(u,v)=>[a-u*s,y+v*s];C.guy(a,y,s,{col:'#2b3f8c',top:'none',shades:true,flip:true,s:700,mouth:'open',rh:[1.95,-3.75]});D.shape([z(-.62,-4.72),z(-.72,-5.2),z(-.1,-5.5),z(.72,-5.28),z(.7,-4.78)],{fill:W,solid:true,w:8,s:720,am:2});D.line([z(-.6,-4.74),z(.72,-4.8),z(1.12,-4.62)],{w:14,col:'#2b3f8c',s:721,am:1});}
  C.cow(905,1634,54,{s:88,flip:true});C.bub('ho eens even',745,1166,44,600,1238,{s:55});x.restore();D.shape([[f[0],f[1]],[f[2],f[1]-3],[f[2]+2,f[3]],[f[0]-2,f[3]+3]],{w:10,c:false,s:21,am:2.4});
 D.text('de koe (rechts) zag alles, maar wil niets zeggen',44,1684,32,{al:'l',max:950});
 // rechterkolom
 D.shape([[1030,1106],[1212,1100],[1216,1152],[1028,1156]],{fill:R,solid:true,c:false,w:0,s:30});D.text('exclusief',1122,1143,36,{col:W,max:166});
 D.text('"hij was in',1030,1236,64,{al:'l',max:420});D.text('de aanbieding"',1030,1302,66,{al:'l',max:420});D.text('fietser (51) liegt thuis over prijs',1030,1344,32,{al:'l',col:R,max:420});C.bike(1200,1492,46,{frame:R,s:60});D.shape([[1330,1398],[1352,1370],[1446,1366],[1448,1426],[1354,1430]],{fill:Y,solid:true,c:false,w:7,s:61});D.text('5.900',1400,1412,32,{s:62,max:80});
 D.line([[1026,1516],[1456,1512]],{w:7,s:31});
 D.text('dave stond er',1030,1576,54,{al:'l',max:420});D.text('wéér alleen',1030,1656,62,{al:'l',col:R,max:420});D.text('"8 uur is 8 uur"',1030,1700,32,{al:'l',max:420});
 // onderkant
 x.translate(0,14);
 D.line([[40,1712],[750,1706],[1460,1713]],{w:10,s:32});
 D.text('man (43) rijdt 12 km',50,1776,50,{al:'l',max:520});D.text('en eet 3 stukken taart',50,1830,44,{al:'l',max:520,col:R});col(52,1862,250,5,400);C.guy(425,1972,23,{...ME,s:100,mouth:'open',rh:[1.35,-2.9]});C.cake(505,1968,32);
 D.line([[600,1734],[596,1974]],{w:7,s:33});
 D.text('het weer',630,1776,50,{al:'l'});C.cloud(905,1850,56,{s:40});for(let j=0;j<3;j++)D.line([[646,1822+j*22],[700,1812+j*22],[760,1826+j*22],[800-j*20,1816+j*22]],{w:7,col:B,s:41+j});D.text('heen: tegenwind',630,1914,36,{al:'l',max:340});D.text('terug: tegenwind',630,1962,36,{al:'l',max:340,col:R});
 box(1004,1738,1458,1974,Y,{s:50});D.text('te koop',1231,1808,48,{});D.text('racefiets, 1x gebruikt',1231,1856,34,{max:410});D.text('reden: berg',1231,1912,42,{col:R});D.text('bel mij, niet mijn vrouw',1231,1952,28,{max:410});x.restore();
});
