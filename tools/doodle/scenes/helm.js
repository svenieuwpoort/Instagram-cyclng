// LET OP: in deze video nooit een echte partner op het bord zetten (inhaker op andermans serie, dus niet commercieel gebruiken).
// inhaker op een hype (Sven 27-12-2026): de Harry Potter-serie kwam op 25-12-2026 uit. Eigen versie: een tovenaarsschool voor fietsers met een pratende fietshelm die je indeelt.
// Niets uit de serie: geen namen, figuren, wapens, logo's, lettertype of muziek. Eigen huizen (sprint, climb, helper, café), eigen kleuren, eigen grap. Geen feiten over profs.
go(15.2,(t,D,C)=>{const K=D.K,W=D.WH,x=D.x,R='#d5202a',P='#ff5fa2',B='#2f7fe0',NB='#2b3566',T=[0,2.4,4.3,6.2,8.1,11.9];let i=T.findIndex((a,j)=>t>=a&&t<(T[j+1]||99));const u=t-T[i];D.begin(t);
 const H=[{n:'sprint',c:'#e0662f',g:'sleeps 200 km. wakes up for 200 m'},{n:'climb',c:'#8c5bb0',g:'sees a hill. speeds up'},{n:'helper',c:B,g:'carries 9 bottles. never complains'},{n:'café',c:P,g:'here for the cake'}],me={col:P,helmet:W,belly:1.1,s:200};
 const hd=(a,b,o={})=>{D.text(a,540,350,o.z||104,{s:(o.k||i)+3,p:i?on(o.u??u,-.12,.26):1,max:930});if(b)D.text(b,540,466,o.z2||72,{col:R,s:(o.k||i)+11,p:on(o.u??u,.15,.3),max:930});},
 LU=[NB,'#5a2f1c','#3b2a5c','#1f3f73',NB,NB],flits=(t>.02&&t<.14)||(t>.42&&t<.52),op=i==0?(1-ease(t/.6))*520:0,nacht=()=>{const lu=i==4&&u>1.9?'#6b2748':LU[i];D.shape([[-30,545],[1110,541],[1110,1960],[-30,1963]],{fill:flits?'#cfd8ff':lu,solid:true,w:12,s:2,c:false});for(let j=0;j<26;j++)D.dot(D.h1(j)*1080,580+D.h1(j*7)*520,3+3*Math.abs(Math.sin(t*3+j)),W);D.circ(900,720,70,{fill:'#fff2b0',solid:true,w:9,s:3});
  x.save();x.translate(0,op);D.shape([[-30,1500],[-30,1180],[60,1180],[60,1050],[40,1050],[110,930],[180,1050],[160,1050],[160,1230],[330,1230],[330,1100],[300,1100],[380,960],[460,1100],[430,1100],[430,1260],[640,1260],[640,1010],[610,1010],[700,860],[790,1010],[760,1010],[760,1240],[930,1240],[930,1120],[905,1120],[975,1000],[1045,1120],[1020,1120],[1020,1200],[1110,1200],[1110,1500]],{fill:'#1a2247',solid:true,w:10,s:5,c:false});for(let j=0;j<7;j++)D.dot([110,380,700,700,975,250,850][j],[1110,1150,1060,1150,1160,1330,1340][j],12+3*Math.sin(t*6+j),j%3?'#ffd21f':'#ffb000');x.restore();
  D.shape([[-30,1500],[540,1492],[1110,1500],[1110,1960],[-30,1960]],{fill:'#3f6b4a',solid:true,w:12,s:6,c:false});
  // zwevende bidons
  for(let j=0;j<5;j++){const a=120+j*215+Math.sin(t*1.6+j)*46,b=650+((j*97)%160)+Math.sin(t*3.1+j*1.7)*44;D.shape([[a-16,b-30],[a+16,b-31],[a+18,b+34],[a-17,b+35]],{fill:W,solid:true,w:6,s:40+j});D.shape([[a-10,b-48],[a+10,b-49],[a+12,b-30],[a-12,b-29]],{fill:['#e0662f','#8c5bb0',B,P,R][j],solid:true,w:5,s:45+j});}},
 // de pratende helm op een hoofd: (cx,cy) = midden van het hoofd, s = maat, open = mond
 helm=(cx,cy,s,o={})=>{x.save();x.translate(cx,cy);x.rotate(o.rot||0);D.shape([[-s*1.05,s*.1],[-s*.98,-s*.55],[-s*.45,-s*1.05],[s*.3,-s*1.1],[s*.92,-s*.62],[s*1.08,s*.08],[s*.5,s*.2],[-s*.5,s*.22]],{fill:'#f4efe2',solid:true,w:Math.max(7,s*.11),s:700});for(const e of[-.5,0,.5])D.line([[e*s-s*.12,-s*.82],[e*s+s*.1,-s*.48]],{w:s*.11,s:701+e});
  for(const e of[-.36,.36]){D.dot(e*s,-s*.2,s*.11,K);D.line([[e*s-s*.2,-s*.42-(o.frons?s*.08*e/Math.abs(e)*-1:0)],[e*s+s*.2,-s*.42+(o.frons?s*.08*e/Math.abs(e)*-1:0)]],{w:s*.07,s:705+e});}
  const m=o.open||0;D.shape([[-s*.34,s*.02],[s*.34,s*.0],[s*.26,s*(.06+m*.34)],[-s*.26,s*(.07+m*.34)]],{fill:m>.15?K:'#f4efe2',solid:m>.15,w:s*.07,s:709});x.restore();},
 icoon=(j,a,b,z)=>{if(j==0){D.shape([[a,b-z],[a+z*.42,b-z*.2],[a+z*.42,b+z*.55],[a-z*.42,b+z*.55],[a-z*.42,b-z*.2]],{fill:W,solid:true,w:8,s:810});D.shape([[a-z*.3,b+z*.55],[a,b+z*(1.0+Math.sin(t*22)*.15)],[a+z*.3,b+z*.55]],{fill:'#ffc400',solid:true,w:7,s:811});D.dot(a,b-z*.1,z*.16,B);}
  if(j==1){D.shape([[a-z,b+z*.6],[a-z*.15,b-z*.8],[a+z*.2,b-z*.2],[a+z*.5,b-z*.55],[a+z,b+z*.6]],{fill:W,solid:true,w:8,s:820});D.line([[a-z*.15,b-z*.8],[a-z*.15,b-z*1.3]],{w:7,s:821});D.shape([[a-z*.15,b-z*1.3],[a+z*.3,b-z*1.15],[a-z*.15,b-z*1.0]],{fill:R,solid:true,w:6,s:822});}
  if(j==2){D.shape([[a-z*.36,b-z*.5],[a+z*.36,b-z*.52],[a+z*.4,b+z*.75],[a-z*.4,b+z*.77]],{fill:W,solid:true,w:8,s:830});D.shape([[a-z*.22,b-z*.9],[a+z*.22,b-z*.92],[a+z*.26,b-z*.5],[a-z*.26,b-z*.48]],{fill:K,solid:true,w:6,s:831});D.line([[a-z*.36,b],[a+z*.36,b-z*.02]],{w:9,s:832,col:B});}
  if(j==3){D.shape([[a-z*.8,b+z*.6],[a-z*.8,b-z*.1],[a+z*.8,b-z*.4],[a+z*.8,b+z*.6]],{fill:'#c98a54',solid:true,w:8,s:840});D.shape([[a-z*.8,b-z*.1],[a-z*.8,b-z*.4],[a+z*.8,b-z*.7],[a+z*.8,b-z*.4]],{fill:W,solid:true,w:7,s:841});D.dot(a,b-z*.78,z*.2,R);}},
 vaan=(j,a,b,w,o={})=>{const h=w*1.5,zw=Math.sin(t*5+j)*w*.05;D.line([[a-w*.62,b],[a+w*.62,b-4]],{w:12,s:850+j});D.shape([[a-w/2,b],[a+w/2,b-3],[a+w/2+zw,b+h],[a+zw,b+h*.82],[a-w/2+zw,b+h+3]],{fill:H[j].c,solid:true,w:10,s:860+j});icoon(j,a+zw*.4,b+h*.33,w*.2);D.text(H[j].n,a+zw*.6,b+h*.72,w*.26,{col:W,s:870+j,max:w*.86});},
 // een leerling met de helm op; kop zit op ongeveer 4.0 s boven de voeten
 leerling=(a,b,s,o,ho)=>{C.guy(a,b,s,o);helm(a+s*.05,b-s*4.05,s*.95,ho);};
 nacht();if(i>=1&&i<=4)C.fans(40,1060,1760,50,[H[0].c,H[1].c,H[2].c,H[3].c,R],t,{s:20});
 if(i==0){hd('wizard school for cyclists','which house do you get?',{z:84,z2:80});const q=ease((u-.1)/.85),hy=mix(800,1560-104*4.05,q),hx=mix(1150,335,q)-Math.sin(q*3.14)*260,hs=mix(330,100,q);C.guy(330+(1-ease(u/.5))*-420,1560-Math.abs(Math.sin(t*9))*(u<1?26:0),104,{...me,lh:[-.9,u<1?-3.6:-1.9],rh:[.9,u<1?-3.6:-1.9],mouth:'open'});helm(hx,hy,hs,{rot:(1-q)*-5.2,open:u>1?Math.abs(Math.sin(t*12))*.8:0});
  if(q>.95)for(let j=0;j<7;j++){const a=j/7*6.28+t*3,r=150+Math.sin(t*9+j)*20;D.text('*',335+Math.cos(a)*r,1150+Math.sin(a)*r+30,70,{col:'#ffd21f',s:90+j});}
  for(let j=0;j<4;j++){const p=ease((u-.75-j*.14)/.3);if(p>0)vaan(j,640+(j%2)*240,mix(570,640,p)+(j>1?300:0),150);}C.cow(820,1700,70,{s:88,flip:true,nod:Math.sin(t*8)*.15});if(u>1)C.bub('hmm',170,1000,62,290,1090,{s:52});}
 if(i>=1&&i<=3){const j=i-1,h=H[j];hd('house '+h.n,h.g,{z:116,z2:j==0?66:76});const zeg=u>.25,sk=Math.sin(t*30)*(zeg&&u<.7?6:0);
  const op2=j==1&&zeg?ease((u-.3)/.9)*100+Math.sin(t*7)*8:0,arm=j==2;if(j==1){D.shape([[40,1575],[230,1380],[420,1300],[560,1575]],{fill:'#7fb86a',solid:true,w:10,s:25,c:false});if(op2>20)for(const e of[-1,0,1])D.line([[300+e*46,1560-op2+8],[300+e*46,1560-op2+60+Math.sin(t*20+e)*14]],{w:8,s:290+e,col:W});}
  leerling(300+sk,1570-op2,98,{col:h.c,helmet:W,s:300+j,mouth:zeg?'smile':'flat',rh:arm?[.75,-2.45]:zeg?[1.2,-4.2]:[.5,-1.9],lh:arm?[-.75,-2.45]:zeg?[-1.2,-4.2]:[-.5,-1.9]},{open:zeg?Math.abs(Math.sin(t*14))*.9:0});if(zeg)C.bub(h.n+'!',300,j==1?890:1010,84,300,j==1?975:1100,{s:53});
  vaan(j,760,mix(570,640,ease((u-.1)/.35)),290);
  if(j==0)for(let k=0;k<3;k++){const q=(t*.6+k/3)%1;D.text('z',380+q*100,1420-q*150,40+q*40,{col:W,s:40+k});}
  if(j==2)for(let k=0;k<9;k++){const a=236+(k%5)*32+(k>4?16:0)+sk,b=1330-(k>4?52:0)+Math.sin(t*7+k)*4;D.shape([[a-13,b-26],[a+13,b-27],[a+14,b+28],[a-14,b+29]],{fill:W,solid:true,w:6,s:760+k});D.shape([[a-8,b-40],[a+8,b-41],[a+9,b-26],[a-9,b-25]],{fill:B,solid:true,w:4,s:780+k});}
  C.cow(880,1560,66,{s:88,flip:true,nod:Math.sin(t*8)*.12});}
 if(i==4){const d=u>1.9,v=u-1.9;if(!d)hd('my turn','please not house café',{z:114,z2:80});else hd('house café','here for the cake',{z:124,z2:84,u:v,k:9});
  leerling(300+(d&&v<.45?Math.sin(t*30)*6:0),1570,104,{...me,mouth:d?'sad':'flat',rh:d?[.6,-1.9]:[.9,-3.4],lh:d?[-.6,-1.9]:[-.9,-3.4]},{open:d?Math.abs(Math.sin(t*14))*.9:0,frons:!d,rot:d?0:Math.sin(t*5)*.06});
  if(!d)C.bub('hmm. those legs...',370,1020,56,310,1100,{s:52,max:540});else{C.bub('café!',300,1010,90,300,1100,{s:53});vaan(3,760,mix(570,640,ease(v/.35)),290);const cx=mix(1300,820,ease((v-.3)/.5));C.cow(cx,1590,88,{s:88,flip:true,nod:Math.sin(t*10)*.14});if(v>.9)C.bub('we have cake',690,1215,58,770,1310,{s:54,max:480});}}
 if(i==5){hd('which house are you?','type your house',{z:104,z2:84});for(let j=0;j<4;j++){const p=ease((u-.1-j*.12)/.3);if(p>0)vaan(j,165+j*250,mix(570,650,p),205);}
  C.guy(330,1660,84,{...me,rh:[1.1,-4.2+Math.sin(t*9)*.15],lh:[-1.1,-4.2+Math.cos(t*9)*.15],mouth:'smile'});helm(334,1660-84*4.05,80,{open:Math.abs(Math.sin(t*10))*.6});C.cow(760,1680,80,{s:88,flip:true,nod:Math.sin(t*8)*.15});
  // partnerplek: het bord van de school
  C.sign(C.br('school of cycling'),540,1130,58,{s:36,bg:W});}
 C.logo(62,196,44);
});
