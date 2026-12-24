// Klassenfoto 2027: renners op de eerste schooldag in het shirt van hun nieuwe ploeg. Alleen bevestigde transfers, kleuren zonder logo's.
go(18.6,(t,D,C)=>{const K=D.K,W=D.WH,x=D.x,R='#d5202a',P='#ff5fa2',Q=D.kp||(D.kp=KOPPEN(D,C)),M=Q.M,F=M.F,BORD='#2f6b55',y=1490;
 const LT={col:R,onder:'#1f3f8f',mouw:'#ffd21f',band:[]},NSN={col:'#ff7a1a',onder:'#2f5fd0',band:[]},MOV={col:'#9fdcf2',onder:'#1c2f6b',band:[]},EUS={col:'#ff7a1a',onder:K,band:[]},UNO={col:'#ffd21f',mouw:R,band:[R]},TUD={col:K,band:[R]},WIT={col:W,band:[],onder:0,mouw:0};
 const PR=[['ganna','ineos',LT,'lidl-trek','niewiadoma','canyon',LT,'lidl-trek','the twins','#ffb3d1'],['roglic','red bull',NSN,'nsn','carapaz','ef',NSN,'nsn','sharing a desk','#8fd0ee'],['blasi','uae',MOV,'movistar','landa','soudal',EUS,'euskaltel','landa is back home','#b6e39a'],['ludwig','canyon',UNO,'uno-x','delie','lotto',TUD,'tudor',"they call him the bull",'#ffb3d1']];
 const T1=2.2,DU=2.3,T2=T1+4*DU,T3=T2+3.8;D.begin(t);
 const bord=(a,b,c,d)=>{D.shape([[a-18,b-18],[c+18,b-22],[c+20,d+18],[a-20,d+22]],{fill:'#a56a3a',solid:true,c:false,w:11,s:20});D.shape([[a,b],[c,b-3],[c+2,d],[a-2,d+3]],{fill:BORD,solid:true,c:false,w:8,s:21});};
 if(t<T1){// het bord en de juf
  C.logo(62,196,44);bord(90,300,990,800);D.text('class of',540,440,104,{col:W,s:3});F('2027',540,690,210,{col:'#ffd21f',s:4,p:on(t,-.45,.5),k:.2});D.text('new teams. first day',540,770,50,{col:W,s:5,p:on(t,.5,.5)});C.ground(y);
  C.cow(320,y,118,{s:88,nod:Math.sin(t*6)*.1});D.line([[560,1236],[790+Math.sin(t*7)*34,850]],{w:15,col:'#a56a3a',s:6});
  // rugzakken komen binnen
  for(let j=0;j<3;j++){const X=1180-((t*330+j*190)%760)*.62-j*20,J=Math.abs(Math.sin(t*9+j))*16;C.guy(Math.max(690+j*140,X),y-J,54,{col:[LT.col,'#ff7a1a','#9fdcf2'][j],helmet:[W,K,W][j],s:300+j*30,step:t*9+j,flip:true,mouth:j==1?'sad':'smile'});}}
 else if(t<T2){const i=Math.floor((t-T1)/DU),u=t-T1-i*DU,[a,fa,sa,ta,b,fb,sb,tb,kop,kl]=PR[i],v=on(u,.62,.22),nw=u>.72,e=ease(u/.3+.25);
  Q.half(kl,ease(u/.25+.3));const s=262,yy=850,st=(q,S)=>Object.assign({},Q.WIE[q],nw?S:WIT),hop=nw?-Math.abs(Math.sin(Math.min(1,(u-.72)/.5)*3.14))*46:0;
  Q.big(st(a,sa),mix(-380,225,e),yy+hop+Math.sin(t*3)*3,s,{t,s:300+i*70,mond:nw?'lach':'boos'});Q.big(st(b,sb),mix(1460,855,e),yy+hop+Math.sin(t*3+1)*3,s,{t:t+1,s:330+i*70,flip:true,mond:nw?'lach':'boos'});
  if(!nw)for(const X of[225,855])F('?',X+(X<540?-30:30),1500,190,{col:P,s:30});
  // het nieuwe shirt valt uit de lucht
  if(u>.3&&!nw)for(const[X,S]of[[190,sa],[890,sb]])C.jersey(X,mix(-100,1230,Math.pow(on(u,.3,.42),1.6)),190,S.col,{s:31,solid:true});
  if(nw&&u<1.15)for(const X of[225,855])for(let j=0;j<9;j++){const h=j/9*6.283,r=150+(u-.72)*420;D.circ(X+Math.cos(h)*r,1390+Math.sin(h)*r*.6,34*(1.15-u)/.43,{fill:W,solid:true,w:7,s:40+j});}
  if(i==3&&nw){const h=ease((u-1)/.3);M.kop(130,540,1560-h*190,Math.sin(t*5)*.06);for(let j=0;j<3;j++){const q=((u*.9+j*.33)%1);if(u>1.2){x.save();x.translate(540+Math.sin(q*6+j)*36,1240-q*330);x.scale(1-q*.4,1-q*.4);D.shape([[0,34],[-38,-4],[-30,-34],[-6,-28],[0,-12],[8,-28],[32,-34],[38,-4]],{fill:R,solid:true,w:8,s:50+j});x.restore();}}}
  if(i==1&&nw)for(const X of[540]){D.line([[330,1545],[750,1540]],{w:24,col:'#a56a3a',s:60});}
  F(kop,540,330,kop.length>18?82:104,{col:W,ol:25,sh:7,s:5+i,max:960,p:on(u,.85,.4)});
  [[a,262,fa,ta],[b,818,fb,tb]].forEach(([q,X,f,g],k)=>{F(Q.WIE[q].n[0],X,470,84,{col:W,ol:23,sh:6,max:430,s:70+k,p:on(u,.05,.3)});
   const T=1560,w=218;D.shape([[X-w,T-62],[X+w,T-66],[X+w+3,T+24],[X-w-3,T+27]],{fill:W,solid:true,c:false,w:9,s:80+k});D.text(f,X-w+18,T+4,40,{al:'l',s:82+k,max:165});if(nw){D.cross(X-w+14,T-14,X-w+22+Math.min(165,D.wid(f,40)),T-8,{w:7,col:R,p:on(u,.72,.2)});D.text(g,X+w-16,T+4,46,{al:'r',s:84+k,col:R,max:220,p:on(u,.8,.3)});}});}
 else if(t<T3){// de foto
  const u=t-T2,fl=u>1.25&&u<1.5,na=u>=1.35,k=na?ease((u-1.35)/.4):0;x.save();if(na){x.translate(540,960);x.rotate(-.035*k);x.scale(1-.07*k,1-.07*k);x.translate(-540,-960);}
  const w=na?1:0;if(na){x.fillStyle='#fffdf6';x.fillRect(-10,430,1100,1130);}x.fillStyle='#cfe6f5';x.save();x.beginPath();x.rect(20,460,1040,1030);x.clip();x.fillRect(0,440,1080,1100);D.line([[0,1120],[1080,1116]],{w:9,s:90});x.fillStyle='#e8cf9e';x.fillRect(0,1122,1080,420);
  const rij=[['roglic',NSN],['ganna',LT],['delie',TUD],['landa',EUS],['carapaz',NSN],['niewiadoma',LT],['blasi',MOV],['ludwig',UNO]],Z=u<1.25?1:0;
  rij.forEach(([q,S],j)=>{const ro=j>3?1:0,c=j%4,X=[168,408,680,920][c],Y=ro?985:640,f=c>1,bl=q=='ganna'&&na;Q.big(Object.assign({},Q.WIE[q],S),X,Y+(Z?Math.sin(t*7+j*2)*9:0),96,{t:Z?t+j:1.5,s:700+j*70,flip:f,mond:'lach',knip:na?q=='landa':undefined});});
  // de koe duikt op het laatste moment in beeld
  const ko=ease((u-.95)/.3);if(ko>0)M.kop(135,540,1640-ko*270,Math.sin(t*3)*.04*Z);x.restore();D.shape([[20,460],[1060,457],[1063,1490],[17,1493]],{w:13,c:false,s:91});x.restore();
  if(fl){x.fillStyle='rgba(255,255,255,'+(1-(u-1.25)/.25)+')';x.fillRect(0,0,1080,1920);}
  if(u<1.25){F('ok, stand still',540,350,106,{col:W,ol:26,sh:7,s:6,max:930});}else{F('every single year',540,350,104,{col:P,ol:26,sh:7,s:7,max:930,p:on(u,1.45,.35)});}}
 else{// ik wacht nog op een telefoontje
  const u=t-T3,bel=u>.9&&u<1.7,sh=bel?Math.sin(t*50)*7:0;F('who wins first?',540,330,118,{col:W,ol:28,sh:8,s:8,max:950});D.text('one name. go',540,440,66,{col:R,s:9,p:on(u,.3,.35)});C.ground(y);
  C.chair(250,y,96);C.guy(250,y,96,{col:P,helmet:W,belly:1.1,s:500,sit:true,mouth:u>2?'sad':bel?'open':'flat',rh:u>1.6?[1.0,-3.9]:[1.05,-2.0]});C.cow(870,y,70,{s:88,flip:true,nod:Math.sin(t*4)*.1});
  // tafel met telefoon
  D.line([[440,1290],[690,1286]],{w:20,col:'#a56a3a',s:92});for(const a of[470,660])D.line([[a,1290],[a+3,y]],{w:15,col:'#a56a3a',s:93+a});D.shape([[510+sh,1282],[524+sh,1216],[610+sh,1214],[626+sh,1282]],{fill:R,solid:true,c:false,w:10,s:94});D.circ(567+sh,1250,20,{fill:W,solid:true,w:7,s:95});if(u<1.6)D.line([[496+sh,1206],[520+sh,1186],[614+sh,1184],[640+sh,1204]],{w:24,col:R,s:96});else D.line([[352,1068],[366,1100],[366,1150],[350,1176]],{w:24,col:R,s:97});
  if(bel)for(const e of[-1,1])for(let j=0;j<3;j++)D.line([[567+e*(90+j*8),1190-j*40],[567+e*(130+j*10),1170-j*52]],{w:10,s:98+j+e*4,col:K});
  if(u<.9)C.bub('any team?',420,790,70,300,930,{s:99});if(u>1.0&&u<1.75)C.bub('yes???',430,790,84,310,930,{s:100});if(u>1.85)C.bub('your pizza is here',560,760,66,420,1050,{s:101,max:820});}
});
