// The Weekly Moo nr. 1, 27-12-2026
// Kop: Pogacar deelde za 26-12 krofi (gevulde donuts) uit bij het Sloveense NK veldrijden in Stozice, Ljubljana, in kersttrui, als toeschouwer (24ur.com, siol.net, cyclinguptodate.com, cnews.fr).
// Lokkertje 1: Lucinda Brand wint de wereldbeker Namen 27-12 en stopt de reeks van Sara Casasola (wielerflits.nl, tour-magazin.de, sporza.be). De rest gaat over naamloze fietsers.
window.MOO={date:'sunday 27 december 2026',nr:1,price:'free. doughnut 1.50',
 teasers:[['brand wins namur',"casasola's streak is over",(D,C,t)=>{C.rider(-6,-2,15.5,{col:'#2f7fe0',helmet:D.WH,ph:t*9,s:100});for(let j=0;j<5;j++){const p=(t*2+j/5)%1;D.dot(-26-p*24,-8-Math.sin(p*3)*26*(.5+j*.1),4,'#6b431f');}}],
  ['new indoor trainer','the whole street knows',(D,C,t)=>{C.rider(-6,-2,15.5,{col:'#ff5fa2',helmet:D.WH,belly:1,ph:t*14,mouth:'open',s:100});for(const e of[0,1])D.line([[-34-e*10,-74],[-41-e*10,-58],[-34-e*10,-42]],{w:5,s:40+e,col:D.WH});}],
  ['new bike day','same old legs',(D,C,t)=>{C.bike(-2,-6,17,{frame:'#d5202a',ph:t*3,s:83});}]],
 head:['pogačar hands out','doughnuts'],hook:'pogačar hands out doughnuts',sub:'he only came to watch the cross in ljubljana',tag:'yum',
 caption:'he wore a christmas jumper. the cow (right) was in the queue four times',
 sky:'#cfe6f2',fx:665,
 photo(D,C,t,u,M,kop){const W=D.WH,K=D.K,R='#d5202a',G='#1f8a4c',
  // krof: rond, goudbruin, lichte rand, poedersuiker, jam
  krof=(a,b,r,j=0)=>{D.circ(a,b,r,{fill:'#c9813a',solid:true,w:Math.max(4,r*.2),s:300+j,am:1.5});D.line([[a-r*.86,b+r*.12],[a,b+r*.26],[a+r*.86,b+r*.12]],{w:r*.24,col:'#f3d9a0',s:320+j,am:1});for(const[e,f]of[[-.4,-.4],[.05,-.6],[.42,-.35],[.0,-.25]])D.dot(a+e*r,b+f*r,r*.1,W);D.dot(a+r*.1,b-r*.8,r*.17,R);},
  kist=(a,b,s,n=6)=>{for(let j=0;j<n;j++)krof(a-s*.72+(j%4)*s*.48,b-s*.78-(j>3?s*.34:0)+(j%2)*4+(j>3?0:0),s*.27,j);D.shape([[a-s,b-s*.72],[a+s,b-s*.75],[a+s*.92,b],[a-s*.92,b]],{fill:'#e9c48a',solid:true,c:false,w:9,s:340});D.text('krofi',a,b-s*.2,s*.44,{s:341});};
  C.cloud(250,110,70);C.cloud(1190,80,56);C.hills(560,{h:1.3});for(const[a,s]of[[60,120],[1370,130],[1250,90]])C.tree(a,680,s,{s:a});kop();
  // parcours: gras, modder, lint
  D.shape([[-20,690],[460,682],[980,694],[1440,684],[1440,780],[-20,780]],{fill:'#7a5230',solid:true,c:false,w:10,s:20});
  const weg=u>1.75,cheer=u>.3;C.fans(790,1150,640,45,['#2f7fe0','#FFD21F','#ff5fa2',G],t,{s:20});
  D.line([[640,612],[960,622],[1440,606]],{w:15,col:R,s:21});for(const a of[680,1010,1330])D.line([[a,596],[a+3,692]],{w:13,s:a});
  // de tafel met de kist, weg zodra de koe is geweest
  D.shape([[470,560],[690,556],[690,584],[470,588]],{fill:W,solid:true,c:false,w:8,s:23});D.line([[492,588],[486,694]],{w:11,s:24});D.line([[668,586],[674,694]],{w:11,s:25});if(!weg)kist(580,558,82);else for(let j=0;j<4;j++)D.dot(520+j*36,552-(j%2)*4,5,'#c9813a');
  // hij gooit, in kersttrui, met helm en zonnebril
  C.bike(150,694,62,{frame:W,s:200});const g=(t*1.7)%1,arm=weg?0:Math.sin(Math.min(1,g*2.2)*Math.PI);C.guy(372,700,86,{col:R,helmet:W,shades:true,s:280,mouth:'smile',lh:[-.85,-2.0],rh:weg?[1.0,-2.0]:[1.15+arm*.35,-3.0-arm*1.5]});
  for(const[v,c]of[[-3.3,W],[-2.55,W]])D.line([-.5,-.3,-.1,.1,.3,.5].map((e,j)=>[372+e*86,700+(v+(j%2)*.18)*86]),{w:9,col:c,s:270+v*3,am:1});C.tree(373,700-2.62*86,17,{s:277,col:G});
  if(!weg)for(let j=0;j<3;j++){const p=((t*.85+j/3)%1);krof(mix(500,820+j*140,p),mix(330,520,p)-Math.sin(p*Math.PI)*210,27,40+j);}
  // clou: de koe loopt weg met de hele kist
  const naar=ease((u-1.15)/.55),weg_=ease((u-1.8)/1.5),X=weg?mix(840,1075,u>50?1:weg_):mix(1290,840,naar);C.cow(X,744,72,{s:88,flip:!weg,nod:Math.sin(t*(u>1.15?13:4))*.08});if(weg){kist(X-30,744-172,70);if(u<50)C.bub("it's for the kids",905+(X-840)*.15,345,46,X+70,470,{s:66,max:420});}
 },
 story1:{l:['"christmas','500 is done"'],sub:'rider (44) meant grams of cake',
  draw(D,C,t,u,M){const los=u>1.05;D.line([[-10,262],[460,259]],{w:8,s:9});C.guy(108,264,40,{col:'#ff5fa2',helmet:D.WH,belly:los?1.5:1,s:100,mouth:los?'open':'smile',rh:[.95,-5.1+Math.sin(t*10)*.15],lh:[-.95,-5.1+Math.cos(t*10)*.15],elb:-1});
   // weegschaal met taart onder een doek
   D.shape([[236,212],[414,210],[420,262],[230,264]],{fill:'#cfd3da',solid:true,c:false,w:8,s:61});M.L(los?'500 g':'500',262,252,36,{s:62,w:8,col:los?'#d5202a':D.K,max:130});D.line([[226,206],[424,203]],{w:14,s:63});
   if(los){C.cake(325,198,62);const p=Math.min(1,(u-1.05)/.4);if(p<1)D.shape([[250+p*230,60-p*90],[400+p*230,50-p*90],[430+p*230,130-p*90],[240+p*230,140-p*90]],{fill:D.WH,solid:true,w:8,s:65});}else D.shape([[232,200],[250,92],[325,66],[400,92],[420,200]],{fill:D.WH,solid:true,w:8,s:65});}},
 story2:{l:['dave showed up','on boxing day'],sub:'"the group chat said 8 am"'},
 weather:{l:['2026: headwind','2027: headwind']},
 ad:{l:['wanted','your holiday ride','a cow rates it','dm @cyclng'],draw:window.ADCLIP},
 hide:[[1440,496,10,1],[88,1428,12],[238,1956,9],[1180,1765,9],[556,1958,9]],
 ask:['how many cows','did you spot?']};
