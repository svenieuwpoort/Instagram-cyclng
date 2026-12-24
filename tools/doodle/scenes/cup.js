// The cycl!ng cup: toernooi van 16 legendes. Kijkers kiezen vier keer a of b en typen vier letters.
// DATA='{"part":1}' achtste finales deel 1, 2 = deel 2. Latere rondes: DATA='{"part":3,"titel":["quarter","finals"],"duels":[["merckx","vos"],...],"door":["merckx","vos",...],"code":"abab","grap":["r1","r2"]}'
// door = wie er al door is (rood onderstreept in het schema, de verliezer wordt doorgestreept)
go(20.4,(t,D,C)=>{const K=D.K,W=D.WH,x=D.x,R='#d5202a',P='#ff5fa2',B='#2f7fe0',LB='#8fd0ee',Q=D.kp||(D.kp=KOPPEN(D,C)),M=Q.M,F=M.F;
 const LOTING=[['merckx','hinault'],['vos','vanvleuten'],['boonen','cancellara'],['vanderpoel','vanaert'],['coppi','bartali'],['prevot','vollering'],['anquetil','poulidor'],['pogacar','vingegaard']];
 const DD=Object.assign({part:1},window.DATA||{}),deel=DD.part,S=Object.assign({1:{titel:['16 legends','1 cup'],sub:'round one, part one',duels:LOTING.slice(0,4),code:'abba',grap:['mine is abba.','i did not plan this']},2:{titel:['16 legends','1 cup'],sub:'round one, part two',duels:LOTING.slice(4),code:'baaa',grap:['mine is baaa.','sorry, sheep']}}[deel]||{},DD),n=S.duels.length;
 const T1=2.5,DU=2.95,T2=T1+n*DU,T3=T2+2.7,y=1490;D.begin(t);
 // vakjes voor de code
 const vakjes=(yy,z,vul,nu)=>{for(let j=0;j<n;j++){const w=z*1.25,a=540+(j-(n-1)/2)*z*1.5,wip=j==nu?Math.sin(t*9)*.05:0;x.save();x.translate(a,yy);x.rotate(wip);D.shape([[-w/2,-w/2],[w/2,-w/2-3],[w/2+2,w/2],[-w/2-2,w/2+2]],{fill:j<vul?(S.code[j]=='a'?R:'#1c4fb0'):j==nu?P:W,solid:true,c:false,w:z*.11,s:20+j});if(j<vul)F(S.code[j],z*.03,z*.4,z*.82,{col:W,k:.25,s:30+j});else F(j==nu?'?':j+1+'',z*.03,z*.36,z*.7,{col:j==nu?W:K,k:.22,s:40+j});x.restore();}};
 if(t<T1){// opening: beker met de koe, stralen
  Q.stralen(540,1080,t*2.2);C.logo(62,196,44);F(S.titel[0],540,372,150,{ol:30,col:W,sh:9,s:3,max:930});F(S.titel[1],540,556,150,{ol:30,col:P,sh:9,s:4});
  const pp=Math.min(1,.72+t*1.3),wb=Math.sin(t*10)*.03*(1-Math.min(1,t/2));x.save();x.translate(540,1440);x.rotate(wb);x.scale(pp*.97,pp*.97);Q.beker(0,0,220,t*2,{tekst:'cycl!ng'});x.restore();
  for(let j=0;j<16;j++){const q=(t*.55+j*.137)%1;D.circ(40+((j*211)%1010),620+q*860,12,{fill:[R,W,P,B][j%4],solid:true,w:4,s:90+j});}
  D.text(S.sub,540,1535,58,{s:8,p:on(t,.5,.5)});}
 else if(t<T2){const i=Math.floor((t-T1)/DU),u=(t-T1)-i*DU,[a,b]=S.duels[i],A=Q.WIE[a],Z=Q.WIE[b],e=ease(u/.34),klap=u<.62&&u>.3?Math.sin((u-.3)*60)*16*(1-(u-.3)/.32):0,za=Math.sin(t*2.2)*5;
  Q.half(i%2?'#ffb3d1':LB,ease(u/.25+.2));x.save();x.translate(klap,0);
  const s=322,yy=915,g=duel=>S.duels[i].includes(duel),md=g('vanderpoel')?Math.min(1,Math.max(0,(u-.9)/1.3)):0;
  Q.big(a,mix(-420,188-(A.N-.3)*150,e)+za,yy+Math.sin(t*3)*4,s,{t,modder:md,mond:g('vanderpoel')&&u>1.5?'lach':0});Q.big(b,mix(1500,892+(Z.N-.3)*150,e)-za,yy+Math.sin(t*3+1)*4,s,{t:t+1,flip:true,modder:md,mond:g('vanderpoel')&&u>1.7?'lach':0});x.restore();
  // vonken als de neuzen elkaar bijna raken
  if(u>.28&&u<.95)for(let j=0;j<8;j++){const h=(j<4?-2.25:.9)+(j%4)*.45,r=(u-.28)*330;D.line([[540+Math.cos(h)*(40+r*.55),935+Math.sin(h)*(40+r*.55)],[540+Math.cos(h)*(70+r),935+Math.sin(h)*(70+r)]],{w:13,col:j%2?W:R,s:100+j,am:1});}
  // per duel een eigen grapje tussen de neuzen
  const v=ease((u-.8)/.3);if(v>0){
   if(g('merckx')){x.save();x.translate(96,1190-30*v);x.rotate(-.1+Math.sin(t*12)*.08);for(const[e,c]of[[11,K],[0,'#dfe3e8']]){D.line([[0,150],[2,-50]],{w:18+e,col:c,s:110,am:1});for(const q of[-34,0,34])D.line([[q*.95,-62],[q,-160]],{w:11+e,col:c,s:111+q,am:1});D.line([[-34,-60],[34,-60]],{w:13+e,col:c,s:115,am:1});}x.restore();
    const q=u>1.7?Math.sin(t*20)*4:0;x.save();x.translate(985+q,1290-70*v);D.circ(0,0,92,{fill:'#e9e6dd',solid:true,w:12,s:120});for(const e of[-1,1]){D.circ(e*66,-78,26,{fill:K,solid:true,w:8,s:121+e});D.shape([[e*18,-88],[e*56,-66],[e*50,20],[e*22,52]],{fill:K,solid:true,w:0,s:123+e});D.circ(e*36,-14,11,{fill:W,solid:true,w:0,s:125+e});}D.circ(0,46,19,{fill:K,solid:true,w:0,s:127});x.restore();}
   if(g('vos')){for(let j=0;j<3;j++){const q=ease((u-.8-j*.16)/.3);if(q>0)C.jersey(74+j*86,1400-q*255+j*14,74,W,{s:130+j,v:Math.sin(t*4+j)*.05});if(q>0)Q.RB.forEach((c,k)=>D.line([[74+j*86-34,1400-q*255+j*14+54+k*10],[74+j*86+34,1400-q*255+j*14+54+k*10]],{w:9,col:c,s:140+k,am:.6}));}
    D.line([[1100,1268],[790,1272]],{w:12,s:150});C.rider(mix(1120,850,ease((u-.8)/1.8)),1266,24,{col:'#1f3f8f',helmet:'#7fd0f0',flip:true,ph:t*14,s:160});}
   if(g('boonen')){x.save();x.translate(120,1300);x.scale(v*1.1,v*1.1);for(let j=0;j<7;j++){const w=30+j*17;D.line([[-w*Math.cos(t*9+j*.5),-j*34],[0,-j*34+10],[w*Math.cos(t*9+j*.5),-j*34-4]],{w:15,col:j%2?'#8b98a8':W,s:170+j});}x.restore();for(let j=0;j<5;j++){const q=(t*1.1+j*.23)%1;D.shape([[230+q*580,1330-Math.sin(q*3.1)*330],[292+q*580,1320-Math.sin(q*3.1)*330],[300+q*580,1372-Math.sin(q*3.1)*330],[236+q*580,1380-Math.sin(q*3.1)*330]],{fill:'#a7adb5',solid:true,c:false,w:9,s:180+j});}}
   if(g('coppi')){const q=Math.sin(t*5)*52;C.bottle(540+q,1240,120,'#e9e6dd',{s:190});D.line([[430+q*.6,1215],[486+q,1190]],{w:34,col:C.SK,s:191});D.line([[650+q*.6,1215],[594+q,1190]],{w:34,col:C.SK,s:192});}
   if(g('vollering'))for(const e of[0,1]){const q=ease((u-.8-e*.2)/.3);if(q>0)C.jersey(e?962:122,1400-q*262+Math.sin(t*6+e)*8,88,'#ffd21f',{s:195+e,solid:true});}
   if(g('anquetil')){const q=Math.sin(t*7);x.save();x.translate(230+q*80,560+Math.abs(q)*22);x.rotate(.35+q*.3);x.scale(1.35,1.35);D.line([[-80,0],[80,-3]],{w:24,col:P,s:200});for(let j=0;j<9;j++)D.line([[-74+j*18,8],[-74+j*18,46]],{w:9,col:P,s:201+j,am:.6});x.restore();
    const w=ease((u-1)/1.1);C.jersey(mix(830,1230,w),1190+Math.sin(t*9)*14,74,'#ffd21f',{s:212,solid:true});for(const e of[-1,1])D.line([[mix(830,1230,w)+e*50,1200],[mix(830,1230,w)+e*(105+Math.sin(t*22)*20),1140]],{w:14,col:W,s:213+e});}
   if(g('pogacar'))for(let j=0;j<4;j++){const q=((u-.8)*.62+j*.27)%1,X=1090-q*1250,Y=1290-Math.sin(q*3.14)*300-j*20;x.save();x.translate(X,Y);x.rotate(-q*7);D.shape([[-62,0],[-20,-32],[42,-18],[64,-2],[40,20],[-20,30]],{fill:'#9fb4c4',solid:true,w:9,s:220+j});D.shape([[56,0],[98,-32],[92,34]],{fill:'#9fb4c4',solid:true,c:false,w:9,s:226+j});D.dot(-36,-6,7);x.restore();}}
  // namen op de borst
  const nm=(A,c,q)=>{const l=A.n,two=l.length>1,z=two?82:104,Y0=two?1380:1440;l.forEach((w,j)=>F(w,c,Y0+j*108,z,{col:W,ol:25,sh:7,max:432,s:q+j,p:on(u,.3+j*.08,.3)}));const Yt=(two?1488:1440)+66,p=on(u,.7,.4);if(p>0){const w=Math.min(D.wid(A.tag,42),430)/2+20;D.shape([[c-w,Yt-42],[c+w,Yt-46],[c+w+3,Yt+22],[c-w-3,Yt+25]],{fill:W,solid:true,c:false,w:8,s:q+6,p:Math.min(1,p*2)});D.text(A.tag,c,Yt+8,42,{s:q+5,max:430,p});}};
  nm(A,262,7);nm(Z,818,17);
  Q.rond('a',84,706,62,R,{s:61,p:on(u,.25,.25)});Q.rond('b',996,706,62,'#1c4fb0',{s:62,p:on(u,.3,.25)});
  vakjes(262,96,0,i);F('who goes through?',540,440,74,{col:W,ol:22,sh:6,s:71,max:900});}
 else if(t<T3){// het schema
  const u=t-T2,p=on(u,-.15,.9),door=S.door||[];F('the draw',540,300,112,{col:W,ol:26,sh:7,s:5});const nu=S.duels.flat();
  for(let d=0;d<8;d++){const re=d>3,j=d%4,Y=470+j*262,X=re?1050:30,q=re?-1:1;LOTING[d].forEach((w,k)=>{const yy=Y+k*104,nn=Q.WIE[w].n.join(' ').replace('- ',''),pp=on(p,.05+j*.1+k*.04,.3),aan=nu.includes(w),B0=re?760:30,bw=290;D.shape([[B0,yy-40],[B0+bw,yy-43],[B0+bw+2,yy+38],[B0-2,yy+40]],{fill:aan?W:'#ffe98a',solid:true,c:false,w:aan?9:6,s:230+d*2+k,p:pp});D.text(nn,B0+bw/2,yy+17,42,{s:250+d*2+k,p:pp,max:262,col:K});if(door.length&&!door.includes(w)&&door.some(v=>LOTING[d].includes(v)))D.cross(B0+14,yy-24,B0+bw-14,yy+24,{w:9,col:R,p:on(u,.6,.4)});});
   D.line([[X+q*292,Y],[X+q*338,Y],[X+q*338,Y+104],[X+q*292,Y+104]],{w:9,c:false,s:270+d,p:on(p,.35,.3)});D.line([[X+q*338,Y+52],[X+q*378,Y+52]],{w:9,s:280+d,p:on(p,.5,.2)});if(j%2==0){D.line([[X+q*378,Y+52],[X+q*378,Y+314]],{w:9,s:290+d,c:false,p:on(p,.6,.3)});D.line([[X+q*378,Y+183],[X+q*414,Y+183]],{w:9,s:295+d,c:false,p:on(p,.8,.2)});}}
  Q.beker(540,1130+Math.sin(t*5)*6,128,t*2,{tekst:'cup'});D.text('you',540,1210,60,{s:6,p:on(u,.6,.3)});D.text('decide',540,1280,60,{s:7,col:R,p:on(u,.8,.3),max:215});C.cow(560,1560,38,{s:88,nod:Math.sin(t*4)*.1});}
 else{// slot: typ je code
  const u=t-T3,vul=Math.max(0,Math.min(n,Math.floor((u-.35)/.26)+1));if(deel==1&&u>1.3){x.save();x.globalAlpha=.55;for(let j=0;j<10;j++){const h=t*1.1+j*.628;x.fillStyle=[P,LB,W,'#b6e39a'][j%4];x.beginPath();x.moveTo(540,760);x.lineTo(540+Math.cos(h)*2200,760+Math.sin(h)*2200);x.lineTo(540+Math.cos(h+.2)*2200,760+Math.sin(h+.2)*2200);x.closePath();x.fill();}x.restore();}
  F('type your '+n+' letters',540,300,96,{col:W,ol:26,sh:7,s:5,max:950});vakjes(452,150,u>.35?vul:0,-1);
  C.ground(y);if(u>1.3){D.text(S.grap[0],540,668,76,{s:8,p:on(u,1.3,.35)});D.text(S.grap[1],540,752,52,{s:9,col:R,p:on(u,1.8,.4)});}
  if(deel==2){const sh=(a,b,s,f)=>{const z=(p,q)=>[a+p*s*f,b+q*s];for(const p of[-.8,-.45,.4,.75])D.line([z(p,-.8),z(p,0)],{w:s*.17,s:300+p*9});[[-.9,-1.2],[-.5,-1.6],[0,-1.7],[.5,-1.6],[.85,-1.2],[.4,-.9],[-.1,-.85],[-.6,-.9],[0,-1.25]].forEach((c,i)=>D.circ(...z(...c),s*.42,{fill:W,solid:true,w:i==8?0:s*.1,s:310+i}));D.circ(...z(1.2,-1.5),s*.36,{fill:K,solid:true,w:s*.08,s:320,ry:s*.46});D.dot(...z(1.24,-1.6),s*.08,W);D.dot(...z(1.4,-1.58),s*.08,W);};
   const j=Math.abs(Math.sin(t*6));sh(300,y-j*20,100,1);C.cow(800,y,88,{s:88,flip:true,nod:.12});C.bub('baaa',330,1050,84,430,1250);if(u>2)C.bub('traitor',770,1010,62,700,1150,{s:330});}
  else{const j=t*9;C.guy(270,y-Math.abs(Math.sin(j/2))*26,118,{col:P,helmet:W,belly:1.1,s:500,mouth:'open',shades:true,rh:[.95,-5.0+Math.sin(j)*.35],lh:[-1.0,-2.3-Math.sin(j)*.4],rot:Math.sin(j/2)*.06});C.cow(770,y-Math.abs(Math.cos(j/2))*22,92,{s:88,flip:true,nod:Math.sin(j)*.18});
   if(u>1.3){D.line([[560,790],[563,868]],{w:9,s:340});D.circ(563,945,76,{fill:'#c9ced6',solid:true,w:11,s:341});for(let k=0;k<5;k++){D.line([[495,905+k*20],[631,903+k*20]],{w:4,s:342+k,am:1});const a=t*2+k*.63;D.line([[563+Math.cos(a)*74,945-60],[563+Math.cos(a)*30,945+66]],{w:4,s:350+k,am:1});}}}
  if(u<1.3)C.cup(560,y,60,{s:300});D.text('tie? the cow decides',540,y+74,50,{s:10,p:on(u,2.2,.5)});}
});
