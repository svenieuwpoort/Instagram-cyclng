// voorbeeldeditie van The Weekly Moo: kopieer naar editions/<datum>.js en vul nieuw nieuws in. Uitleg in README
window.MOO={date:'sunday 27 december 2026',nr:1,
 teasers:[['headwind again','both ways, somehow',(D,C,t)=>{for(let j=0;j<3;j++)D.line([[-42+j*8,-74+j*24],[-10,-84+j*24],[18,-70+j*24],[44-j*10,-80+j*24]],{w:7,col:'#1c4fb0',s:41+j});}],
  ['indoor season','man looks at wall for 4 hours',(D,C,t)=>{C.rider(-6,-2,15.5,{col:'#ff5fa2',helmet:D.WH,belly:1,ph:t*8,tired:1,mouth:'open',s:100});}],
  ['one hour queue','for a slice of banana bread',(D,C,t)=>{C.cake(0,-22,34);}]],
 head:['police stop','pogačar'],sub:'first the record. then the blue lights',
 caption:"the cow (right) saw everything but won't talk to us. photo: a passing dave",
 // vak van 1420x756, grond op y=700. kop() zet de grote kop neer: alles wat je erna tekent komt ervoor
 photo(D,C,t,u,M,kop){const W=D.WH,K=D.K,b=Math.floor(t*6)%2?'#2f7fe0':'#d5202a';C.sun(1330,90,46);C.hills(560,{h:1.5});kop();D.shape([[-20,690],[460,682],[980,694],[1440,684],[1440,780],[-20,780]],{fill:'#cdbf9d',solid:true,c:false,w:10,s:20});C.palm(80,694,112);
  C.car(1130,684,82,W,{flip:true});D.line([[950,617],[1310,614]],{w:16,col:'#2f7fe0',s:730});D.shape([[1088,510],[1094,478],[1156,478],[1160,510]],{fill:b,solid:true,w:8,s:731,c:false});for(let j=0;j<5;j++){const a=-2.6+j*.52;D.line([[1124+Math.cos(a)*62,490+Math.sin(a)*58],[1124+Math.cos(a)*98,490+Math.sin(a)*92]],{w:10,col:b,s:732+j});}
  const q=Math.min(1,u/.75),rijd=u<.75,x=mix(300,520,ease(q)),rem=u>.55&&u<1.05?Math.sin((u-.55)/.5*Math.PI)*.16:0;C.rider(x,692,76,{col:W,helmet:W,ph:rijd?t*14:.4,mouth:rijd?'smile':'open',rot:rem,s:280});if(rijd)for(let j=0;j<3;j++)D.line([[x-250-j*30,430+j*80],[x-160-j*20,428+j*80]],{w:9,s:60+j});if(u>.55&&u<1.2)for(let j=0;j<4;j++)D.circ(x-190-j*34,676-j*9,15+j*5,{fill:W,solid:true,w:6,s:64+j});
  const laat=u>1.75;M.agent(850,700,74,{flip:true,mouth:Math.floor(t*7)%2&&u<2.6?'open':'flat',rh:laat?[1.45,-3.3]:[1.95,-3.75+Math.sin(t*10)*.05]});if(laat)C.sign('11:53',700,452,40,{s:66});if(u>.6&&u<1.75||u>50)M.ballon('hold on',975,392,52,892,352);else if(laat)M.ballon('nice time',970,392,50,892,352);
  const w=u>50?0:ease((u-2.0)/1.1);C.cow(1290+w*330,740,68,{s:88,flip:true,nod:Math.sin(t*(w>0?14:4))*.07});},
 story1:{l:['"it was','on sale"'],sub:'rider (51) forgets one zero at home',
  // hij houdt zijn duim op de laatste nul
  draw(D,C,t,u,M){const los=u>1.05;D.line([[-10,262],[460,259]],{w:8,s:9});C.guy(92,264,37,{col:'#ff5fa2',helmet:D.WH,belly:1,s:100,mouth:los?'sad':'smile',nose:los?.75:.2,rh:[1.3,-4.4+(los?1.6:0)],lh:[-.7,-1.9]});C.guy(376,264,35,{col:'#8c5bb0',top:'pony',helmet:'#4a2f1d',flip:true,s:300,skin:los?'#f77a65':'#f2b48c',mouth:los?'open':'flat',rh:[.62,-2.75],lh:[.2,-2.7],elb:-1});const k=los&&u<1.4?Math.sin(u*50)*5:0;D.shape([[118+k,70],[150+k,24],[336+k,20],[340+k,122],[152+k,126]],{fill:'#FFD21F',solid:true,c:false,w:8,s:61});M.L(los?'5900':'590',168+k,102,62,{s:62,w:12,col:los?'#d5202a':D.K,max:160});if(!los)D.limb([[112,150],[200,146],[290,84]],19,'#f2b48c',{lw:6,s:63});}},
 story2:{l:['dave was the','only one there'],sub:'"8 am means 8 am"'},
 weather:{l:['out: headwind','back: headwind']},
 ad:{l:['for sale','road bike, used once','reason: hill','call me, not my wife']},
 hide:[[1004,436,9],[330,596,11],[1404,1586,9,1],[694,1712,10],[1408,2092,14,1],[70,1960,10],[1440,1000,12,1]],
 ask:['how many cows','did you spot?']};
