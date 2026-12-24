// Grote koppen van renners, van opzij, als vriendelijke spotprent. Voor duels, toernooi, winnaarsbeelden en klassenfoto's.
// KOPPEN(D,C) geeft: big(wie,x,y,s,{flip,t,mond,knip}) kop kijkt naar rechts, s = halve hoofdhoogte; beker(x,y,s,t); half(kleur,p) tweede helft van het beeld
// Alles zelf getekend uit bekende kenmerken (neus, haar, bijnaam), nooit nagetrokken van een foto. Geen logo's op shirts.
window.KOPPEN=(D,C)=>{const x=D.x,K=D.K,W=D.WH,SK=C.SK,M=D.moo||(D.moo=MOOTEKEN(D,C)),RB=['#2f7fe0','#d5202a','#17130f','#ffd21f','#2FA84F'];
const WIE={
 merckx:{n:['merckx'],tag:'the cannibal',hair:'#2b1a12',st:'bak',N:.36,b:.05,brow:1.35,col:'#d0692c',band:['#1f2a55',W]},
 hinault:{n:['hinault'],tag:'the badger',hair:'#4a2d1a',st:'krul',N:.32,b:.02,brow:1.3,col:'#ffd400',band:[K,W],hoofdband:W,tand:1},
 vos:{n:['vos'],tag:'15 world titles',hair:'#c58a3c',st:'staart',N:.27,brow:.7,col:W,band:RB,helm:W,helm2:'#d5202a',lip:1},
 vanvleuten:{n:['van','vleuten'],tag:'100 km solo',hair:'#d9b063',st:'staart',N:.31,brow:.7,col:'#1f3f8f',band:['#7fd0f0'],helm:'#7fd0f0',helm2:'#1f3f8f',lip:1},
 boonen:{n:['boonen'],tag:'tornado tom',hair:'#4d3120',st:'kort',N:.35,b:.02,brow:1.15,col:'#1c4fb0',band:[W],stoppel:1},
 cancellara:{n:['cancellara'],tag:'spartacus',hair:'#33241a',st:'kort',N:.38,b:.05,brow:1.3,col:'#d5202a',kruis:1,stoppel:.6,spartaan:1},
 vanderpoel:{n:['van der','poel'],tag:"poulidor's grandson",hair:'#8d6436',st:'kuif',N:.31,brow:1.05,col:'#2f5fd0',band:[W],stoppel:.8},
 vanaert:{n:['van','aert'],tag:'can do everything',hair:'#a87b41',st:'kort',N:.34,brow:1.05,col:'#ffd21f',band:[K],helm:K,helm2:'#ffd21f',baard:'#a87b41'},
 coppi:{n:['coppi'],tag:'il campionissimo',hair:'#1f1712',st:'glad',N:.62,b:.04,dr:.06,brow:1,col:'#8fd6d2',band:[W],mager:1},
 bartali:{n:['bartali'],tag:'gino the pious',hair:'#33251a',st:'glad',N:.5,b:.17,dr:.04,brow:1.4,col:'#5d9a3c',band:['#d5202a'],rimpel:1},
 vollering:{n:['vollering'],tag:'won the tour twice',hair:'#e8c36c',st:'staart',lang:1,N:.27,brow:.7,col:'#ffd21f',band:[W],helm:W,helm2:'#2f5fd0',lip:1},
 prevot:{n:['ferrand','prévot'],tag:'won her home tour',hair:'#7d5431',st:'staart',N:.26,brow:.7,col:'#2f5fd0',band:[W,'#d5202a'],helm:K,helm2:'#ffd21f',lip:1},
 anquetil:{n:['anquetil'],tag:'always had a comb',hair:'#dcb35a',st:'glad',N:.4,dr:-.02,brow:.8,col:'#d5202a',band:[W,'#1c4fb0'],mager:1},
 poulidor:{n:['poulidor'],tag:'never wore yellow',hair:'#33251a',st:'pet',N:.38,b:.07,brow:1.25,col:'#7a3fa0',band:['#ffd21f'],pet:W,pet2:'#7a3fa0',rimpel:1},
 pogacar:{n:['pogačar'],tag:'5 tours already',hair:'#dfae52',st:'plukken',N:.29,brow:.85,col:W,band:['#d5202a',K],helm:W,helm2:'#d5202a'},
 vingegaard:{n:['vingegaard'],tag:'used to pack fish',hair:'#c79a5c',st:'kort',N:.4,brow:.8,col:'#ffd21f',band:[K],helm:W,helm2:K,mager:1},
 indurain:{n:['indurain'],tag:'big mig',hair:'#2a1c14',st:'kort',N:.42,b:.05,brow:1.25,col:W,band:['#1c4fb0','#d5202a'],sk:'#e6a87c'},
 kopecky:{n:['kopecky'],tag:'',hair:'#a5763f',st:'staart',N:.28,brow:.85,col:K,band:['#ffd21f','#d5202a'],lip:1},
 ganna:{n:['ganna'],hair:'#2a1c14',st:'kort',N:.36,b:.03,brow:1.25,baard:'#2a1c14'},
 niewiadoma:{n:['niewiadoma'],hair:'#c89a55',st:'staart',lang:1,N:.27,brow:.7,lip:1},
 roglic:{n:['roglič'],hair:'#5a3d26',st:'kort',N:.42,b:.03,brow:1,stoppel:.5},
 carapaz:{n:['carapaz'],hair:'#17110d',st:'kort',N:.34,b:.05,brow:1.2,sk:'#cf9465'},
 blasi:{n:['blasi'],hair:'#4a2d1a',st:'staart',N:.27,brow:.8,lip:1},
 landa:{n:['landa'],hair:'#1f1712',st:'kuif',N:.4,b:.06,brow:1.25,stoppel:1},
 ludwig:{n:['uttrup ludwig'],hair:'#ecc970',st:'staart',N:.25,brow:.7,lip:1},
 delie:{n:['de lie'],hair:'#b9803f',st:'kort',N:.33,brow:1.05,baard:'#b9803f'},
 deltoro:{n:['del toro'],tag:'',hair:'#1f1712',st:'kort',N:.31,brow:1.1,col:W,band:['#d5202a',K],helm:W,helm2:'#d5202a',sk:'#d99a6c'}};
const T={WIE,RB,M,
 // tweede helft van het beeld met een bliksemrand. p = 0..1 schuift binnen
 half(col,p=1){const o=(1-p)*700,z=[[628,-20],[500,330],[604,560],[470,900],[588,1230],[452,1560],[540,1940]].map(([a,b])=>[a+o,b]);x.save();x.globalAlpha=.86;x.fillStyle=col;x.beginPath();x.moveTo(1100+o,-20);for(const q of z)x.lineTo(...q);x.lineTo(1100+o,1940);x.closePath();x.fill();x.restore();D.line(z,{w:20,c:false,s:3});},
 big(wie,px,py,s,o={}){const q=typeof wie=='string'?WIE[wie]:wie,lw=Math.max(5,s*.046),S=o.s||(q.n[0].length*31+300),sk=q.sk||SK,z=(u,v)=>[u*s,v*s],L=(P,w,col=K,i=0,c=true)=>D.line(P.map(a=>z(...a)),{w:w*lw,col,s:S+i,c,am:s*.006}),V=(P,fill,i=0,k={})=>D.shape(P.map(a=>z(...a)),{fill,solid:true,w:lw,s:S+i,am:s*.008,...k}),N=q.N||.32,b=q.b||0,dr=q.dr||0,mg=q.mager?.05:0,t=o.t||0;
  x.save();x.translate(px,py);if(o.flip)x.scale(-1,1);x.rotate(o.rot||0);
  // schouders en shirt
  if(o.shirt!==0){const P=[[-1.75,3.0],[-1.6,2.0],[-1.0,1.55],[.3,1.62],[.82,1.95],[1.0,3.0]];V(P,q.col,1,{solid:q.col==W,ang:-.5});x.save();x.beginPath();P.map(a=>z(...a)).forEach((a,i)=>i?x.lineTo(...a):x.moveTo(...a));x.closePath();x.clip();if(q.onder)V([[-1.8,2.42],[-.4,2.5],[1.2,2.42],[1.2,3.2],[-1.8,3.2]],q.onder,60,{w:0,c:false});if(q.mouw)V([[-1.9,1.5],[-1.02,1.5],[-1.12,2.3],[-1.02,3.2],[-1.9,3.2]],q.mouw,61,{w:lw*.8});
   if(q.kruis){L([[-.35,2.12],[-.35,2.8]],5,W,2);L([[-.72,2.46],[.02,2.46]],5,W,3);}else(q.band||[]).forEach((c,i)=>L([[-1.8,2.3+i*.135],[-.4,2.38+i*.135],[1.1,2.3+i*.135]],2.7,c,2+i));x.restore();L([[-1.6,2.0],[-1.0,1.55]],1,K,9);}
  // staart achter het hoofd
  if(q.st=='staart'){const w=Math.sin(t*3)*.05,l=q.lang?1.75:1.15;D.limb([z(-.95,-.15),z(-1.25,.25),z(-1.3+w,l*.6),z(-1.2+w*2,l)],s*(q.lang?.3:.24),q.hair,{lw,s:S+10});L([[-1.2,.3],[-1.28+w,l*.6],[-1.2+w*2,l*.9]],.6,'rgba(60,30,0,.35)',11);}
  // nek, hoofd
  V([[-.7,.2],[-.86,.9],[-.86,1.6],[-.2,1.78],[.26,1.7],[.16,1.1],[.2,.5]],sk,12);L([[-.98,1.56],[-.25,1.8],[.42,1.66]],2.2,q.band&&q.band[0]!=q.col?q.band[0]:K,13);
  V([[.36,-1.02],[.6,-.7],[.64,-.4],[.58,-.24],[.6+N*.45,-.06-b],[.6+N,.13+dr],[.62+N*.45,.23+dr*.6],[.66,.24],[.76,.35],[.66,.41],[.73,.5],[.62,.6],[.7,.76],[.6,.93],[.38,.98-mg],[.0,.84-mg],[-.5,.62],[-.98,.3],[-1.04,-.4],[-.75,-.98],[-.15,-1.18]],sk,14);
  // wang, neusvleugel, mond
  D.circ(...z(.2,.3),s*.15,{fill:'#ec8f6e',w:0,s:S+15});L([[.6+N*.3,.18+dr*.5],[.64+N*.18,.08],[.6+N*.34,.02]],.6,K,16);if(q.mager)L([[.1,.2],[.24,.42],[.22,.6]],.55,K,17);if(q.rimpel)for(const i of[0,1])L([[.02+i*.02,-.66-i*.1],[.3,-.72-i*.1],[.5,-.66-i*.1]],.45,K,18+i);
  const m=o.mond||'boos';if(m=='open'){V([[.42,.33],[.7,.33],[.66,.5],[.46,.52]],K,20,{w:lw*.6});L([[.47,.36],[.66,.36]],1.1,W,21);}else if(m=='lach')L([[.72,.39],[.52,.46],[.36,.34],[.31,.27]],.95,K,20);else L([[.7,.41],[.52,.4],[.38,.46]],.95,K,20);if(q.lip)L([[.62,.4],[.73,.41]],1.5,'#c8455a',22);
  // stoppels, baard
  if(q.baard)D.shape([[-.34,.12],[-.2,.16],[-.02,.5],[.24,.58],[.46,.56],[.66,.58],[.75,.76],[.62,.98],[.36,1.03],[-.02,.9],[-.44,.64]].map(a=>z(...a)),{fill:q.baard,w:0,s:S+23});
  if(q.stoppel)for(let i=0;i<34*q.stoppel;i++){const u=-.15+D.h1(i*3)*.8,v=.52+D.h1(i*5+1)*.4;if(v<.66+u*.42)D.dot(u*s,v*s,s*.011);}
  // oor
  V([[-.36,-.16],[-.2,-.24],[-.1,-.08],[-.2,.18],[-.32,.2]],sk,24,{w:lw*.8});L([[-.28,-.08],[-.19,-.1],[-.22,.08]],.5,K,25);
  // oog met boze blik, knippert af en toe
  const kn=o.knip??(((t*.9+S*.37)%3.1)<.13);if(kn)L([[.18,-.17],[.36,-.12],[.55,-.17]],.9,K,26);else{V([[.17,-.17],[.36,-.33],[.57,-.2],[.4,-.08]],W,26,{w:lw*.75});const kx=(o.kijk||0)*.05;D.dot((.45+kx)*s,-.19*s,s*.072);D.dot((.47+kx)*s,-.215*s,s*.02,W);L([[.14,-.24],[.36,-.36],[.6,-.24]],.85,K,27);}
  const bw=(q.brow||1),bz=(o.mond=='lach'?-.06:0);L([[.06,-.46+bz],[.3,-.54+bz],[.66,-.33+bz*2]],1.75*bw,q.st=='pet'||q.hair=='#1f1712'?'#1f1712':q.hair,28);
  // haar
  const h=q.hair,H=(P,i=30)=>D.shape(P.map(a=>z(...a)),{fill:h,w:lw,s:S+i,am:s*.01});
  if(q.st=='glad'||q.st=='bak'){H([[.52,-.74],[.5,-1.08],[-.05,-1.34],[-.72,-1.18],[-1.14,-.6],[-1.1,.2],[-.84,.34],[-.6,.0],[-.42,-.2],[-.3,-.42],[.1,-.66]]);for(const i of[0,1,2,3])L([[.36-i*.1,-.98+i*.09],[-.25-i*.05,-1.12+i*.17],[-.8,-.86+i*.22]],.5,'rgba(255,255,255,.35)',31+i);if(q.st=='bak')H([[-.42,-.34],[-.16,-.36],[-.1,.12],[-.02,.44],[-.24,.5],[-.36,.2]],36);}
  if(q.st=='krul'){for(const[u,v,r]of[[-1.02,.1,.2],[-1.12,-.25,.23],[-1.0,-.62,.25],[-.7,-.98,.27],[-.3,-1.18,.27],[.12,-1.2,.25],[.42,-1.02,.2],[-.6,-.55,.3],[-.2,-.85,.28],[.18,-.92,.22],[-.62,-.1,.22]])D.circ(u*s,v*s,r*s,{fill:h,w:lw*.75,s:S+30+u*9+v,am:s*.008});}
  if(q.st=='kort'||q.st=='kuif'){H([[.5,-.72],[.5,-.98],[.26,-1.2],[.05,-1.22],[-.12,-1.36],[-.34,-1.26],[-.55,-1.3],[-.72,-1.14],[-.95,-1.02],[-1.0,-.8],[-1.14,-.5],[-1.06,.1],[-.84,.24],[-.62,-.06],[-.4,-.14],[-.28,-.44],[.1,-.68]]);if(q.st=='kuif')H([[.5,-.76],[.84,-1.12],[.56,-1.46],[.1,-1.5],[-.4,-1.34],[-.1,-1.02],[.2,-.82]],37);}
  if(q.st=='staart'&&!q.helm){H([[.55,-.7],[.54,-1.02],[.1,-1.3],[-.6,-1.26],[-1.08,-.86],[-1.16,-.2],[-.95,.16],[-.66,.02],[-.44,-.2],[-.22,-.46],[.16,-.62]]);for(const i of[0,1,2])L([[.4-i*.12,-.96+i*.1],[-.3-i*.05,-1.08+i*.2],[-.98,-.5+i*.2]],.5,'rgba(90,50,0,.35)',31+i);D.circ(...z(-1.1,-.12),s*.13,{fill:'#ff5fa2',solid:true,w:lw*.7,s:S+37});}
  if(q.hoofdband)L([[.6,-.66],[.1,-.74],[-.6,-.5],[-1.12,-.2]],3.6,q.hoofdband,38);
  if(q.st=='pet'){H([[-.3,-.5],[-.42,-.05],[-.7,.15],[-1.06,.1],[-1.08,-.5]]);V([[.58,-.62],[.5,-1.06],[-.1,-1.36],[-.8,-1.16],[-1.16,-.55],[-.6,-.5],[0,-.62]],q.pet,39);L([[.0,-1.3],[-.18,-.98],[-.24,-.6]],3,q.pet2,40);V([[.3,-.78],[.66,-.86],[1.06,-.8],[1.12,-.68],[.66,-.6],[.4,-.6]],q.pet,41);}
  // helm
  if(q.helm){if(q.st=='staart')H([[-.4,-.4],[-.32,.05],[-.6,.2],[-1.02,.05],[-1.08,-.4]]);else H([[-.36,-.44],[-.4,-.02],[-.72,.18],[-1.04,.1],[-1.08,-.4]]);
   if(q.st=='plukken')for(const[u,v,c,d]of[[.2,.42,1.0,-1.12],[.34,.6,1.12,-.84],[.44,.66,1.02,-.56],[-.95,-.7,-1.62,-.1],[-.95,-.62,-1.5,.2]]){const w=Math.sin(t*5+u*9)*.025;V([[u,-.66],[(u+c)/2,(d-.72)/2-.07],[c,d+w],[(v+c)/2,(d-.5)/2+.02],[v,-.5]],h,42+c,{w:lw*.8});}
   V([[.72,-.52],[.7,-.88],[.22,-1.3],[-.46,-1.38],[-1.08,-1.04],[-1.42,-.4],[-1.1,-.3],[-.5,-.44],[.1,-.54]],q.helm,45);for(const[a,c]of[[.4,-.92],[-.04,-1.06],[-.52,-1.08],[-.94,-.84]])V([[a+.12,c+.08],[a-.02,c-.12],[a-.26,c+.1],[a-.12,c+.22]],q.helm2||K,46+a,{w:lw*.6});L([[.7,-.6],[.1,-.62],[-.5,-.53],[-1.2,-.36]],1.6,q.helm2||K,50);
   L([[-.42,-.42],[-.2,.3],[.16,.95]],.7,K,51);L([[.02,-.5],[-.14,.1],[-.12,.4]],.7,K,52);}
  if(q.spartaan&&o.spartaan!==0){D.shape([[.5,-1.2],[.7,-1.75],[.1,-2.0],[-.7,-1.86],[-1.4,-1.3],[-1.75,-.5],[-1.45,-.35],[-1.1,-.9],[-.5,-1.32]].map(a=>z(...a)),{fill:'#d5202a',w:lw,s:S+53,ang:1.1});V([[.66,-.56],[.62,-.95],[.2,-1.3],[-.5,-1.36],[-1.08,-.98],[-1.22,.2],[-.86,.42],[-.5,.1],[-.42,-.34],[.06,-.56]],'#c9ced6',54);L([[.6,-.72],[0,-.78],[-.6,-.6],[-1.14,-.3]],.8,K,55);}
  if(o.modder)for(let i=0;i<16*o.modder;i++){const u=-.7+D.h1(i*7+S)*1.3,v=-.7+D.h1(i*11+S)*1.6;D.circ(u*s,v*s,s*(.03+D.h1(i*3)*.07),{fill:'#7a4a25',solid:true,w:lw*.4,s:S+60+i,am:s*.01});}
  x.restore();},
 // de beker: racestuur als oren, wiel op de buik, koe op het deksel. (px,py) = onderkant voet
 beker(px,py,s,t=0,o={}){const G='#ffc21a',z=(u,v)=>[px+u*s,py+v*s],lw=o.lw||Math.max(5,s*.06);
  for(const e of[-1,1]){D.limb([z(e*.7,-1.98),z(e*1.12,-2.06),z(e*1.36,-1.78),z(e*1.24,-1.42),z(e*.9,-1.36)],s*.15,'#ff5fa2',{lw,s:70+e});}
  D.shape([z(-.62,0),z(-.54,-.32),z(.54,-.34),z(.62,0)],{fill:K,solid:true,c:false,w:lw,s:72});D.text(o.tekst||'cup',px,py-s*.08,s*.17,{col:W,s:73});
  D.shape([z(-.16,-.32),z(-.12,-.86),z(.12,-.86),z(.16,-.32)],{fill:G,solid:true,c:false,w:lw,s:74});
  D.shape([z(-.86,-2.2),z(-.82,-1.5),z(-.5,-.98),z(0,-.8),z(.5,-.98),z(.82,-1.5),z(.86,-2.2)],{fill:G,solid:true,w:lw,s:75});D.shape([z(-.95,-2.16),z(-.92,-2.36),z(.92,-2.38),z(.95,-2.16)],{fill:'#ffe07a',solid:true,c:false,w:lw,s:76});D.line([z(-.62,-2.02),z(-.6,-1.6),z(-.42,-1.25)],{w:lw*1.2,col:W,s:77});
  D.circ(...z(.06,-1.55),s*.36,{fill:W,solid:true,w:lw*1.3,s:78});for(let j=0;j<4;j++){const a=j*Math.PI/4+t*1.5;D.line([z(.06+Math.cos(a)*.34,-1.55+Math.sin(a)*.34),z(.06-Math.cos(a)*.34,-1.55-Math.sin(a)*.34)],{w:lw*.45,s:79+j,am:.8});}
  if(o.koe!==0)M.kop(s*.5,px,py-s*2.86,Math.sin(t*3)*.06);},
 // stralen vanuit (px,py), voor een groot moment
 stralen(px,py,t,col='#ffe98a',n=12){x.save();x.globalAlpha=.8;x.fillStyle=col;for(let i=0;i<n;i++){const a=i/n*6.283+t*.16;x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(a)*2400,py+Math.sin(a)*2400);x.lineTo(px+Math.cos(a+3.14/n)*2400,py+Math.sin(a+3.14/n)*2400);x.closePath();x.fill();}x.restore();},
 // rondje met een letter erin
 rond(l,px,py,r,col,o={}){D.circ(px,py,r,{fill:col,solid:true,w:Math.max(6,r*.16),s:o.s||l.charCodeAt(0),p:o.p??1});if((o.p??1)>.7)M.F(l,px+r*.05,py+r*.5,r*1.02,{col:o.tc||W,k:.24,s:o.s||9});}};
return T;};
