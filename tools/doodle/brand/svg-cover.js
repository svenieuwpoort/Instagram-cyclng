const Y='#FFD21F',K='#17130f',W='#fffdf6',P='#ff4f98',R='#e8305f',B='#2f6bff',D='#f2bd00';
const bg=(I,c)=>{I.x.fillStyle=c;I.x.fillRect(0,0,I.W,I.H);};
// vaste grap: het logo is de berg. HS = hoogte per letter, het uitroepteken is de top
const HS=[.74,.86,.92,1.04,1.3,1.0,.82];
const berg=(I,x,y,H,top=1.3)=>{const o=word(I,x,y,H,{hs:HS.map(h=>h==1.3?top:h),dys:[0,0,0,0,0,0,0]}),s=H/440*1.02,L=(i,dx=0)=>[o[i].cx+dx*H,o[i].top];return{o,s,L};};
const vlag=(I,x,y,s,t,col)=>{I.x.save();I.x.translate(x,y);I.x.scale(s,s);I.stroke([[0,0],[4,-170]],11,{s:2,taper:0});I.shape([[4,-172,1],[I.wid(t,34)+44,-160,1],[I.wid(t,34)+40,-104,1],[4,-108,1]],col,9,{s:3});I.text(t,(I.wid(t,34)+46)/2,-120,34,{s:3,rot:.03,col:W});I.x.restore();};
const wolk=(I,x,y,s)=>{I.x.save();I.x.translate(x,y);I.x.scale(s,s);I.shape([[-110,30],[-120,-14],[-70,-30],[-40,-74],[20,-70],[44,-36],[100,-36],[116,14],[80,34],[0,30]],W,12,{s:4});I.x.restore();};
const zon=(I,x,y,r)=>{for(let i=0;i<11;i++){const a=i/11*6.28;I.brush([[x+Math.cos(a)*r*1.3,y+Math.sin(a)*r*1.3],[x+Math.cos(a)*r*1.62,y+Math.sin(a)*r*1.62]],r*.14,{s:i,col:K});}I.shape(I.oval(x,y,r,r),P,r*.13,{s:3});};
const fan=(I,x,y,s,o={})=>{const c=I.x,q=o.s||1;c.save();c.translate(x,y);c.scale(s*(o.flip?-1:1),s);const l=(A,w,col,z)=>{I.brush(A,w,{nib:1,s:z,am:1});I.brush(A,w-13,{nib:1,col,s:z,am:1});};
 l([[-14,-90],[-18,-8]],26,o.broek||K,q);l([[16,-90],[22,-8]],26,o.broek||K,q+1);l([[0,-168],[2,-104]],64,o.trui||W,q+2);l([[-22,-172],[-58,-214],[-50,-262]],22,o.huid||'#f3c39b',q+3);l([[24,-172],[58,-210],[54,-262]],22,o.huid||'#f3c39b',q+4);
 I.shape(I.oval(2,-226,30,32),o.huid||'#f3c39b',8,{s:q+5});for(const e of[-8,12])I.fill(I.oval(e,-230,4,5),K,{s:q+e,am:.3});I.shape([[-12,-218],[18,-219],[14,-203],[-6,-202]],K,3,{s:q+6,am:.4});I.fill([[-4,-208],[4,-212],[13,-208],[9,-203],[-2,-203]],R,{s:q+6,am:.2});I.shape([[-31,-236],[-20,-262],[4,-268],[28,-256],[34,-236],[0,-242]],o.pet||P,8,{s:q+7});I.stroke([[20,-240],[54,-236]],11,{s:q+8});c.restore();};
const bord=(I,x,y,w,h,lines,z,col=W,rot=0)=>{I.x.save();I.x.translate(x,y);I.x.rotate(rot);I.shape([[-w/2,-h/2,1],[w/2,-h/2-6,1],[w/2+4,h/2,1],[-w/2-3,h/2+4,1]],col,z*.24,{s:9});lines.forEach((t,i)=>I.text(t[0],0,-h/2+z*1.5+i*z*1.35,z,{sp:.26,s:5+i,col:t[1]||K}));I.x.restore();};
const pel=(I,s,L,k=1)=>{};
const scene=(I,x,y,H,top)=>{const{o,s}=berg(I,x,y,H,top);o.forEach(q=>q.y=y);return{o,s,r:(i,dx,dy,rot,op)=>halo(I,J=>fiets(J,o[i].cx+dx*H,o[i].top+dy*H,s*(op.z||1),{rot,...op}),Y,s*13)};};
// in elke letter een grap. H = letterhoogte, o = uitkomst van word()
const slak=(I,x,y,s)=>{const c=I.x;c.save();c.translate(x,y);c.scale(s,s);I.shape([[-86,0],[-60,-22],[20,-20],[48,-70],[78,-74],[88,-40],[70,-4],[0,2]],'#ffe9a8',11,{s:2});I.stroke([[58,-72],[54,-102]],8,{s:3});I.stroke([[76,-72],[84,-100]],8,{s:4});I.fill(I.oval(54,-104,8,8),K,{s:5});I.fill(I.oval(85,-102,8,8),K,{s:6});I.shape(I.oval(-22,-52,46,44),P,11,{s:7});I.stroke([[-22,-52],[-8,-60],[-14,-78],[-42,-70],[-46,-40],[-16,-26]],8,{s:8});I.stroke([[66,-28],[80,-34]],6,{s:9});c.restore();};
const soigneur=(I,x,y,s)=>{const c=I.x;c.save();c.translate(x,y);c.scale(s,s);const l=(A,w,col,z)=>{I.brush(A,w,{nib:1,s:z,am:1});I.brush(A,w-13,{nib:1,col,s:z,am:1});};l([[-6,10],[0,-52]],70,'#22a35a',2);I.shape(I.oval(6,-104,32,34),'#8a5a3c',9,{s:3});for(const e of[2,20])I.fill(I.oval(e,-108,4.4,5.4),K,{s:4+e,am:.3});I.stroke([[0,-90],[12,-84],[24,-92]],5,{s:5});I.shape([[-28,-112],[-20,-142],[8,-148],[34,-134],[38,-112],[4,-120]],W,9,{s:6});l([[10,-40],[56,-34],[96,-66]],25,'#8a5a3c',7);I.shape([[82,-126,1],[112,-128,1],[114,-62,1],[84,-60,1]],B,8,{s:8});I.fill([[90,-146],[106,-146],[106,-126],[90,-126]].map(p=>[...p,1]),K,{s:9});c.restore();};
const ster=(I,x,y,r)=>I.shape([...Array(10)].map((_,i)=>{const a=i*.628-1.57,q=i%2?r*.45:r;return[x+Math.cos(a)*q,y+Math.sin(a)*q,1];}),W,r*.22,{s:x|0,am:.4});
const heli=(I,x,y,s)=>{const c=I.x;c.save();c.translate(x,y);c.scale(s,s);I.stroke([[-60,-6],[-190,-34]],20,{s:2,taper:0});I.stroke([[-196,-66],[-186,-2]],13,{s:3});I.shape([[-80,-20],[-40,-62],[40,-62],[96,-16],[88,30],[20,48],[-60,34]],B,12,{s:4,inside(){I.streaks(-90,-70,100,60,{s:4,gap:20,w:8});}});I.shape([[28,-52],[74,-26],[84,6],[30,6]],W,9,{s:5});I.stroke([[0,-64],[2,-92]],12,{s:6,taper:0});I.stroke([[-150,-88],[0,-98],[156,-92]],13,{s:7});I.stroke([[-60,78],[70,80]],11,{s:8});I.stroke([[-30,44],[-36,78]],9,{s:9});I.stroke([[34,46],[40,78]],9,{s:10});I.text('tv',-28,12,44,{col:W,s:11,sp:.25});c.restore();};
const ploeg=(r,I,o,s,H)=>{const y0=o[0].y;
 halo(I,J=>slak(J,o[0].cx+H*.06,y0-H*.235,s*.72),Y,s*10);
 halo(I,J=>soigneur(J,o[2].cx+H*.02,y0-H*.26,s*.86),Y,s*10);
 halo(I,J=>fan(J,o[3].cx+H*.13,y0-H*.245,s*1.02,{s:61,trui:P,pet:K,huid:'#c98a5e'}),Y,s*10);
 r(0,-.02,.03,-.16,{s:1,gezicht:'dood',trui:B,helm:P,huid:'#8a5a3c',nr:1});r(1,.0,.27,-.5,{s:50,buik:1,trui:P,gezicht:'moe'});r(2,-.02,.03,-.1,{s:90,trui:R,helm:K,huid:'#c98a5e',gezicht:'moe',fiets:B});r(4,0,.02,0,{s:130,koe:1,trui:K,koffie:1,huid:W,z:1.0});
 r(5,-.05,.2,.62,{s:170,trui:W,helm:R,gezicht:'blij',huid:'#5d3a26',fiets:B});r(6,.12,-.22,2.55,{s:220,trui:'#22a35a',helm:W,gezicht:'dood',z:.92});ster(I,o[6].cx+H*.42,o[6].top-H*.3,H*.05);ster(I,o[6].cx+H*.02,o[6].top-H*.33,H*.036);};
const weg=(I,y,h,W0)=>{I.fill([[-60,y+8],[W0+60,y-4],[W0+60,y+h],[-60,y+h+8]].map(p=>[...p,1]),K,{s:2,am:4});for(let i=0;i*190<W0;i++)I.brush([[40+i*190,y+h*.52],[130+i*190,y+h*.51]],13,{col:Y,s:i,nib:1});};
const boom=(I,x,y,s,q=1)=>{I.x.save();I.x.translate(x,y);I.x.scale(s,s);I.brush([[0,0],[-3,-90]],24,{s:q});I.shape([[-62,-90],[-76,-160],[-30,-226],[34,-222],[74,-160],[58,-92],[0,-76]],'#22a35a',12,{s:q+1,inside(){I.streaks(-80,-230,80,-70,{s:q,gap:22,w:9});}});I.x.restore();};
window.ART=[
 {n:'youtube-banner',w:2560,h:1440,k:1,f(I){bg(I,Y);
  zon(I,2230,190,100);wolk(I,330,230,1.35);wolk(I,1010,190,1.0);heli(I,1660,240,1.05);
  weg(I,902,128,2560);const y=906,H=204,{s,r,o}=scene(I,552,y,H,1.0);ploeg(r,I,o,s,H);
  // rechts in de veilige zone: fan met de slogan
  bord(I,1874,650,336,118,[['pro cycling,'],['badly drawn',R]],33,W,-.03);fan(I,1874,y,.74,{s:7,trui:B,pet:P});
  // buiten de veilige zone: links de rest van de koers, rechts het publiek
  boom(I,70,y,.95,3);boom(I,2505,y,1.05,9);
  halo(I,J=>fiets(J,430,y+4,s*.96,{s:210,trui:W,helm:R,huid:'#5d3a26',gezicht:'moe',nr:1,fiets:B}),Y,7);halo(I,J=>fiets(J,270,y+4,s*.96,{s:260,trui:'#22a35a',helm:W,gezicht:'dood',buik:1}),Y,7);
  fan(I,2130,y,.72,{s:21,trui:P,pet:K,huid:'#8a5a3c'});fan(I,2235,y,.66,{s:33,trui:'#22a35a',pet:W,flip:1});vlag(I,2320,y,1.25,'allez!',R);
  // alleen op tv
  I.text('pro cycling, badly drawn',1280,1196,92,{s:4,sp:.27});I.brush([[640,1262],[900,1248],[1500,1260],[1930,1244]],20,{col:P,s:8});
  I.grain(8);}},
 {n:'facebook-cover',w:1640,h:624,k:1,f(I){bg(I,Y);zon(I,1500,95,50);wolk(I,170,110,.75);wolk(I,1255,120,.55);
  weg(I,462,170,1640);const y=466,H=192,{s,r,o}=scene(I,296,y,H);ploeg(r,I,o,s,H);boom(I,60,y,.85,3);boom(I,1575,y,.85,9);
  halo(I,J=>fiets(J,196,y+4,s*.94,{s:210,trui:W,helm:R,huid:'#5d3a26',gezicht:'moe',nr:1,fiets:B}),Y,7);fan(I,1424,y,.66,{s:7,trui:B,pet:P});
  I.x.save();I.fill([[-60,498],[1700,494],[1700,680],[-60,680]].map(p=>[...p,1]),K,{s:12,am:0});I.text('pro cycling, badly drawn',820,585,54,{s:4,col:Y,sp:.27});I.x.restore();I.grain(8);}},
];
// los logo en beeldmerk, zonder achtergrond
ART.push({n:'logo-transparant',w:2800,h:760,k:1,f(I){word(I,70,640,460);}},
 {n:'logo-berg',w:2400,h:1080,k:1,f(I){bg(I,Y);const{r,o,s}=scene(I,90,960,400);ploeg(r,I,o,s,400);I.grain(8);}});
window.ART=[{n:'cover',w:1880,h:624,k:3,f(I){bg(I,Y);I.x.translate(120,0);zon(I,1500,95,50);wolk(I,170,110,.75);wolk(I,1255,120,.55);
 I.fill([[-160,470],[-60,470],[1700,458],[1800,457],[1800,680],[-160,680]].map(p=>[...p,1]),K,{s:2,am:4});
 const y=466,H=192,{s,r,o}=scene(I,296,y,H);ploeg(r,I,o,s,H);boom(I,60,y,.85,3);boom(I,1575,y,.85,9);
 halo(I,J=>fiets(J,196,y+4,s*.94,{s:210,trui:W,helm:R,huid:'#5d3a26',gezicht:'moe',nr:1,fiets:B}),Y,7);fan(I,1424,y,.66,{s:7,trui:B,pet:P});
 I.fill([[-160,498],[1800,494],[1800,680],[-160,680]].map(p=>[...p,1]),K,{s:12,am:0});I.text('pro cycling, badly drawn',820,585,54,{s:4,col:Y,sp:.27});}}];
