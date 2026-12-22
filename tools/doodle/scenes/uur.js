// werelduurrecord als wedstrijdje op vier banen. 1 km = 15,6 px
go(16,(t,D,C)=>{const K=D.K,W=D.WH,R='#d5202a',P='#ff5fa2',B='#2f7fe0',O='#e8552d',T1=2.1,T2=8.4,T3=10.6,T4=13.3;D.begin(t);C.logo(62,196,44);
 const Y=[850,1062,1274,1486],RD=[{n:'ganna, 2022',v:56.792,col:B,helmet:K,shades:true},{n:'bussi, 2025',v:50.455,col:O,helmet:W,skin:'#f6cfa8'},{n:'merckx, 1972',v:49.431,col:'#a5672f',top:'hair',helmet:'#2b1a10'},{n:'me, last sunday',v:26,col:P,helmet:W,belly:1}],X=k=>82+k*15.6;
 if(t<T4){const h=t<T1?0:Math.min(1,(t-T1)/(T2-T1)),done=h>=1,stop=40/60;
  RD.forEach((r,i)=>{const me=i==3,q=me?Math.min(h,stop):h,km=r.v*q,x=X(km)+(t<T1?Math.sin(t*9+i)*4:0),y=Y[i],hi=t>=T3?i==3:t>=T2?(i==1||i==2):true;
   D.line([[40,y+2],[540,y-3],[1045,y+3]],{w:9,s:3+i});for(let k=0;k<=60;k+=10)D.line([[X(k),y+2],[X(k),y+16]],{w:6,s:40+i*9+k,am:.8});
   if(me&&h>=stop&&t>=T1){C.bike(x-60,y,26,{frame:K,s:77});C.chair(x+70,y,33);C.guy(x+70,y,33,{...r,sit:true,rh:[1.1,-2.7+.5*Math.sin(t*5)],lh:[.8,-2.2],mouth:'smile',s:400});C.tb(x+150,y,36,72);C.cup(x+150,y-74,24,{s:90});}
   else C.rider(x,y-3,27,{...r,ph:t<T1?t*2:done?t*3:t*(9+r.v*.12),stand:0,tired:me?.7:.15,mouth:i==0?'flat':'open',s:100+i*60});
   D.text(r.n,48,y+45,35,{al:'l',s:i,p:on(t,.35+i*.12,.25)});if(t>T1)D.text(me&&h>=stop&&!done?'coffee':km.toFixed(1)+' km',470,y+45,38,{al:'l',s:i+9,col:R});});
  if(t<T1){D.text('one hour. flat out',540,370,108);D.text('how far do you get?',540,500,80,{col:R,p:on(t,.1,.5)});}
  else if(!done){const m=Math.floor(h*60);C.sign(m+' min',540,420,140,{s:24});}
  else if(t<T3){D.text('bussi beat merckx',540,370,100,{p:on(t,T2,.35)});D.text('by one whole kilometre',540,490,70,{col:R,p:on(t,T2+.5,.45)});D.arrow([[1040,905],[1030,965],[X(50.5)+80,990]],{col:R,w:9,h:28,p:on(t,T2+.7,.3)});}
  else{D.text('me: 17.3 km',540,370,116,{p:on(t,T3,.35)});D.text('and a cappuccino',540,490,76,{col:R,p:on(t,T3+.5,.4)});D.text('there was a queue',540,605,58,{p:on(t,T3+1.2,.4)});}
  if(t>T2)C.cow(960,Y[3],26,{s:88,flip:true,nod:Math.sin(t*4)*.1});
 }else{const u=t-T4;D.text('your best hour?',540,390,116,{p:on(u,-.1,.3)});D.text('number only. no wind excuses',540,510,62,{col:R,p:on(u,.3,.45)});C.ground(1500);C.speed(1545,900,t);C.rider(500+Math.sin(t*3)*10,1500,116,{...RD[3],ph:t*8,tired:.8,mouth:'open',s:280});C.sign(C.br('60:00'),540,645,86,{s:25});C.cow(90,1500,44,{s:88});}
});
