// pauzespel: gokkast met drie rijen die elk beeldje verspringt. Kijker drukt op pauze en leest zijn seizoen. Precies een beeldje is de gouden koe.
// DATA='{"kop":["pause now","to see your 2027 season"],"rij":[["you are",[...]],["you win",[...]],["but",[...]]],"goud":["the golden cow","you win everything"]}'  aantallen per rij onderling ondeelbaar houden (9, 10, 11)
go(12,(t,D,C)=>{const K=D.K,W=D.WH,R='#d5202a',P='#ff5fa2',B='#8fd0ee',G='#ffd21f',Q=D.kp||(D.kp=KOPPEN(D,C)),F=Q.M.F,k=Math.round(t*12),GOUD=101;
 const S=Object.assign({kop:['pause now','to see your 2027 season'],rij:[['you are',['a sprinter. downhill','the wheelsucker','the domestique','café captain','a climber. indoors','the breakaway guy','always 5 min late','the one with the flat','the team leader']],
  ['you win',['the town sign sprint','a kom with tailwind','the tour de france','a free coffee','9 second places','the race against dave','best socks','a crate of beer','the sunday ride','a stage in the rain']],
  ['but',['you bonk at km 60','you forget your shoes','you buy 3 new wheels','headwind. all year','you stop for cake 94x','your garmin dies','a goose chases you','it rains every sunday','you get lost in belgium','someone sees the bill','your legs say no']]],goud:['the golden cow','you win everything'],onder:['1 golden cow hides in here','type what you got']},window.DATA||{});
 D.begin(t);const y=1450;
 if(k==GOUD){Q.stralen(540,1000,t);F(S.goud[0],540,340,124,{col:G,ol:30,sh:9,s:3,max:960});F('screenshot this!',540,480,84,{col:W,ol:24,sh:7,s:4,max:960});D.x.filter='sepia(1) saturate(4.2) brightness(1.02)';C.cow(490,1370,190,{s:88,bellc:G});D.x.filter='none';D.shape([[655,690],[665,585],[712,650],[755,560],[798,650],[848,585],[856,690]],{fill:G,solid:true,c:false,w:12,s:9});D.text(S.goud[1],540,1520,84,{col:R,s:5});return;}
 C.logo(62,196,44);F(S.kop[0],540,364,146,{col:P,ol:32,sh:9,s:3,max:950,rot:0});D.text(S.kop[1],540,480,68,{s:4});
 // de kast
 D.shape([[70,y],[66,690],[1010,686],[1012,y]],{fill:R,w:15,c:false,s:20});D.line([[1012,980],[1052,975],[1052,800+Math.sin(t*5)*60]],{w:16,s:21,c:false});D.circ(1048,790+Math.sin(t*5)*60,26,{fill:G,solid:true,w:9,s:22});
 const n=S.rij.map((r,i)=>r[1][(k*[4,3,5][i]+[2,7,1][i])%r[1].length]);
 S.rij.forEach(([lab,],i)=>{const Y=802+i*226,c=[P,B,'#b6e39a'][i];D.shape([[110,Y],[110,Y-3+132],[970,Y+132],[970,Y-4]],{fill:W,solid:true,c:false,w:10,s:30+i});D.shape([[128,Y-72],[128,Y+8],[128+D.wid(lab,50)+56,Y+8],[128+D.wid(lab,50)+56,Y-75]],{fill:c,solid:true,c:false,w:8,s:36+i});D.text(lab,156,Y-12,50,{al:'l',s:40+i});D.text(n[i],540,Y+98,80,{s:44+i,max:800});});
 C.cow(230,688,38,{s:88,nod:Math.sin(t*8)*.12});C.guy(850,690,28,{col:P,helmet:W,belly:1.1,s:200,mouth:'open',lh:[-.8,-5.1+Math.sin(t*11)*.3],rh:[.9,-5.1-Math.sin(t*11)*.3]});
 const o=t<5?0:1;D.text(S.onder[o],540,1560,o?84:66,{col:o?K:R,s:50+o,p:on(t,o?5:.2,.4)});
});
