// swipepost ranglijst (idee Sven 27-12-2026: "tussendoor swipe posts maken met ranken van ... type etappes"). Beeld n op t = n, alles tussen y 285 en 1635.
// Geen feiten over profs: vijf soorten etappes en wat de kijker thuis doet. Antwoord = 5 letters.
// Videoversie voor Facebook: DATA='{"video":1}' sh make.sh etappes <uit.mp4>.
const EV=window.DATA&&window.DATA.video,ET=[0,2.4,4.6,6.8,9.0,11.2,13.4];
go(EV?17:20,(t,D,C)=>{const ei=ET.findIndex((a,j)=>t>=a&&t<(ET[j+1]||99)),n=EV?ei+1:Math.round(t),u=EV?t-ET[ei]:9,hop=EV?-Math.abs(Math.sin(t*7))*16:0,hop2=EV?-Math.abs(Math.sin(t*7+1.2))*10:0,K=D.K,W=D.WH,x=D.x,P='#ff5fa2',B='#2f7fe0',R='#d5202a',me={col:P,belly:1.1,helmet:W,s:200};D.begin(EV?t:n*.17+.01,'#FFD21F');if(EV&&ei>0)x.translate((1-ease(u/.22))*1080,0);
 const KL=[B,'#f2a900','#8a6f55','#1f9d4d','#e0662f'],NM=['sprint stage','mountain stage','time trial','cobbles stage','breakaway day'],
 SUB=['do the dishes. back for the sprint','phone off. nobody talks to me','one rider, one clock. snack time','nobody sits down','they get caught. i still hope'],WAND=['#9ec9e8','#c9b6e6','#bfe3b4','#f3c9a0','#f6b8cf'];
 const kaart=(a,b,z,j,o={})=>{x.save();x.translate(a,b);x.rotate(o.rot||0);D.shape([[-z,-z],[z,-z-4],[z+3,z],[-z-3,z+3]],{fill:KL[j],solid:true,w:Math.max(8,z*.13),s:500+j*7});D.text('abcde'[j],0,z*.42,z*1.5,{col:W,s:510+j});x.restore();},
 kop=j=>{kaart(150,560+(EV?Math.sin(t*7)*8:0),84,j,{rot:-.05+(EV?Math.sin(t*6)*.1:0)});D.text(NM[j],630,598,104,{s:j+3,max:650});D.text(SUB[j],540,760,60,{col:R,s:j+11,max:930});},
 kamer=j=>{D.shape([[-30,860],[1110,856],[1110,1560],[-30,1560]],{fill:WAND[j],solid:true,w:11,s:20,c:false});D.shape([[-30,1560],[1110,1557],[1110,1960],[-30,1960]],{fill:'#e8845a',solid:true,w:12,s:29,c:false});},
 tv=(f,o={})=>C.tv(o.x||800,1560,o.w||400,270,f,o);
 C.logo(62,372,44);
 if(n==1){D.text('rank the 5',540,590,190,{w:26});D.text('types of stage',540,760,124);D.under(210,870,790,{col:R});D.text('best to worst',540,905,76,{col:R});for(let j=0;j<5;j++)kaart(150+j*195+(EV?(1-ease((t-.1-j*.12)/.3))*1300:0),1070+(EV?Math.sin(t*6+j)*14:0),76,j,{rot:Math.sin(j*1.7+(EV?t*5:0))*.09});
  C.guy(240,1600+hop,84,{...me,rh:[1.1,-2.3],lh:[-.7,-1.9],mouth:'smile'});C.cow(560,1600+hop2,86,{flip:true,nod:-.08+(EV?Math.sin(t*8)*.12:0),s:88});D.line([[-20,1604],[540,1598],[1100,1605]],{w:9});if(!EV){D.text('swipe',860,1470,60,{rot:-.06,col:R});D.arrow([[790,1520],[890,1532],[970,1520]],{col:R,w:9});}}
 if(n>=2&&n<=6){const j=n-2;kop(j);kamer(j);
  if(j==0){tv((w,h)=>{D.shape([[0,h*.62],[w,h*.6],[w,h],[0,h]],{fill:'#5aa45a',solid:true,w:6,s:60,c:false});D.text('180 km',w/2,h*.3,50,{s:61,max:w-40});D.text('to go',w/2,h*.52,44,{s:62,max:w-40});},{x:835,w:350});C.bank(240,1560,400);C.cow(250,1425+hop2,78,{s:88,nod:.05+(EV?Math.sin(t*8)*.12:0)});
   C.guy(545,1560+hop,96,{...me,rh:[.8,-2.45],lh:[-.8,-2.45],mouth:'flat'});for(let k=0;k<6;k++)D.shape([[485,1318-k*17],[605,1316-k*17],[596,1331-k*17],[494,1333-k*17]],{fill:W,solid:true,w:6,s:780+k});D.text('again?',545,1020,50,{rot:-.05});}
  if(j==1){tv((w,h)=>{D.shape([[0,h],[w*.3,h*.35],[w*.5,h*.6],[w*.72,h*.12],[w,h*.7],[w,h]],{fill:'#8f8a86',solid:true,w:7,s:60,c:false});D.shape([[w*.63,h*.28],[w*.72,h*.12],[w*.8,h*.3]],{fill:W,solid:true,w:5,s:61});D.line([[w*.2,h*.95],[w*.5,h*.8],[w*.4,h*.68],[w*.66,h*.5],[w*.6,h*.4],[w*.72,h*.3]],{w:8,col:'#ffd21f',s:62});},{x:820,w:370});C.bank(330,1560,440);
   C.guy(350,1532+hop,104,{...me,sit:true,rh:[1.2,-2.2],lh:[.9,-2.0],mouth:'open',rot:.16});C.sign('do not disturb',330,960,52,{s:36,bg:W,max:460});C.cow(75,1600+hop2,60,{s:88,nod:.1+(EV?Math.sin(t*8)*.12:0)});C.bub('shh',175,1215,50,150,1300,{s:52});}
  if(j==2){tv((w,h)=>{D.text('0:42:10',w/2,h*.5,64,{s:61,col:K,max:w-40});D.line([[20,h*.75],[w-20,h*.73]],{w:7,s:62});D.dot(w*.3,h*.75,10,R);},{x:260,w:350});
   D.shape([[770,1000],[1000,996],[1004,1560],[774,1560]],{fill:C.bc(W),solid:true,w:11,s:70,c:false});D.line([[774,1250],[1002,1247]],{w:8,s:71});D.line([[806,1100],[806,1200]],{w:10,s:72});D.line([[806,1300],[806,1420]],{w:10,s:73});D.text(C.br('snacks'),895,1075,40,{s:74,col:R,max:160});
   C.guy(610,1560+hop,100,{...me,step:1.2,rh:[1.3,-2.6],lh:[-.8,-2.0],mouth:'smile'});for(const[a,b]of[[490,1380],[460,1440],[440,1500]])D.line([[a,b],[a-46,b+3]],{w:7,s:a});
   C.cow(130,1610+hop2,58,{s:88,nod:.1+(EV?Math.sin(t*8)*.12:0)});}
  if(j==3){const sh=k=>Math.sin(k*7.3)*9;tv((w,h)=>{for(let r=0;r<5;r++)for(let k=0;k<6;k++)D.shape([[k*84+8+(r%2)*40-40,r*56+6],[k*84+78+(r%2)*40-40,r*56+4],[k*84+80+(r%2)*40-40,r*56+48],[k*84+10+(r%2)*40-40,r*56+50]],{fill:(k+r)%3?'#a39c94':'#8f8780',solid:true,w:5,s:60+r*5+k,am:2});},{x:820,w:360});for(const e of[-1,1])D.line([[820+e*215,1180],[820+e*250,1160+sh(e)]],{w:8,col:R,s:66+e});
   C.bank(280,1560,440);C.guy(240,1500+hop,100,{...me,rh:[1.3,-4.4],lh:[-1.3,-4.4],mouth:'open'});C.bub('go go go',560,985,60,400,1090,{s:52,max:400});
   C.cow(560,1600+hop2,54,{s:88,flip:true,nod:.3+(EV?Math.sin(t*8)*.1:0)});}
  if(j==4){tv((w,h)=>{D.shape([[0,h*.66],[w,h*.62],[w,h],[0,h]],{fill:'#5aa45a',solid:true,w:6,s:60,c:false});D.text('gap 0:12',w/2,h*.36,60,{s:61,col:R,max:w-40});D.dot(w*.72,h*.6,13,P);for(let k=0;k<7;k++)D.dot(w*.12+k*17,h*.63+(k%2)*8,10,[B,R,'#1f9d4d',K][k%4]);},{x:810,w:380});
   C.guy(360,1575+hop,104,{...me,sit:true,rh:[.75,-2.75],lh:[.55,-2.75],mouth:'flat',rot:.1});D.text('please',170,960,58,{rot:-.08});D.text('please',290,1040,58,{rot:.05});D.text('please',150,1120,58,{rot:-.03});
   C.cow(600,1605+hop2,56,{s:88,flip:true,nod:-.05+(EV?Math.sin(t*8)*.12:0)});}}
 if(n==7){D.text('your order?',540,590,150,{w:22,max:900});D.text('type 5 letters, best first',540,725,66,{col:R,max:900});NM.forEach((m,j)=>{const b=850+j*108;kaart(170,b,44,j,{rot:Math.sin(j*1.3+(EV?t*5:0))*.1});D.text(m,245,b+22,66,{al:'l',s:60+j,max:500});});
  C.cow(885,1600+hop2,68,{flip:true,nod:-.1+(EV?Math.sin(t*8)*.12:0),s:88});C.bub('c first',885,1345,48,870,1410,{s:53});D.line([[-20,1604],[540,1598],[1100,1605]],{w:9});D.text('mine: b d e a c',300,1520,60,{col:R,max:520});}
});
