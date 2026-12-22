// twee klimmen op dezelfde snelheid, getekend als twee lijnen in een schrift
go(16,(t,D,C)=>{const K=D.K,W=D.WH,R='#d5202a',O='#ff6b35',B='#2f7fe0',T1=2.1,T2=6.3,T3=8.3,T4=12.2,T5=13.8,KA=13.8,KV=21.5;D.begin(t);C.logo(62,196,44);
 const km=t<T1?t*.28:t<T2?mix(.6,KA,(t-T1)/(T2-T1)):t<T3?KA+(t-T2)*.25:mix(KA+.5,KV,ease((t-T3)/(T4-T3))),hm=q=>{const m=q*5;return Math.floor(m/60)+'h'+String(Math.floor(m%60+.001)).padStart(2,'0');};
 const X=k=>132+k*40,ya=k=>1080-Math.min(k,KA)*20.5-10*Math.sin(k*1.3),yv=k=>1545-(k<6?k*9:54+(k-6)*19.5)-8*Math.sin(k*1.1);const prof=(y,n,to,q)=>{const P=[];for(let k=0;k<=n;k+=.6)P.push([X(k),y(k)]);P.push([X(n),y(n)]);return P;};
 if(t<T5){const pa=on(t,-.3,.8);
  // alpe
  D.line([[40,1090],[540,1086],[1040,1092]],{w:7,s:2});D.line(prof(ya,KA),{w:12,s:3,p:pa});D.line([[X(KA),ya(KA)],[X(KA)+3,1085]],{w:8,s:4,p:pa});
  D.line([[40,1557],[540,1552],[1040,1558]],{w:7,s:5});D.line(prof(yv,KV),{w:12,s:6,p:pa});D.line([[X(KV),yv(KV)],[X(KV)-2,1553]],{w:8,s:7,p:pa});
  if(pa>.8){for(let i=0;i<9;i++)C.tree(X(.9+i*1.55),yv(.9+i*1.55)+66,34,{s:20+i});for(let i=0;i<16;i++){const k=15.6+i*.36;D.dot(X(k),yv(k)+30+(i%3)*22,7,W);}for(let i=0;i<3;i++)C.tree(X(2+i*4),ya(2+i*4)+64,30,{s:40+i});}
  const ka=Math.min(km,KA),kv=Math.min(km,KV),win=km>15.3,top=km>=KV-.01,sl=(y,k)=>-Math.atan((y(k)-y(k+.5))/20);
  // renners
  if(km<KA)C.rider(X(ka),ya(ka)-4,34,{col:O,helmet:K,ph:t*12,rot:sl(ya,ka),stand:.5,s:100});else{C.chair(X(KA)-10,ya(KA)-2,34);C.guy(X(KA)-10,ya(KA)-2,34,{col:O,helmet:K,sit:true,mouth:'smile',rh:[1.05,-2.5+.35*Math.sin(t*4)],s:100});C.cup(X(KA)+44,ya(KA)-74+12*Math.sin(t*4),20,{s:120});if(t>T3+1.2)C.zzz(X(KA)-170,ya(KA)-20,t);}
  if(!top)C.rider(X(kv),yv(kv)-4,34,{col:B,helmet:W,ph:t*12,rot:sl(yv,kv)+(win?Math.sin(t*14)*.06:0),stand:.5,tired:win?.9:.3,belly:1,mouth:win?'open':'flat',s:200});else{C.rider(X(KV)-10,yv(KV)-8,34,{col:B,helmet:W,ph:1,rot:-1.45*on(t,T4+.35,.4),belly:1,mouth:'open',s:200});if(t>T4+.9)D.text('ow',X(KV)-290,yv(KV)-60,60,{col:R,rot:-.1});}
  if(win&&!top)for(let i=0;i<7;i++){const q=((t*1.1+i*.29)%1);D.line([[1080-q*620,1050+i*42],[1010-q*620,1038+i*42],[950-q*620,1052+i*42],[985-q*620,1072+i*42]],{w:7,col:W,s:60+i});}
  D.text('alpe',740,900,66,{al:'l',col:O,s:11});D.text('13.8 km',740,970,46,{al:'l',s:12});D.text('at 8.1%',740,1034,46,{al:'l',s:15});D.text('ventoux',70,1205,66,{al:'l',col:B,s:13});D.text('21.5 km at 7.5%',70,1270,42,{al:'l',s:14});}
 if(t<T1){D.text('ventoux vs alpe',540,380,108);D.text('same speed: 12 km/h',540,510,74,{col:R,p:on(t,.2,.5)});}
 else if(t<T2)C.sign(hm(km),540,430,150,{s:30});
 else if(t<T3){C.sign('1h09',540,345,118,{s:30,bg:O});D.text('alpe: done. coffee',540,530,68,{p:on(t,T2,.35)});D.text('ventoux: 7.7 km to go',540,612,60,{col:B,p:on(t,T2+.7,.4)});}
 else if(t<T5){C.sign(hm(Math.min(km,KV)),540,345,118,{s:30,bg:km>=KV-.01?B:W,col:km>=KV-.01?W:K});if(km<KV-.01)D.text(km>15.3?'no trees. just wind':'and then...',540,550,74,{col:R,s:km>15.3?3:4});else D.text('38 minutes later',540,550,76,{col:R,p:on(t,T4+.2,.35)});}
 else{const u=t-T5;D.text('which one',540,480,130,{p:on(u,-.1,.25)});D.text('hurts more?',540,650,130,{p:on(u,.1,.3)});for(const[l,x,c,n]of[['a',300,O,'alpe'],['v',780,B,'ventoux']]){D.circ(x,960,150,{fill:c,w:14,s:x});D.text(l,x,1035,150,{col:W,s:x,w:24,p:on(u,.4,.2)});D.text(n,x,1200,60,{s:x+1});}C.rider(300,1530,56,{col:O,helmet:K,ph:t*6,tired:.8,mouth:'open',s:100});C.rider(790,1530,56,{col:B,helmet:W,ph:t*6+1,tired:.8,belly:1,mouth:'open',s:200});D.line([[-20,1534],[540,1529],[1100,1536]],{w:12});}
 if(t>=T3-.2&&t<T5)C.cow(X(10.4),1550,26,{s:88,nod:Math.sin(t*4)*.1});
});
