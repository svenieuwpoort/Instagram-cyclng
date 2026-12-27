// swipepost stelling (Sven 27-12-2026: "kijk waar mensen discussie over hebben"): oortjes in de koers, houden of verbieden? Beeld n op t = n, alles tussen y 285 en 1635.
// Feiten (2 bronnen: rouleur.cc "This is radio clash", tour-magazin.de 31-5-2026 "Professional racing without radio"): profs hebben een oortje met de ploegleider in de auto;
// voor = veiligheid (waarschuwen voor gevaar), tegen = renners moeten zelf nadenken, koers wordt voorspelbaar; WK en Spelen worden zonder oortjes gereden (Rouleur; Tour: kampioenschappen traditioneel zonder).
// Geen namen van renners of ploegleiders, geen citaten. De ploegleider in de auto is Dave.
go(20,(t,D,C)=>{const n=Math.round(t),K=D.K,W=D.WH,x=D.x,P='#ff5fa2',B='#2f7fe0',R='#d5202a',G='#1f9d4d',me={col:P,belly:1.1,helmet:W,s:200};D.begin(n*.17+.01,'#FFD21F');
 const lucht=(c='#8fd0ee')=>{D.shape([[-30,880],[1110,876],[1110,1500],[-30,1500]],{fill:c,solid:true,w:11,s:20,c:false});C.veld(1500,'#5aa45a',{s:9});D.shape([[-30,1500],[1110,1496],[1110,1640],[-30,1640]],{fill:'#8f8a86',solid:true,w:11,s:24,c:false});},
 kop=(a,b,o={})=>{D.text(a,540,590,o.z||124,{s:n+3,max:930,col:o.col||K});if(b)D.text(b,540,745,o.z2||64,{col:R,s:n+11,max:930});},
 draad=(x0,y0,x1,y1)=>{const p=[];for(let k=0;k<=14;k++){const q=k/14;p.push([x0+(x1-x0)*q,y0+(y1-y0)*q+Math.sin(k*1.9)*22]);}D.line(p,{w:6,s:77});},
 auto=(a,b,s=92)=>{C.car(a,b,s,B,{head:z=>{const[hx,hy]=z(-.2,-2.5);D.circ(hx,hy,s*.42,{fill:'#f2b48c',solid:true,w:8,s:430});D.dot(hx+s*.12,hy-s*.1,s*.06);D.circ(hx+s*.2,hy+s*.14,s*.1,{fill:K,solid:true,w:0,s:431});D.shape([[hx+s*.45,hy+s*.08],[hx+s*1.15,hy-s*.3],[hx+s*1.15,hy+s*.5]],{fill:W,solid:true,w:7,s:432});}});D.text(C.br('team dave'),a,b-s*.62,s*.34,{s:447,col:W,max:s*2.3});},
 kaartje=(t2,a,b,c,z=96,o={})=>{const w=D.wid(t2,z)/2+z*.5;x.save();x.translate(a,b);x.rotate(o.rot||0);D.shape([[-w,-z*.85],[w,-z*.9],[w+4,z*.55],[-w-3,z*.6]],{fill:c,solid:true,w:11,s:500+z});D.text(t2,0,z*.32,z,{col:W,s:510+z});x.restore();};
 C.logo(62,372,44);
 if(n==1){D.text('race radios',540,600,172,{w:25,max:940});kaartje('keep',290,800,G,88,{rot:-.04});D.text('or',548,832,66);kaartje('ban',790,800,R,88,{rot:.04});lucht();auto(290,1590,84);C.rider(740,1585,96,{...me,ph:.8,mouth:'flat'});draad(420,1420,800,1140);C.bub('left! no, other left',370,1000,50,300,1290,{s:52,max:500});D.text('swipe',900,960,56,{rot:-.06,col:R});D.arrow([[850,995],[930,1005],[1000,995]],{col:R,w:8});}
 if(n==2){kop('how it works','every pro has the team car in his ear',{z:120,z2:60});lucht();auto(290,1590,84);C.rider(760,1585,96,{...me,ph:1.6,mouth:'open'});draad(420,1420,820,1140);
  [['eat',190,960],['drink',470,1010],['faster',230,1095],['not that fast',420,1185]].forEach(([w,a,b],k)=>C.sign(w,a,b,50,{s:40+k,bg:W,max:420}));D.text('ok ok ok',860,975,48,{rot:.06});}
 if(n==3){kaartje('keep',260,570,G,100,{rot:-.05});D.text('them',730,612,124);D.text('the car sees trouble before you do',540,745,60,{col:R,max:930});lucht('#bfe3b4');auto(250,1590,78);C.rider(620,1585,92,{...me,ph:2.2,mouth:'open'});draad(370,1430,680,1160);
  C.bub('hole on the right!',350,1000,50,270,1300,{s:52,max:500});D.shape([[850,1560],[960,1552],[1000,1580],[940,1610],[840,1600]],{fill:K,solid:true,w:8,s:81});D.arrow([[900,1420],[905,1530]],{col:R,w:9});D.text('thanks dave',815,965,46,{rot:-.05,max:340});}
 if(n==4){kaartje('ban',240,570,R,100,{rot:-.05});D.text('them',680,612,124);D.text('worlds and olympics: no radios',540,745,62,{col:R,max:930});lucht('#f3c9a0');
  C.rider(270,1585,92,{...me,ph:.4,mouth:'flat'});C.rider(700,1585,92,{col:B,helmet:K,ph:1.9,mouth:'open',s:320});C.bub("who's up the road?",330,960,50,360,1050,{s:52,max:500});C.bub('no idea',840,960,52,810,1050,{s:54,max:300});}
 if(n==5){kop('me?',"i'd keep mine",{z:150,z2:84});lucht();C.rider(300,1585,100,{...me,ph:1.1,mouth:'smile'});C.post('home',800,1500,300,54,{s:61});D.arrow([[740,1330],[880,1330]],{w:10,col:R});
  C.bub('i got lost in my own street',440,935,48,410,1020,{s:52,max:600});C.cow(860,1600,62,{flip:true,nod:-.1,s:88});}
 if(n==6){D.text('keep or ban?',540,600,160,{w:24,max:940});D.text('type one word',540,750,78,{col:R});kaartje('keep',290,1000,G,120,{rot:-.05});kaartje('ban',810,1010,R,120,{rot:.05});
  C.guy(280,1600,92,{...me,rh:[1.1,-2.3],lh:[-.7,-1.9],mouth:'smile'});C.cow(760,1600,96,{flip:true,nod:-.1,s:88});C.bub('ban. more chaos',740,1265,48,760,1340,{s:53,max:420});D.line([[-20,1604],[540,1598],[1100,1605]],{w:9});}
});
