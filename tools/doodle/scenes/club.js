// De club: wie een record deelt mag naar binnen. Kloppen, oude leden aan de muur, lang wachten, stempelkaart, nieuw lid, lege lijst voor de volgende.
// DATA='{"titel":["...","..."],"eis":"...","leden":[["merckx","1974"]],"wacht":[1996,2025,"31 years"],"nieuw":"pogacar","stempels":["2020"],...}'
go(20.4,(t,D,C)=>{const K=D.K,W=D.WH,x=D.x,R='#d5202a',P='#ff5fa2',G='#ffd21f',H='#a56a3a',Q=D.kp||(D.kp=KOPPEN(D,C)),M=Q.M,F=M.F,y=1490;
 const S=Object.assign({titel:['hardest club','in cycling'],eis:'to get in: win 5 tours',leden:[['anquetil','1964'],['merckx','1974'],['hinault','1985'],['indurain','1995']],wacht:[1996,2025,'31 years'],nieuw:'pogacar',kaart:'tour card',stempels:['2020','2021','2024','2025','2026'],kaartgrap:"22 and 23? ask jonas",lid:['member no. 5','and the youngest. 27'],leeg:'6?',vraag:'will he get 6?',antwoord:'yes or no',mijn:"i've got 5 too",koe:'those are coffees'},window.DATA||{});
 const n=S.leden.length,DU=1.25,T1=2.5,T2=T1+n*DU,T3=T2+2.4,T4=T3+4.2,T5=T4+3.0,KL=['#8fd0ee','#ffb3d1','#b6e39a','#ffb27a','#cdb4f0'];D.begin(t);
 const lid=q=>Object.assign({},Q.WIE[q],{col:G,band:[W],onder:0,mouw:0,kruis:0});
 // de deur met luikje. open = luik 0..1
 const deur=(X,o={})=>{const w=o.w||190,h=o.h||790;D.shape([[X-w-30,y],[X-w-28,y-h-30],[X+w+28,y-h-34],[X+w+30,y]],{fill:'#7a4a25',solid:true,c:false,w:12,s:20});D.shape([[X-w,y],[X-w+2,y-h],[X+w,y-h-3],[X+w,y]],{fill:o.col||'#2f6b55',solid:true,c:false,w:11,s:21});
  for(const e of[-1,1])D.shape([[X+e*w*.5-w*.34,y-60],[X+e*w*.5-w*.34,y-h*.42],[X+e*w*.5+w*.34,y-h*.42],[X+e*w*.5+w*.34,y-60]],{w:7,c:false,s:22+e});D.circ(X+w*.78,y-h*.5,17,{fill:G,solid:true,w:7,s:25});
  const a=y-h*.9,b=y-h*.56,L=o.luik||0;x.save();x.beginPath();x.rect(X-w*.72,a,w*1.44,b-a);x.clip();x.fillStyle='#2a1c14';x.fillRect(X-w,a,w*2,b-a);if(L>.05)M.kop(o.kop||92,X,b+110-L*195+(o.dy||0),Math.sin(t*3)*.06);if(L<1){x.fillStyle='#24543f';x.fillRect(X-w+L*w*1.6,a,w*2,b-a);D.line([[X-w*.72+L*w*1.6,a],[X-w*.72+L*w*1.6,b]],{w:8,s:27});}x.restore();D.shape([[X-w*.72,a],[X+w*.72,a-2],[X+w*.72,b],[X-w*.72,b+2]],{w:11,c:false,s:26});};
 // lijst aan de muur
 const lijst=(X,Y,w,h,kl,f,o={})=>{x.save();x.translate(X,Y);x.rotate(o.rot||0);const dr=o.dr||.17;D.line([[-w*.3,-h/2],[0,-h/2-w*dr],[w*.3,-h/2]],{w:7,c:false,s:(o.s||30)+1});D.circ(0,-h/2-w*dr,9,{fill:K,solid:true,w:3,s:(o.s||30)+2});D.shape([[-w/2,-h/2],[w/2,-h/2-3],[w/2+2,h/2],[-w/2-2,h/2+2]],{fill:o.hout||H,solid:true,c:false,w:o.lw||12,s:o.s||30});const m=w*.075;x.save();x.beginPath();x.rect(-w/2+m,-h/2+m,w-m*2,h-m*2);x.clip();x.fillStyle=kl;x.fillRect(-w,-h,w*2,h*2);f();x.restore();D.shape([[-w/2+m,-h/2+m],[w/2-m,-h/2+m],[w/2-m,h/2-m],[-w/2+m,h/2-m]],{w:(o.lw||12)*.75,c:false,s:(o.s||30)+3});x.restore();};
 const bordje=X=>{D.shape([[X-128,900],[X+128,896],[X+130,1010],[X-130,1013]],{fill:C.bc(W),solid:true,c:false,w:9,s:60});D.text(C.br('members only'),X,970,46,{s:61,max:226});};
 if(t<T1){// kloppen, luikje open, de koe kijkt
  const op=ease((t-1.0)/.25);C.logo(62,196,44);F(S.titel[0],540,325,136,{col:W,ol:30,sh:9,s:3,max:960});F(S.titel[1],540,482,122,{col:P,ol:28,sh:8,s:4,max:960});D.text(S.eis,540,592,64,{s:5,col:R,p:on(t,.3,.6)});C.ground(y,{land:'kamer'});deur(660,{luik:op});bordje(935);
  const kl=t<1.0?Math.sin(t*26)*.16:0;C.guy(250,y,92,{col:P,helmet:W,belly:1.1,s:200,rh:[1.65+kl,-3.35+kl],lh:[-.6,-1.9],mouth:op>.5?'open':'smile'});if(t<1.0)for(let j=0;j<3;j++)D.line([[452+j*16,1130-j*46],[486+j*22,1100-j*58]],{w:10,s:40+j});if(t>1.35)D.text('nope',290,935,78,{s:41,col:R,p:on(t,1.4,.25),rot:-.12});}
 else if(t<T2){// de oude leden, een voor een aan de muur
  const i=Math.min(n-1,Math.floor((t-T1)/DU)),u=t-T1-i*DU,[q,jr]=S.leden[i],v=ease(u/.22),zw=Math.sin(u*11)*.09*Math.exp(-u*3.2);
  F(Q.WIE[q].n.join(' '),540,340,146,{col:W,ol:32,sh:9,s:5+i,max:940});D.text('in since '+jr,540,462,78,{s:9+i,col:R,p:on(u,.12,.35)});
  lijst(540,mix(300,955,v),690,730,KL[i],()=>{Q.big(lid(q),-40,-15,205,{t,s:300+i*60,mond:u>.55?'lach':'boos'});},{rot:zw,s:30+i*5,dr:.1});
  for(let j=0;j<=n;j++){const X=540+(j-n/2)*150,ok=j<i||(j==i&&u>.18);D.shape([[X-56,1392],[X+56,1390],[X+57,1502],[X-57,1504]],{fill:ok?KL[j]:W,solid:true,c:false,w:9,s:70+j});if(ok)D.text(S.leden[j][1].slice(2),X,1474,62,{s:75+j});else if(j==n)D.text('?',X,1476,66,{s:80,col:P});}}
 else if(t<T3){// wachten
  const u=t-T2,k=on(u,.15,1.7),jr=Math.round(mix(S.wacht[0],S.wacht[1],k));F('then nobody',540,340,140,{col:W,ol:30,sh:9,s:6,max:950});D.text('for '+S.wacht[2],540,455,76,{s:7,col:R,p:on(u,.3,.4)});F(String(jr),540,735,185,{col:P,ol:34,sh:10,s:8});C.ground(y,{land:'kamer'});deur(330,{h:640});
  // spinnenweb groeit mee
  for(let j=0;j<5;j++)D.line([[142,850],[142+Math.cos(j*.36)*210,850+Math.sin(j*.36)*210]],{w:5,s:90+j,p:on(u,.4+j*.12,.3)});for(let j=1;j<4;j++)D.line([0,1,2,3,4].map(a=>[142+Math.cos(a*.36)*55*j,850+Math.sin(a*.36)*55*j]),{w:4,s:96+j,p:on(u,.8+j*.2,.3)});
  C.cow(765,y,90,{s:88,nod:.34+Math.sin(t*2.4)*.05});C.zzz(935,1120,t);}
 else if(t<T4){// de stempelkaart
  const u=t-T3,e=ease(u/.3+.1),L=S.stempels.length,st=j=>.75+j*.42;F(Q.WIE[S.nieuw].n[0],540,345,146,{col:W,ol:32,sh:9,s:10,max:950});D.text('shows his '+S.kaart,540,472,72,{s:11,p:on(u,.15,.4)});
  let sch=0;for(let j=0;j<L;j++){const d=u-st(j);if(d>=0&&d<.16)sch=Math.sin(d*70)*9;}
  Q.big(S.nieuw,mix(-330,235,e),985+Math.sin(t*3)*3,235,{t,s:500,mond:u>st(L-1)?'lach':'boos'});
  x.save();x.translate(mix(1500,775,e),960+sch);x.rotate(.05);D.shape([[-258,-345],[255,-350],[260,345],[-262,350]],{fill:W,solid:true,c:false,w:12,s:100});D.shape([[-258,-345],[255,-350],[256,-232],[-259,-228]],{fill:G,solid:true,c:false,w:10,s:101});D.text(S.kaart,0,-262,70,{s:102,max:450});
  S.stempels.forEach((a,j)=>{const X=[-150,20,180,-80,95][j%5]-10,Y=j<3?-110:70,d=u-st(j);D.circ(X,Y,70,{w:6,s:110+j,col:'#b9b2a4'});if(d>0){const z=1+Math.max(0,.09-d)*7;x.save();x.translate(X,Y);x.rotate((D.h1(j+3)-.5)*.6);x.scale(z,z);D.circ(0,0,66,{fill:P,solid:true,w:9,s:120+j});D.text(a,0,19,46,{s:125+j,col:W});x.restore();}});
  D.text(S.kaartgrap,0,236,46,{s:130,col:R,max:450,p:on(u,st(L-1)+.35,.6)});x.restore();
  // de stempel zelf
  for(let j=0;j<L;j++){const d=u-st(j);if(d>-.2&&d<.14){const X=775+[-150,20,180,-80,95][j%5]-10,Y=960+(j<3?-110:70),h=d<0?-d*900:d*700;D.shape([[X-70,Y-30-h],[X-62,Y-78-h],[X+62,Y-80-h],[X+70,Y-30-h]],{fill:R,solid:true,c:false,w:9,s:140});D.shape([[X-20,Y-78-h],[X-26,Y-180-h],[X+26,Y-182-h],[X+20,Y-78-h]],{fill:H,solid:true,w:9,s:141});}}}
 else if(t<T5){// vijf aan de muur en een lege lijst
  const u=t-T4,w=300,h=345,PL=[[195,810],[540,790],[885,812],[195,1235],[540,1250],[885,1235]];F(S.lid[0],540,340,140,{col:W,ol:30,sh:9,s:12,max:950});D.text(S.lid[1],540,455,72,{s:13,col:R,max:940,p:on(u,.55,.5)});
  S.leden.concat([[S.nieuw]]).forEach(([q],j)=>{const nw=j==n,v=nw?ease((u-.15)/.2):1;if(v<=0)return;const[X,Y]=PL[j];lijst(X,Y-(1-v)*600,w,h,KL[j],()=>Q.big(nw?Object.assign(lid(q),{}):lid(q),-18,-12,90,{t:t+j,s:600+j*60,mond:'lach'}),{rot:nw?Math.sin(u*10)*.12*Math.exp(-u*2)+.03:[-.02,.015,.02,-.015][j],s:200+j*6,lw:9,hout:nw?G:H});});
  const l=ease((u-1.35)/.3);if(l>0){const pl=1+Math.sin(t*9)*.025*l;x.save();x.translate(PL[5][0],PL[5][1]);x.scale(l*pl,l*pl);lijst(0,0,w,h,'#fff6cf',()=>{F(S.leeg,0,55,150,{col:P,ol:24,sh:7,s:14});},{s:260,lw:9,rot:.02});x.restore();}
  if(u<.22&&u>.05){x.fillStyle='rgba(255,255,255,'+(.8*(1-(u-.05)/.17))+')';x.fillRect(0,0,1080,1920);}}
 else{// me met zijn eigen kaart
  const u=t-T5,op=ease((u+.1)/.2);F(S.vraag,540,330,140,{col:W,ol:30,sh:9,s:15,max:950});D.text(S.antwoord,540,455,84,{s:16,col:R,p:on(u,.2,.35)});C.ground(y,{land:'kamer'});deur(720,{luik:op,h:700,kop:88});
  C.guy(270,y,92,{col:P,helmet:W,belly:1.1,s:200,rh:[1.5,-3.2+Math.sin(t*6)*.08],lh:[-.6,-1.9],mouth:u>1.7?'sad':'smile'});
  const hy=1190+Math.sin(t*6)*7;D.shape([[372,hy-78],[498,hy-86],[506,hy+4],[380,hy+12]],{fill:W,solid:true,c:false,w:8,s:300});for(let j=0;j<5;j++)C.cup(396+(j%3)*38+(j>2?16:0),hy-44+(j>2?40:0),24,{s:310+j,lw:4,col:'#a56a3a'});
  if(u<1.55)C.bub(S.mijn,335,720,56,300,890,{s:320,max:520});else C.bub(S.koe,600,680,72,690,820,{s:321,max:760});}
});
