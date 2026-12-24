// Om de gele trui getrokken: elk jaar dezelfde vrouw aan de rechterkant, steeds een ander aan de linkerkant. Wie wint, trekt hem aan.
// DATA='{"vast":"vollering","rondes":[["2022","vanvleuten","3:48",0]],...}'  laatste waarde: 1 = de vaste renner wint
go(20.0,(t,D,C)=>{const K=D.K,W=D.WH,x=D.x,R='#d5202a',P='#ff5fa2',G='#ffd21f',Q=D.kp||(D.kp=KOPPEN(D,C)),M=Q.M,F=M.F,y=1490;
 const S=Object.assign({titel:['who gets','the jersey?'],sub:'tour de france femmes, 5 years',vast:'vollering',rondes:[['2022','vanvleuten','3:48',0],['2023','kopecky','3:03',1],['2024','niewiadoma','0:04',0],['2025','prevot','3:42',0],['2026','niewiadoma','1:18',1]],slot:['demi never','lets go'],slotsub:'first to win it twice',vraag:'who gets it in 2027?',antwoord:'one name',ik:'let go',koe:'not your size anyway'},window.DATA||{});
 const n=S.rondes.length,DU=2.2,T1=2.3,T2=T1+n*DU,T3=T2+3.0,KL=['#8fd0ee','#ffb3d1','#cdb4f0','#b6e39a','#ffb27a'],SH={vanvleuten:{col:'#1f3f8f',band:['#7fd0f0']},kopecky:{},niewiadoma:{col:'#7d5bd0',band:[W]},prevot:{col:'#2f5fd0',band:[W,R]},vollering:{col:W,band:['#2f5fd0','#2f5fd0']}};D.begin(t);
 // shirt dat aan twee mouwen wordt uitgerekt: L en Rr zijn de x van de mouwuiteinden
 const trek=(cx,cy,s,L,Rr,o={})=>{const z=(a,b)=>[cx+a*s,cy+b*s],w=o.w||10,h=o.scheur||0;D.shape([z(-.3,0),z(-.55,.06),[L,cy+(o.dl||0)],[L+8,cy+(o.dl||0)+s*.42],z(-.5,.62),z(-.52,1.5),z(.52,1.5),z(.5,.62),[Rr-8,cy+(o.dr||0)+s*.42],[Rr,cy+(o.dr||0)],z(.55,.06),z(.3,0),z(0,.15)],{fill:G,solid:true,c:false,w,s:400,am:4});for(const e of[-1,1])for(let j=0;j<2;j++){const X=e<0?L:Rr;D.line([z(e*.6,.2+j*.16),[X-e*26,cy+s*(.14+j*.14)]],{w:5,s:404+j+e});}};
 const vuist=(X,Y,r)=>D.circ(X,Y,r,{fill:C.SK,solid:true,w:9,s:Math.round(X)%7+410});
 const scores=(k,Y=1455,z=58)=>S.rondes.forEach((r,j)=>{const X=302+j*160,ok=j<k;if(!j)D.text('demi',122,Y+16,54,{s:69});D.shape([[X-68,Y-z],[X+68,Y-z-3],[X+69,Y+z*.75],[X-69,Y+z*.75+3]],{fill:ok?(r[3]?G:W):W,solid:true,c:false,w:9,s:70+j});D.text(ok?(r[3]?'1st':'2nd'):r[0].slice(2),X,Y+18,ok?58:48,{s:75+j,col:ok?(r[3]?R:K):'#b9b2a4'});});
 if(t<T1){// trui midden in beeld, van alle kanten handen
  const w=Math.sin(t*8)*26;C.logo(62,196,44);F(S.titel[0],540,342,126,{col:W,ol:30,sh:9,s:3,max:960});F(S.titel[1],540,487,126,{col:P,ol:30,sh:9,s:4,max:960});D.text(S.sub,540,592,60,{s:5,col:R,p:on(t,.3,.7),max:960});
  const H=[[-30,900,'#1f3f8f',0],[-30,1220,'#7d5bd0',.35],[-30,1500,K,.7],[1110,860,'#2f5fd0',.18],[1110,1190,W,.5],[1110,1500,P,.85]];
  trek(540+w,860,330,190+w*.4,890+w*.4,{dl:Math.sin(t*9)*16,dr:Math.sin(t*9+2)*16,w:14});
  H.forEach(([X,Y,c,d],j)=>{const e=X<0?1:-1,q=ease((t-d)/.3+.15),hx=mix(X,[215,300,390,865,785,700][j]+w*.6,q),hy=mix(Y,[930,1150,1330,930,1130,1330][j],q);D.limb([[X,Y+40],[(X+hx)/2,Y+70],[hx,hy]],92,c,{lw:11,s:420+j});D.limb([[mix(X,hx,.72),mix(Y+70,hy,.68)],[hx,hy]],60,C.SK,{lw:11,s:430+j});vuist(hx,hy,44);});
  M.kop(120,540,2180-ease((t-1.05)/.3)*690,Math.sin(t*4)*.08);}
 else if(t<T2){const i=Math.min(n-1,Math.floor((t-T1)/DU)),u=t-T1-i*DU,[jr,q,ver,win]=S.rondes[i],TK=1.2,tr=u<TK,e=ease(u/.22+.35);Q.half(KL[i],1);
  F(jr,540,360,200,{col:P,ol:36,sh:10,s:5+i});
  const pull=tr?Math.sin(u*13+i)*.6+(win?1:-1)*ease((u-.75)/.45)*.9:0,hop=k=>!tr&&k?-Math.abs(Math.sin(Math.min(1,(u-TK)/.45)*3.14))*48:0,s=205,yy=800,ge={col:G,band:[W],onder:0,mouw:0};
  const lw=!win,los=(a,k)=>Object.assign({},Q.WIE[a],SH[a]||{},{helm:0},!tr&&k?ge:{});
  Q.big(los(q,lw),mix(-260,200,e)+pull*26,yy+hop(lw),s,{t,s:300+i*70,mond:tr?'boos':lw?'lach':'open',rot:tr?-.05-pull*.04:0});Q.big(los(S.vast,!lw),mix(1340,880,e)+pull*26,yy+hop(!lw),s,{t:t+1,s:900,flip:true,mond:tr?'boos':lw?'open':'lach',rot:tr?.05-pull*.04:0});
  if(tr){const cx=540+pull*70,cy=1120+Math.sin(u*21)*5,L=350+pull*26,Rr=730+pull*26;for(const[X,Y,hx,c]of[[230,1330,L,SH[q].col||Q.WIE[q].col],[850,1330,Rr,SH.vollering.col]]){D.limb([[X+pull*26,Y],[(X+hx)/2+pull*20,Y-25],[hx,cy+34]],62,c,{lw:10,s:440+X});}trek(cx,cy,150,L,Rr,{w:11});vuist(L,cy+34,34);vuist(Rr,cy+34,34);}
  else{const a=u-TK,X=lw?200:880;for(let j=0;j<10;j++){const h=j/10*6.283,r=190+a*260;if(a<.4)D.circ(X+Math.cos(h)*r,1250+Math.sin(h)*r*.5,30*(1-a/.4)+4,{fill:W,solid:true,w:6,s:450+j});}}
  for(const[a,X,k]of[[q,262,lw],[S.vast,818,!lw]])F(Q.WIE[a].n.join(' '),X,500,82,{col:W,ol:23,sh:6,max:440,s:70+X});
  // het verschil
  if(!tr){const kl=ver=='0:04',z=kl?1+Math.sin(u*20)*.03:1,p=on(u,TK+.05,.25);x.save();x.translate(540,1130);x.scale(z,z);D.circ(0,0,118,{fill:W,solid:true,w:13,s:460,p:Math.max(.5,p)});D.line([[0,-122],[0,-156]],{w:22,s:461});D.text(ver,0,24,kl?88:74,{s:462,col:R,max:190});x.restore();if(kl&&u>TK+.2)C.sign('4 seconds',540,1385,62,{s:463,col:R});}
  scores(tr?i:i+1,1500,54);}
 else if(t<T3){// wie stond er elke keer
  const u=t-T2;Q.stralen(540,1050,t);F(S.slot[0],540,330,132,{col:W,ol:30,sh:9,s:6,max:950});F(S.slot[1],540,492,132,{col:P,ol:30,sh:9,s:7,max:950,p:on(u,.25,.4)});D.text(S.slotsub,540,602,66,{s:8,col:R,p:on(u,1.0,.5)});
  Q.big(Object.assign({},Q.WIE[S.vast],{helm:0,col:G,band:[W]}),500,960+Math.sin(t*4)*6,215,{t,s:900,mond:'lach'});scores(Math.min(n,Math.floor((u-.1)/.2)+1),1500,54);}
 else{// ik en de koe
  const u=t-T3,TR=1.5,tr=u<TR,p=Math.sin(u*12)*.7;F(S.vraag,540,330,124,{col:W,ol:28,sh:8,s:15,max:960});D.text(S.antwoord,540,450,84,{s:16,col:R,p:on(u,.2,.35)});C.ground(y);
  C.cow(840+(tr?p*14:0),y,100,{s:88,flip:true,nod:tr?p*.12:Math.sin(t*9)*.09});C.guy(tr?215+p*14:190,tr?y:y,92,{col:P,helmet:W,belly:1.1,s:200,rot:tr?-.1+p*.03:0,sit:false,mouth:tr?'open':'sad',rh:tr?[1.75,-3.0]:[1.4,-2.6],lh:[-.6,-1.9]});
  if(tr){trek(468+p*24,1205,115,350+p*14,622+p*14,{w:9});C.bub(S.ik,280,800,78,260,980,{s:320});}
  else{D.shape([[318,1235],[402,1205],[420,1262],[352,1300]],{fill:G,solid:true,c:false,w:9,s:470});const w=Math.sin(t*9)*8;D.shape([[600,1262],[668,1236],[690,1300],[672,1420+w],[640,1370],[606,1432-w],[590,1340]],{fill:G,solid:true,c:false,w:9,s:471});F('riiip',470,1070,110,{col:R,ol:24,sh:7,s:17,p:on(u,TR,.2)});if(u>TR+.45)C.bub(S.koe,560,760,62,740,1020,{s:321,max:820});}}
});
