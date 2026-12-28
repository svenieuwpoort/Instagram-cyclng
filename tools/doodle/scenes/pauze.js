// pauzespel: gokkast met drie rijen die elk beeldje verspringt. Kijker drukt op pauze en leest zijn seizoen. Precies een beeldje is de gouden koe.
// Versie 2 (28-12-2026, niveau 3): kermis met draaiende stralen en lampjes, ik hang aan de hendel, de koe telt af, munten bij de gouden koe.
// DATA='{"kop":["pause now","to see your 2027 season"],"rij":[["you are",[...]],["you win",[...]],["but",[...]]],"goud":["the golden cow","you win everything"]}'  aantallen per rij onderling ondeelbaar houden (9, 10, 11)
go(12,(t,D,C)=>{const K=D.K,W=D.WH,x=D.x,R='#d5202a',P='#ff5fa2',B='#8fd0ee',G='#ffd21f',Q=D.kp||(D.kp=KOPPEN(D,C)),F=Q.M.F,k=Math.round(t*12),GOUD=101;
 const S=Object.assign({kop:['pause now','to see your 2027 season'],rij:[['you are',['a sprinter. downhill','the wheelsucker','the domestique','café captain','a climber. indoors','the breakaway guy','always 5 min late','the one with the flat','the team leader']],
  ['you win',['the town sign sprint','a kom with tailwind','the tour de france','a free coffee','9 second places','the race against dave','best socks','a crate of beer','the sunday ride','a stage in the rain']],
  ['but',['you bonk at km 60','you forget your shoes','you buy 3 new wheels','headwind. all year','you stop for cake 94x','your garmin dies','a goose chases you','it rains every sunday','you get lost in belgium','someone sees the bill','your legs say no']]],goud:['the golden cow','you win everything'],onder:['1 golden cow hides in here','type what you got']},window.DATA||{});
 D.begin(t);const y=1450;
 if(k==GOUD){Q.stralen(540,1000,t);F(S.goud[0],540,340,124,{col:G,ol:30,sh:9,s:3,max:960});F('screenshot this!',540,480,84,{col:W,ol:24,sh:7,s:4,max:960});D.x.filter='sepia(1) saturate(4.2) brightness(1.02)';C.cow(490,1370,190,{s:88,bellc:G});D.x.filter='none';D.shape([[655,690],[665,585],[712,650],[755,560],[798,650],[848,585],[856,690]],{fill:G,solid:true,c:false,w:12,s:9});D.text(S.goud[1],540,1520,84,{col:R,s:5});return;}
 // kermis: donkere tent met stralen, lampjes die rondlopen
 D.shape([[-40,545],[1120,541],[1120,1980],[-40,1980]],{fill:'#2b3566',solid:true,w:12,s:2,c:false});x.save();x.beginPath();x.rect(0,550,1080,1400);x.clip();for(let j=0;j<9;j++){const a=j/9*6.283+t*6.283/12;D.shape([[540,1060],[540+Math.cos(a)*1500,1060+Math.sin(a)*1500],[540+Math.cos(a+.34)*1500,1060+Math.sin(a+.34)*1500]],{fill:'#3f4d8c',solid:true,w:0,s:3+j,c:false,sh:0});}x.restore();
 C.logo(62,196,44);F(S.kop[0],540,364,142,{col:P,ol:32,sh:9,s:3,max:900,rot:0});D.text(S.kop[1],540,482,72,{s:4,max:900});
 const tr=Math.sin(t*6.283)*.5+.5,hy=mix(800,1010,tr*tr),dr=tr>.95?6:0;
 D.line([[1000,980],[1040,975],[1040,hy]],{w:18,s:21,c:false});
 D.shape([[70,y],[66,690],[985,686],[987,y]],{fill:R,w:15,c:false,s:20,solid:true});
 for(let j=0;j<30;j++){const L=2*(905+745),d=(j*L/30)%L,p=d<905?[74+d,706]:d<1650?[968,706+d-905]:d<2555?[968-(d-1650),1436]:[90,1436-(d-2555)];D.circ(p[0],p[1],14,{fill:(j+Math.floor(t*6))%3?'#a51620':G,solid:true,w:5,s:500+j,sh:0});}
 D.circ(1040,hy,30,{fill:G,solid:true,w:10,s:22,sh:0});
 const n=S.rij.map((r,i)=>r[1][(k*[4,3,5][i]+[2,7,1][i])%r[1].length]);
 S.rij.forEach(([lab,],i)=>{const Y=802+i*226,c=[P,B,'#b6e39a'][i];D.shape([[118,Y],[118,Y-3+132],[938,Y+132],[938,Y-4]],{fill:W,solid:true,c:false,w:10,s:30+i});D.shape([[128,Y-72],[128,Y+8],[128+D.wid(lab,50)+56,Y+8],[128+D.wid(lab,50)+56,Y-75]],{fill:c,solid:true,c:false,w:8,s:36+i});D.text(lab,156,Y-12,50,{al:'l',s:40+i});D.text(n[i],500,Y+98,80,{s:44+i,max:690});});
 C.cow(215,690,46,{s:88,nod:Math.sin(t*6.283)*.16,sq:Math.abs(Math.sin(t*6.283))*.04});x.save();x.translate(1000,hy);x.rotate(Math.sin(t*6.283)*.13);x.translate(-1000,-hy);C.guy(962,hy+318,60,{col:P,helmet:W,belly:1.1,s:200,schaduw:0,mouth:tr>.8?'open':'tanden',rh:[.95,-5.1],lh:[.25,-5.0],step:t*12.566,nod:tr*.08});x.restore();
 const o=t<5?0:1;D.text(S.onder[o],540,1560,o?118:92,{col:o?'#ffd21f':W,s:50+o,max:900});
});
