// profielfoto's: beeld n = versie n. Uitsnede 1080x1080 vanaf y 420, midden (540,960), alles binnen straal 470
go(6,(t,D,C)=>{D.begin(0);const K=D.K,W=D.WH,R='#d5202a',P='#ff5fa2',n=Math.round(t),X=540,Y=960;
 const wheel=(x,y,r,w,col=K,sp=4)=>{D.circ(x,y,r,{w,col,s:31,am:3});for(let i=0;i<sp;i++){const a=.35+i*Math.PI/sp;D.line([[x+Math.cos(a)*r*.93,y+Math.sin(a)*r*.93],[x-Math.cos(a)*r*.93,y-Math.sin(a)*r*.93]],{w:w*.36,col,s:33+i,am:2});}D.dot(x,y,w*.55,col);};
 const cow=(x,y,s,helm)=>{const lw=s*.062,q=(u,v)=>[x+u*s,y+v*s],o={w:lw,am:4};
  if(!helm){D.line([q(-.3,-.5),q(-.42,-.78),q(-.3,-.95)],{w:lw*1.3,s:11});D.line([q(.14,-.52),q(.24,-.8),q(.12,-.97)],{w:lw*1.3,s:12});}
  D.shape([q(-.42,-.32),q(-.86,-.5),q(-.92,-.2),q(-.62,-.04),q(-.4,-.08)],{fill:K,solid:true,...o,s:13});D.shape([q(.32,-.36),q(.62,-.58),q(.74,-.34),q(.42,-.12)],{fill:W,solid:true,...o,s:14});
  D.shape([q(-.44,-.5),q(-.05,-.58),q(.3,-.5),q(.42,-.05),q(.56,.36),q(.34,.68),q(-.06,.72),q(-.34,.46),q(-.42,.0)],{fill:W,solid:true,...o,s:15});
  D.shape([q(-.42,-.42),q(-.12,-.48),q(-.08,-.1),q(-.3,.1),q(-.4,.0)],{fill:K,w:0,s:16,am:3});
  D.shape([q(-.2,.3),q(.1,.2),q(.44,.22),q(.58,.42),q(.34,.7),q(-.06,.74),q(-.28,.54)],{fill:'#ff9fb6',solid:true,...o,s:17});D.dot(...q(.08,.4),s*.045);D.dot(...q(.36,.38),s*.045);D.line([q(-.08,.58),q(.12,.65),q(.36,.55)],{w:lw*.8,s:18});
  D.circ(...q(-.2,-.17),s*.085,{fill:W,solid:true,w:lw*.5,s:19,am:1});D.dot(...q(-.18,-.16),s*.05);D.dot(...q(.2,-.17),s*.055);
  if(helm){D.shape([q(-.6,-.34),q(-.52,-.74),q(-.1,-.98),q(.32,-.78),q(.5,-.36),q(.0,-.44)],{fill:helm,solid:helm==W,...o,s:21});for(const u of[-.36,.27])D.line([q(u*.8-.02,-.78),q(u-.03,-.52)],{w:lw*1.15,s:22+u});D.shape([q(-.12,-.9),q(.02,-.91),q(-.0,-.66),q(-.09,-.66)],{fill:K,solid:true,w:lw*.45,s:26,c:false});D.circ(...q(-.045,-.545),s*.05,{fill:K,solid:true,w:lw*.3,s:27,am:1});D.line([q(.42,-.36),q(.47,.02),q(.55,.3)],{w:lw*.62,s:25});}};
 if(n==1){D.shape([[470,520],[614,512],[588,1090],[502,1094]],{fill:K,solid:true,w:26,s:5,c:false});wheel(545,1270,118,40);}
 if(n==2){D.shape([[250,1700],[300,1390],[440,1290],[640,1290],[800,1400],[860,1700]],{fill:P,w:30,s:6});C.head(500,1010,400,{helmet:W,mouth:'smile',lw:30,s:500});}
 if(n==3)cow(530,1000,500,P);
 if(n==4){D.shape([[-20,400],[560,400],[540,1520],[-20,1520]],{fill:P,w:0,s:6,c:false});cow(560,1000,470,null);}
 if(n==5){C.head(400,1120,300,{helmet:W,mouth:'open',lw:26,s:500});D.shape([[728,560],[850,552],[826,930],[752,934]],{fill:K,solid:true,w:22,s:5,c:false});wheel(792,1064,74,28);}
});
