// The Weekly Moo: de hele voorpagina als tekening van 1500x2120. Wordt getekend in de huidige stand van het papier,
// dus een camera kan eroverheen. KRANT(D,C,t,A): A = per onderdeel hoeveel seconden het al speelt (p foto, a, b, w weer, v advertentie)
(()=>{const PW=1500,PH=2120,R='#d5202a',P='#ff5fa2',B='#1c4fb0',Y='#FFD21F',LB='#bfe0f2',SK='#f2b48c';
// krantenpapier met vezels, vouw en randen; een keer maken
let vel;const papier=()=>{if(vel)return vel;const c=document.createElement('canvas');c.width=PW;c.height=PH;const g=c.getContext('2d');g.fillStyle='#f4eedd';g.fillRect(0,0,PW,PH);const n=g.getImageData(0,0,PW,PH),a=n.data;let s=7;for(let i=0;i<a.length;i+=4){s=(s*16807)%2147483647;const v=((s%1000)/1000-.5)*15;a[i]+=v;a[i+1]+=v;a[i+2]+=v;}g.putImageData(n,0,0);
 for(let i=0;i<420;i++){s=(s*16807)%2147483647;const X=s%PW;s=(s*16807)%2147483647;const Z=s%PH;g.strokeStyle=i%2?'rgba(120,90,40,.10)':'rgba(255,255,255,.35)';g.lineWidth=1.4;g.beginPath();g.moveTo(X,Z);g.quadraticCurveTo(X+12,Z+(s%17)-8,X+26,Z+(s%23)-11);g.stroke();}
 let q=g.createLinearGradient(0,PH/2-60,0,PH/2+60);q.addColorStop(0,'rgba(90,60,20,0)');q.addColorStop(.49,'rgba(90,60,20,.13)');q.addColorStop(.51,'rgba(255,255,255,.4)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,PH/2-60,PW,120);q=g.createLinearGradient(0,0,PW,0);q.addColorStop(0,'rgba(90,60,20,.14)');q.addColorStop(.05,'rgba(90,60,20,0)');q.addColorStop(.95,'rgba(90,60,20,0)');q.addColorStop(1,'rgba(90,60,20,.14)');g.fillStyle=q;g.fillRect(0,0,PW,PH);return vel=c;};
// drukpunten voor de foto's
const PT={};const raster=(w,h,col)=>{const k=[w,h,col].join();if(PT[k])return PT[k];const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.fillStyle=col;for(let y=0,r=0;y<h+20;y+=19,r++)for(let x=(r%2)*9.5;x<w+20;x+=19){const q=5.6*(1-y/h)+.7;g.beginPath();g.arc(x,y,Math.max(0,q),0,7);g.fill();}return PT[k]=c;};
const KP={};
window.MOOTEKEN=(D,C)=>{const x=D.x,K=D.K,W=D.WH,T={R,P,B,Y,LB,SK,
 // vette kop met rand en slagschaduw
 F(s,px,py,z,o={}){const sp=o.sp??.3,k=o.k??.29,al=o.al||'c',wd=D.wid(s,z,sp);if(o.max&&wd>o.max)z*=o.max/wd;const q={al,sp,s:o.s??s.length*7,max:99999,rot:o.rot||0,p:o.p??1};if(o.sh)D.text(s,px+o.sh,py+o.sh,z,{...q,col:K,w:z*k+(o.ol||0)});if(o.ol)D.text(s,px,py,z,{...q,col:o.olc||K,w:z*k+o.ol});D.text(s,px,py,z,{...q,col:o.col||K,w:z*k});return z;},
 L:(s,a,b,z,o={})=>D.text(s,a,b,z,{al:'l',...o}),
 box:(a,b,c,d,fill,o={})=>D.shape([[a,b],[c,b-3],[c+2,d],[a-2,d+3]],{fill,solid:true,c:false,w:9,am:2.4,...o}),
 // koeienkop, (px,py) = midden
 kop(s,px,py,rot=0){const k=Math.round(s);if(!KP[k]){const c=document.createElement('canvas'),I=Ink(c,Math.ceil(3.1*s),Math.ceil(3.3*s),3);I.x.translate(1.5*s,1.55*s);I.x.scale(s*.0031,s*.0031);vaart(I,{los:1,w:28,tong:0,stuur:1,mond:(window.NIVEAU||5)>4?'strak':0});KP[k]=c;}x.save();x.translate(px,py);x.rotate(rot);x.drawImage(KP[k],-1.5*s,-1.55*s,3.1*s,3.3*s);x.restore();},
 // foto in de krant: kader met drukpunten, daarbinnen tekenen vanaf (0,0)
 foto(a,b,w,h,bg,f,o={}){x.save();x.translate(a,b);x.save();x.beginPath();x.rect(0,0,w,h);x.clip();x.fillStyle=bg;x.fillRect(0,0,w,h);x.globalAlpha=.55;x.drawImage(raster(w,h,o.punt||'#ffffff'),0,0);x.globalAlpha=1;f();x.restore();D.shape([[0,0],[w,-3],[w+2,h],[-2,h+3]],{w:o.w||10,c:false,s:21+a,am:2.4});x.restore();},
 ster(px,py,r,fill,n=12){const p=[];for(let i=0;i<n*2;i++){const a=i/n*Math.PI,q=i%2?r*.78:r;p.push([px+Math.cos(a)*q,py+Math.sin(a)*q]);}D.shape(p,{fill,solid:true,c:false,w:9,s:px,am:2});},
 pet(z,s,q=720,col='#2b3f8c'){D.shape([z(-.62,-4.72),z(-.72,-5.2),z(-.1,-5.5),z(.72,-5.28),z(.7,-4.78)],{fill:W,solid:true,w:Math.max(5,s*.11),s:q,am:2});D.line([z(-.6,-4.74),z(.72,-4.8),z(1.12,-4.62)],{w:s*.2,col,s:q+1,am:1});},
 agent(px,py,s,o={}){const f=o.flip?-1:1;C.guy(px,py,s,{col:'#2b3f8c',top:'none',shades:true,s:700,...o});T.pet((u,v)=>[px+u*s*f,py+v*s],s);},
 // spreekballon met de punt aan de linkerkant naar (tx,ty); px = linkerrand
 ballon(s,px,py,z,tx,ty,o={}){const w=Math.min(D.wid(s,z),o.max||900)+z*1.1,h=z*1.8,a=py-h/2,b=py+h/2;D.shape([[px,a],[px+w,a-3],[px+w+2,b],[px-1,b+3],[px,py+z*.42],[tx,ty],[px,py-z*.16]],{fill:W,solid:true,c:false,w:8,s:s.length+50});D.text(s,px+w/2,py+z*.5,z,{s:s.length,max:o.max||900});},
 // de koe op de fiets, als krantenbezorger. gooi = 0..1 hoe ver de arm is
 bezorger(px,py,s,t,o={}){const g=o.gooi||0;C.rider(px,py,s,{col:W,skin:W,top:'none',frame:R,ph:t*(o.v||11),shorts:K,s:280,hand:o.gooi!=null?[mix(-.3,1.9,g),mix(-5.6,-5.1,g)]:undefined,elb:1});
  D.circ(px+.12*s,py-3.75*s,s*.24,{fill:K,solid:true,w:4,s:290});D.circ(px-.28*s,py-3.35*s,s*.17,{fill:K,solid:true,w:4,s:291});
  D.shape([[px-1.55*s,py-3.5*s],[px-.62*s,py-3.65*s],[px-.52*s,py-2.6*s],[px-1.45*s,py-2.5*s]],{fill:R,solid:true,c:false,w:s*.11,s:292});D.text('moo',px-1.03*s,py-2.86*s,s*.36,{col:W,s:293,rot:-.08});for(let j=0;j<3;j++)D.line([[px-(1.35-j*.28)*s,py-3.55*s],[px-(1.42-j*.28)*s,py-4.0*s]],{w:s*.2,col:j%2?'#cfe6f5':W,s:294+j,am:1});
  T.kop(s*.95,px+1.0*s,py-5.25*s,Math.sin(t*14)*.05);}};return T;};
window.KRANT=(D,C,t,A={})=>{const Q=window.MOO,x=D.x,K=D.K,W=D.WH,M=D.moo||(D.moo=MOOTEKEN(D,C)),{F,L,box,kop,foto,ster}=M,u=k=>A[k]??99;x.drawImage(papier(),0,0);
 L(Q.date,52,70,32);D.text('no. '+(Q.nr||1),750,70,32);D.text(Q.price||'free. cappuccino 4.50',1448,70,32,{al:'r'});
 // titel: M, koe, wiel
 box(36,92,1464,372,B,{w:12,s:3});F('the',84,212,92,{al:'l',col:Y,sh:7,s:4});F('weekly',84,332,92,{al:'l',col:Y,sh:7,s:8,max:428,k:.26});F('m',560,338,206,{al:'l',col:W,sh:12,s:6,k:.27});
 {const a=1118,b=236,r=98;D.circ(a+12,b+12,r,{w:52,s:12});D.circ(a,b,r,{w:46,col:W,s:12});D.circ(a,b,r-22,{w:8,s:13});for(let j=0;j<5;j++){const q=j*Math.PI/5+t*(Q.draai??1.2);D.line([[a+Math.cos(q)*r*.74,b+Math.sin(q)*r*.74],[a-Math.cos(q)*r*.74,b-Math.sin(q)*r*.74]],{w:6,col:W,s:14+j,am:1});}D.circ(a,b,15,{fill:P,solid:true,w:7,s:19});}kop(94,884,232,Math.sin(t*3)*.04);
 ster(1346,232,112,P);D.text('100%',1346,228,50,{s:61,rot:-.12});D.text('true-ish',1348,272,36,{s:62,rot:-.12,max:170});
 // lokkertjes met een tekeningetje
 Q.teasers.forEach(([s,v,f],i)=>{const a=[36,516,996][i],b=[504,984,1464][i],m=i==1;box(a,390,b,506,m?R:Y,{s:10+i});const l=f?a+112:a+20;if(f){x.save();x.translate(a+58,498);f(D,C,t);x.restore();}L(s,l,444,42,{col:m?W:K,max:b-l-20});L(v,l,486,27,{col:m?W:K,max:b-l-20});});
 // kop 1: wit op zwart. kop 2: enorm, over de foto heen
 box(36,526,1464,682,K,{w:6,s:40});const z1=F(Q.head[0],72,652,Q.z1||106,{al:'l',col:W,max:Q.tag===0?1340:1040,s:41});if(Q.tag!==0){x.save();x.translate(1290,604);x.rotate(.05);D.shape([[-140,-44],[142,-48],[146,42],[-138,46]],{fill:R,solid:true,c:false,w:8,col:W,s:42});D.text(Q.tag||'exclusive',0,22,46,{col:W,s:43,max:250});x.restore();}
 foto(40,684,1420,756,Q.sky||LB,()=>Q.photo(D,C,t,u('p'),M,()=>{const s=Q.head[1],ac=/[čšžéèêáóúíöüñ]/i.test(s),z=Math.min(ac?250:290,1310/D.wid(s,1,.34));F(s,710,(ac?z*.33:14)+z+30,z,{col:Q.hcol||Y,ol:30,k:ac?.21:.26,sp:.34,s:44});}),{punt:Q.punt});
 x.save();x.translate(750,1462);x.rotate(-.012);{const w=Math.min(1340,D.wid(Q.sub,50)+70)/2;D.shape([[-w,-44],[w,-48],[w+6,40],[-w-4,44]],{fill:R,solid:true,c:false,w:9,s:45});D.text(Q.sub,0,20,50,{col:W,s:46,max:1290});}x.restore();L(Q.caption,46,1550,28,{max:1400});
 // onderste rij: twee schandalen, het weer, een advertentie
 const vak=(S,a,k,bg,f)=>{F(S.l[0],a,1614,46,{al:'l',max:440,k:.21,sp:.2,s:50+a});F(S.l[1],a,1676,46,{al:'l',max:440,col:R,k:.21,sp:.2,s:51+a});foto(a,1694,444,270,bg,()=>f(D,C,t,u(k),M),{w:9});L(S.sub,a,2003,27,{max:444});};
 vak(Q.story1,46,'a','#ffb3d1',Q.story1.draw);vak(Q.story2,524,'b','#a9cfe6',Q.story2.draw||DAVE);
 D.line([[507,1566],[504,2000]],{w:6,s:33});D.line([[985,1566],[982,2000]],{w:6,s:34});
 foto(1002,1566,458,206,'#d9ecf6',()=>(Q.weather.draw||WEER)(D,C,t,u('w'),M,Q.weather),{w:9});foto(1002,1788,458,212,Y,()=>(Q.ad.draw||AD)(D,C,t,u('v'),M,Q.ad),{w:9,punt:'#ffe66f'});
 // onderste balk: tel de koeien
 box(36,2020,1464,2098,K,{w:6,s:55});F(Q.puzzle||'how many cows are in this paper?',66,2078,44,{al:'l',col:Y,k:.2,sp:.2,max:860,s:56});L(Q.last||'answer next sunday',950,2074,30,{col:W,max:310});box(1284,2028,1448,2090,W,{w:5,s:57});for(let j=0;j<17;j++)D.line([[1296+j*8.7,2036],[1296+j*8.7,2082]],{w:2+D.h1(j*7)*4.5,s:58,am:.3});
 // verstopte koeien: [x,y,s,flip]. aantal in de krant = 1 in de titel + 1 op de foto + deze
 (Q.hide||[]).forEach(([a,b,s,f],i)=>C.cow(a,b,s,{s:880+i,flip:!!f,bell:0,lw:Math.max(2.4,s*.13)}));};
window.KOEIEN=()=>2+(window.MOO.hide||[]).length+((window.MOO.ad||{}).draw===window.ADCLIP?1:0);
// vaste onderdelen. u = seconden sinds de camera er is
window.DAVE=(D,C,t,u,M)=>{const K=D.K,W=D.WH,v=Math.min(1,u/1.7),lv=252-v*96;C.rain(t,{x0:0,x1:470,y0:-30,y1:lv,n:26});C.clock(362,74,52,480+Math.min(u,2.2)*62);C.guy(170,264,41,{col:'#e8552d',helmet:'#e8552d',s:300,mouth:u>1.2?'sad':'flat',rh:u>.5&&u<1.1?[.95,-2.9]:[.8,-2.0]});D.x.save();D.x.globalAlpha=.8;D.shape([[-20,lv],[80,lv-7+Math.sin(t*5)*4],[180,lv+5],[280,lv-6-Math.sin(t*5)*4],[380,lv+5],[470,lv],[470,300],[-20,300]],{fill:'#2f7fe0',solid:true,w:7,s:320});D.x.restore();if(u>.8)C.bird(mix(500,300,Math.min(1,(u-.8)/.9)),lv+6+Math.sin(t*5)*4,26,{flip:true});};
window.WEER=(D,C,t,u,M,q)=>{const K=D.K,f=u>1.05&&u<50?-1:1,x=D.x;M.F('weather',18,50,36,{al:'l',k:.2,sp:.2,s:71});M.L(q.l[0],18,96,30,{max:225});if(u>1.05)M.L(q.l[1],18,138,30,{max:225,col:'#d5202a'});C.ground(190,{w:8});x.save();x.translate(362,188);C.rider(0,0,23,{col:'#ff5fa2',helmet:D.WH,belly:1,ph:t*2.5,tired:1,mouth:'open',s:100,flip:f<0});for(let j=0;j<4;j++){const p=(t*1.7+j/4)%1,a=f*(84-p*110);D.line([[a,-128+j*30],[a+f*20,-134+j*30],[a+f*42,-127+j*30]],{w:6,col:'#1c4fb0',s:72+j,am:1.5});}x.restore();};
window.AD=(D,C,t,u,M,q)=>{const x=D.x;M.F(q.l[0],16,54,42,{al:'l',k:.22,sp:.2,s:81,max:270});M.L(q.l[1],16,98,28,{max:270});M.L(q.l[2],16,146,38,{max:270,col:'#d5202a'});M.L(q.l[3],16,190,25,{max:270});D.shape([[270,220],[330,190],[400,96],[440,70],[480,60],[480,230],[270,230]],{fill:'#1f8a4c',w:7,s:82});const p=u>50?.25:(u*.75)%1;x.save();x.translate(mix(432,318,p),mix(68,186,Math.pow(p,.9)));x.rotate(-.82);C.bike(0,0,17,{frame:'#d5202a',ph:-t*12,s:83});x.restore();};
// vaste oproep: stuur je filmpje. ad:{l:['wanted','your cycling clip','our cow rates it','dm @cyclng'],draw:ADCLIP}
window.ADCLIP=(D,C,t,u,M,q)=>{const x=D.x,W=D.WH,kom=u>50?1:Math.max(0,Math.min(1,(u-.45)/.25));M.F(q.l[0],16,54,42,{al:'l',k:.22,sp:.2,s:81,max:250});M.L(q.l[1],16,98,30,{max:250});M.L(q.l[2],16,144,36,{max:250,col:'#d5202a'});M.L(q.l[3],16,190,34,{max:250});
 D.shape([[286,16],[440,12],[444,198],[290,202]],{fill:'#3b3a3f',solid:true,c:false,w:8,s:82});D.circ(365,66,27+Math.sin(t*8)*2,{fill:'#ffc400',solid:true,w:6,s:83});D.shape([[356,51],[381,66],[356,81]],{fill:W,solid:true,w:5,s:84,c:false});
 x.save();x.beginPath();x.rect(290,96,150,100);x.clip();M.kop(38,366,mix(262,146,kom)+Math.sin(t*9)*2,Math.sin(t*6)*.05);x.restore();};
})();
