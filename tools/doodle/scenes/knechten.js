// Winnaar met zijn knechten: wie reed er op kop, wie krijgt de "assist". Eerste keer: Pogacar op de Tourmalet, Tour 2026 etappe 6.
// Invullen met DATA (zie README, kop Winnaar en knechten). help = volgorde op kop, laatste geeft de assist
go(20.6,(t,D,C)=>{const K=D.K,W=D.WH,x=D.x,R='#d5202a',P='#ff5fa2',Q=D.kp||(D.kp=KOPPEN(D,C)),M=Q.M,F=M.F,y=1490;
 const S=Object.assign({wie:'pogacar',naam:'pogačar',shirt:{band:Q.RB},plek:'tourmalet',koers:'tour 2026, stage 6',goal:'alone, 43 km to go',help:['politt','wellens','großschartner','mcnulty','yates','del toro'],assist:'deltoro',col:W,helm:W,
  na:{kop:['two weeks later'],sub:'guess who is pulling now',tekst:['an hour and a half','on the front. for del toro'],voor:{col:'#ffd21f',helmet:W},achter:{col:W,helmet:W,skin:'#d99a6c'}}},window.DATA||{});
 const n=S.help.length,T1=2.3,DU=1.42,T2=T1+n*DU,T3=T2+1.5,T4=T3+3.5,T5=T4+2.9;D.begin(t);
 const ploeg=j=>({col:S.col,helmet:S.helm,mouth:'open',s:200+j*50});
 // strepen op het shirt van de winnaar
 const win=(a,b,s,o={})=>{C.rider(a,b,s,{col:W,helmet:S.helm,s:150,...o});if(!o.col&&!o.up){x.save();x.translate(a,b);x.rotate(o.rot||0);const st=(o.stand||0);S.shirt.band.forEach((c,i)=>D.line([[(-.42+st*.3+i*.07)*s,(-3.95-st*.3+i*.075)*s],[(.38+st*.3+i*.05)*s,(-3.62-st*.3+i*.075)*s]],{w:s*.075,col:c,s:160+i,am:.4}));x.restore();}};
 if(t<T1){// hij juicht, de knechten hangen er nog bij
  C.logo(62,196,44);C.ground(y,{land:'gras',toch:1});D.shape([[-40,y],[180,1230],[330,1080],[520,910],[640,800],[760,920],[900,1100],[1120,1330],[1120,y]],{fill:'#b6e39a',w:13,s:20});D.shape([[520,910],[640,800],[760,920],[690,940],[630,905],[570,955]],{fill:W,solid:true,w:9,s:21});
  F(S.naam+' won',540,350,150,{col:W,ol:30,sh:9,s:3,max:950});F('who did the work?',540,478,92,{col:P,ol:26,sh:7,s:4,max:950});
  C.rider(640,812,44,{col:W,helmet:S.helm,up:true,ph:t*5,mouth:'open',s:150});for(let j=0;j<12;j++){const q=(t*.8+j*.17)%1;D.circ(420+((j*97)%440),620+q*300,9,{fill:[R,W,P,'#2f7fe0'][j%4],solid:true,w:3,s:90+j});}
  S.help.forEach((h,j)=>{const X=105+j*170,z=j%2==0;C.guy(X,y+(z?-2:0),z?50:44,{col:S.col,helmet:S.helm,s:200+j*50,sit:z,mouth:z?'open':'sad',nod:.3+Math.sin(t*4+j)*.06,rh:z?[.9,-1.4]:[.75,-1.9],lh:[-.7,-1.5]});if(z){const q=(t*.8+j*.2)%1;D.shape([[X+50,y-205+q*90],[X+40,y-182+q*90],[X+52,y-172+q*90],[X+62,y-184+q*90]],{fill:'#2f7fe0',solid:true,w:5,s:80+j});}});
  const v=on(t,.7,.4);D.arrow([[880,660],[965,900],[930,1150]],{w:15,col:R,p:v,h:44,s:30});}
 else if(t<T3){// de klim: iedere knecht een beurt
  const i=Math.min(n,Math.floor((t-T1)/DU)),u=t-T1-i*DU,solo=i==n,hel=-.17,Y=X=>1400+(X-540)*-.172;
  F(S.plek,540,300,96,{col:W,ol:26,sh:7,s:5});D.text(S.koers,540,392,50,{s:6});
  C.ground(1500,{land:'lucht',toch:1,v:solo?420:300});D.shape([[-40,Y(-40)],[1120,Y(1120)],[1120,1990],[-40,1990]],{fill:'#9ccb6b',w:14,c:false,s:22,ang:-.17});for(let j=0;j<5;j++){const X=1250-((t*(solo?420:300)+j*290)%1450);C.tree(X,Y(X)-6,72,{s:40+j});}
  for(let j=0;j<4;j++){const X=1250-((t*(solo?620:440)+j*380)%1520);D.line([[X,Y(X)+70],[X+120,Y(X+120)+70]],{w:12,col:W,s:50+j});}
  if(!solo){for(let j=n;j>=i;j--){const X=800-(j-i)*118+(1-ease(u/.35))*-118*(i>0?1:0)+Math.sin(t*3+j)*5;if(X<-120)continue;const o={ph:t*11+j*1.3,rot:hel,stand:j==i?.7:.25};j==n?win(X,Y(X)-6,62,{...o,mouth:'flat'}):C.rider(X,Y(X)-6,62,{...ploeg(j),...o,mouth:j==i?'open':'flat',skin:S.help[j]=='del toro'?'#d99a6c':undefined});}
   F(S.help[i],540,600,150,{col:P,ol:30,sh:8,s:70+i,max:940,p:on(u,.02,.3)});D.text(i==0?(S.begin||'already on the aspin'):i==n-1?'one last push':['','next','next one','keeps going','his turn'][i]||'next',540,712,60,{s:80+i,p:on(u,.3,.3)});
   // teller: zoveel knechten over
   for(let j=0;j<n;j++){const X=540+(j-(n-1)/2)*92;C.bottle(X,850,58,j<i?'#c9b36a':j==i?P:W,{s:100+j});if(j<i)D.cross(X-26,784,X+26,846,{w:9,col:R});}}
  else{const X=mix(700,860,ease(u/1.3));win(X,Y(X)-6,78,{ph:t*17,rot:hel,stand:1,mouth:'open'});C.speed(960,1900,t,{n:4});F(S.naam+'!',540,610,170,{col:W,ol:32,sh:9,s:75,max:950,p:on(u,-.05,.25)});D.text(S.goal,540,735,66,{col:R,s:85,p:on(u,.15,.35)});}
  // wie zijn beurt gehad heeft, zakt naar achteren weg
  if(i>0){const j=i-1,q=u/DU,X=mix(790,-260,Math.pow(q,.9));if(q<1&&!solo||solo&&u<1){C.rider(X,Y(X)+150,62,{...ploeg(j),ph:t*3,rot:hel+Math.sin(t*12)*.05,tired:1,mouth:'open'});if(u>.15&&u<.95)D.text(['phew','bye','ouch','done','empty','go!'][j%6],Math.max(150,X+60),Y(X)+232,60,{col:R,s:60+j,rot:-.08});}}
  C.cow(930,Y(930)+230,44,{s:88,nod:Math.sin(t*4)*.1});}
 else if(t<T4){// de kaart: doelpunt en assists
  const u=t-T3;x.save();x.fillStyle='#ffb3d1';x.globalAlpha=.9;x.fillRect(0,0,1080,1920);x.restore();Q.stralen(300,900,t,'#ffd0e2');
  Q.big(Object.assign({},Q.WIE[S.wie],S.shirt),mix(-300,205,ease(u/.35)),860,360,{t,mond:'lach'});
  // cirkel met de laatste knecht
  const c=ease((u-.35)/.3);if(c>0){x.save();x.translate(865,560);x.scale(c,c);D.circ(0,0,176,{fill:'#8fd0ee',solid:true,w:16,s:110});x.save();x.beginPath();x.arc(0,0,166,0,7);x.clip();Q.big(S.assist,30,-6,118,{t:t+1,flip:true,mond:'lach'});x.restore();D.circ(0,0,176,{w:16,s:110});x.restore();}
  F('goal',800,270,92,{col:W,ol:26,sh:7,s:8,al:'c'});D.text(S.naam,800,360,58,{s:9,max:460});
  const bx=ease((u-.6)/.3),b0=1060;if(bx>0){const h=112+n*72;D.shape([[500,b0],[1050,b0-4],[1053,b0+h*bx],[497,b0+h*bx+3]],{fill:W,solid:true,c:false,w:12,s:111});if(bx>.9){F('assists',775,b0+68,64,{col:P,ol:18,s:112,k:.24});S.help.slice().reverse().forEach((h,j)=>{const p=on(u,.85+j*.17,.25),Y=b0+158+j*69;if(p>0){C.bottle(556,Y+8,38,j==0?P:W,{s:113+j,w:5});D.text(h,600,Y,52,{al:'l',s:120+j,p,max:430});}});}}}
 else if(t<T5){// de rollen omgedraaid
  const u=t-T4;F(S.na.kop[0],540,340,110,{col:W,ol:27,sh:8,s:10,max:940});D.text(S.na.sub,540,450,58,{col:R,s:11,p:on(u,.25,.5)});C.hills(1230,{off:t*40,h:1.2});C.ground(y);C.speed(y+118,1500,t,{n:5});C.poles(y,900,t,300);
  C.rider(330,y-6,96,{...S.na.achter,ph:t*10,stand:.2,mouth:'smile',s:230});C.rider(760+Math.sin(t*4)*10,y-6,104,{...S.na.voor,ph:t*12,stand:.6,mouth:'open',s:150});D.text(S.assistnaam||'del toro',330,y+74,52,{s:16});D.text(S.naam,770,y+74,52,{s:17,col:R});
  D.text(S.na.tekst[0],540,620,84,{s:12,p:on(u,.8,.4),max:900});D.text(S.na.tekst[1],540,705,58,{s:13,p:on(u,1.2,.5),max:900});}
 else{// en jij
  const u=t-T5;F('leader or helper?',540,350,118,{col:W,ol:28,sh:8,s:14,max:950});D.text('what are you?',540,460,72,{col:R,s:15,p:on(u,.2,.35)});C.ground(y);
  const tr=Math.sin(t*3)*8;C.cow(770+tr,y,100,{s:88,nod:Math.sin(t*6)*.12});D.line([[560+tr,1300],[430,1330],[330+tr*.5,1250]],{w:12,col:'#a56a3a',s:130});C.rider(260+tr*.5,y-4,82,{col:P,helmet:W,belly:1.1,ph:.6,s:500,mouth:'smile'});if(u>.8)C.bub("i'm luggage",372,860,74,300,990,{s:131});}
});
