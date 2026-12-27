// breaking 27-12-2026 (idee Sven): Thibau Nys en Wout van Aert moesten in de wereldbeker cross in Namen allebei van schoen wisselen. Dus: Assepoester, met een glazen crossschoen.
// Feiten: beiden een kapotte schoen en een wissel tijdens de koers (cyclingflash.com, wielerflits.be, cyclinguptodate.com); Van Aert wint, eerste crosszege in bijna twee jaar (domestiquecycling.com, tour-magazin.de, cyclingmagazine.ca); Nys 6e op 1:15 (wielerflits.nl, cyclinguptodate.com).
// Het oude sprookje, eigen tekening: niets uit een film. Geen partner in deze video, want er staan echte renners in.
go(15.4,(t,D,C)=>{const K=D.K,W=D.WH,x=D.x,R='#d5202a',P='#ff5fa2',B='#2f7fe0',Y='#ffd21f',Br='#8a5a34',GL='#c9f0fb',KP=D.kp||(D.kp=KOPPEN(D,C)),T=[0,2.6,4.9,7.2,9.8,12.3];let i=T.findIndex((a,j)=>t>=a&&t<(T[j+1]||99));const u=t-T[i];D.begin(t);
 const nys={n:['nys'],hair:'#c9a86a',st:'kort',N:.3,brow:.95,col:B,band:[W],helm:B,helm2:W},me={col:P,helmet:W,belly:1.1,s:200},wout={col:Y,helmet:K,s:300},
 hd=(a,b,o={})=>{D.text(a,540,350,o.z||104,{s:i+3,p:i?on(u,-.12,.26):1,max:930});if(b)D.text(b,540,466,o.z2||76,{col:R,s:i+11,p:i?on(u,.12,.28):1,max:930});},
 ster=(a,b,z,j)=>{const q=z*(.6+.4*Math.abs(Math.sin(t*6+j)));D.line([[a-q,b],[a+q,b]],{w:7,col:W,s:600+j});D.line([[a,b-q],[a,b+q]],{w:7,col:W,s:620+j});},
 // glazen crossschoen, z = halve lengte, neus naar rechts
 schoen=(a,b,z,o={})=>{x.save();x.translate(a,b);x.rotate(o.rot||0);if(o.flip)x.scale(-1,1);const w=Math.max(7,z*.075);for(const e of[-.75,-.45,.35,.62,.86])D.shape([[e*z-z*.07,z*.36],[e*z+z*.07,z*.36],[e*z+z*.05,z*.52],[e*z-z*.05,z*.52]],{fill:K,solid:true,w:4,s:640+e*10});
  D.shape([[-z,z*.34],[-z*1.02,-z*.2],[-z*.92,-z*.62],[-z*.42,-z*.6],[-z*.2,-z*.3],[z*.35,-z*.16],[z*.95,z*.04],[z*1.05,z*.34]],{fill:GL,solid:true,w,s:650});D.line([[-z*.95,z*.2],[z,z*.2]],{w:w*.6,s:651});D.line([[-z*.8,-z*.42],[-z*.78,z*.02]],{w:w*.9,col:W,s:652});for(const e of[0,.24,.48])D.line([[e*z-z*.12,-z*.24+e*z*.24],[e*z-z*.02,z*.04+e*z*.1]],{w:w*.7,s:653+e*9,col:B});D.circ(-z*.05,-z*.06,z*.11,{fill:W,solid:true,w:w*.6,s:657});
  if(o.stuk){D.line([[z*.1,-z*.24],[z*.22,-z*.02],[z*.1,z*.1],[z*.24,z*.36]],{w:w*1.1,s:658});D.line([[z*.22,-z*.02],[z*.4,z*.04]],{w:w*.8,s:659});}x.restore();if(o.ster!==0)for(let j=0;j<4;j++)ster(a+Math.cos(j*1.7+.6)*z*1.25,b-z*.25+Math.sin(j*2.1)*z*.75,z*.17,j);},
 lucht=(c,y=1480)=>{D.shape([[-30,545],[1110,541],[1110,y],[-30,y]],{fill:c,solid:true,w:12,s:2,c:false});D.shape([[-30,y],[300,y-10],[700,y+6],[1110,y-6],[1110,1960],[-30,1960]],{fill:Br,solid:true,w:12,s:6,c:false});for(let j=0;j<9;j++){const a=((j*137-t*(i==0?260:0))%1240+1240)%1240-60;D.line([[a,y+60+(j%4)*62],[a+60,y+54+(j%4)*62]],{w:8,s:30+j,col:'#5f3b1e'});}},
 citadel=(a,b,s)=>{x.save();x.translate(a,b);x.scale(s,s);D.shape([[-420,0],[-420,-210],[-370,-210],[-370,-250],[-320,-250],[-320,-210],[-250,-210],[-250,-420],[-150,-560],[-50,-420],[-50,-240],[60,-240],[60,-480],[40,-480],[150,-640],[260,-480],[240,-480],[240,-200],[330,-200],[330,-240],[380,-240],[380,-200],[430,-200],[430,0]],{fill:'#8d86a8',solid:true,w:12,s:5,c:false});C.clock(150,-370,64,720+Math.min(0,-4+t*1.6),{});for(const[c,d]of[[-150,-330],[-330,-110],[-100,-110],[330,-100]])D.shape([[c-22,d],[c-22,d-50],[c,d-74],[c+22,d-50],[c+22,d]],{fill:'#ffd76a',solid:true,w:7,s:c+900,c:false});x.restore();};
 if(i==0){hd('cinderella raced in namur',"who's missing a shoe?",{z:92,z2:88});lucht('#c9a7ea');citadel(700,1482,1.02);
  const q=ease(u/1.15),rx=mix(130,790,q);C.rider(rx,1590,128,{...wout,ph:t*13,mouth:'open',stand:.4,rot:-.05});
  const f=Math.min(1,Math.max(0,(u-.35)/.55));if(u>.35)schoen(mix(420,290,f),1500-Math.sin(f*3.14)*420+f*20,150,{rot:f<1?-f*6.3:Math.sin(t*4)*.04});
  for(let j=0;j<9;j++){const p=(t*2.1+D.h1(j))%1;if(u<1.3)D.dot(rx-80-p*260*D.h1(j*3),1560-Math.sin(p*3.1)*230*(.4+D.h1(j*5)*.6),10+D.h1(j)*8,Br);}}
 if(i==1||i==2){const n=i==1;hd(n?'thibau nys':'wout van aert',n?'broken shoe. mid race':'same race. same problem',{z:112,z2:84});lucht(n?'#8fd0ee':'#ffb9d3');
  const sk=u<.35?Math.sin(t*40)*10:0;KP.big(n?nys:'vanaert',300+sk,1080,220,{t,mond:'open'});
  schoen(770+sk,1040+Math.sin(t*5)*16,190,{rot:-.12+Math.sin(t*4)*.06,stuk:1});C.cow(860,1610,72,{s:88,flip:true,nod:Math.sin(t*9)*.15});if(u>.7)C.bub(n?'new shoe!':'another one?!',690,1275,56,780,1365,{s:n?52:53,max:480});}
 if(i==3){hd('whose glass shoe is this?','me? size 46. not even close',{z:96,z2:74});lucht('#bfe3b4');
  D.shape([[120,1500],[120,1330],[390,1330],[390,1500]],{fill:'#8c5bb0',solid:true,w:12,s:40,c:false});C.guy(250,1490,112,{...me,sit:true,mouth:'open',rh:[1.1,-3.9],lh:[-1.1,-3.9]});
  const d=Math.sin(t*16)*16;schoen(520+d,1425,118,{rot:-.14,flip:true});
  C.cow(905,1590,92,{s:88,flip:true,nod:Math.sin(t*10)*.1});D.shape([[718,1232],[708,1160],[745,1198],[775,1140],[806,1196],[842,1156],[838,1230]],{fill:Y,solid:true,w:9,s:88});if(u>.6)C.bub('push harder',700,960,62,770,1090,{s:52});}
 if(i==4){hd('it fits wout. he won','thibau came sixth',{z:104,z2:84});lucht('#8c7bd6');for(let j=0;j<14;j++)ster(60+D.h1(j)*960,590+D.h1(j*7)*330,18,j);
  // pompoenkoets met Wout erin, de koe trekt
  const gx=mix(1300,0,ease(u/.6)),hb=Math.sin(t*12)*7;x.save();x.translate(gx,hb);C.guy(690,1235,84,{...wout,mouth:'smile',rh:[.8,-5.1],lh:[-.8,-5.1],elb:-1});schoen(690,760,92,{rot:Math.sin(t*6)*.12});
  for(const[c,r]of[[520,120],[860,120],[620,140],[760,140],[690,150]])D.circ(c,1310,r,{fill:'#f08a24',solid:true,w:11,s:c});D.line([[690,1170],[705,1120],[740,1110]],{w:16,col:'#2f7a3a',s:44});x.restore();
  for(const c of[530,850]){D.circ(c+gx,1480,92,{fill:W,solid:true,w:12,s:c+1});for(let j=0;j<4;j++){const a=-t*5+j*.785;D.line([[c+gx+Math.cos(a)*84,1480+Math.sin(a)*84],[c+gx-Math.cos(a)*84,1480-Math.sin(a)*84]],{w:7,s:c+j});}}
  D.line([[410+gx,1400],[370+gx,1395]],{w:12,s:46});C.cow(290+gx,1570,70,{s:88,flip:true,nod:Math.sin(t*12)*.12});if(u>1)C.bub('hop hop',240,1210,60,200,1310,{s:52});}
 if(i==5){hd('who is the real cinderella?','type WOUT or THIBAU',{z:92,z2:92});lucht('#ffb9d3');schoen(540,760+Math.sin(t*4)*14,170,{rot:Math.sin(t*3)*.08});
  KP.big('vanaert',250,1190,170,{t,mond:'open'});KP.big(nys,830,1190,170,{t,flip:true,mond:'open'});C.cow(560,1660,62,{s:88,flip:true,nod:Math.sin(t*9)*.15});}
 C.logo(62,196,44);
});
