// 31 december: het jaar in cijfers, twee verhoginkjes die op en neer gaan. Laatste deel is nacht met vuurwerk
go(16.5,(t,D,C)=>{const K=D.K,W=D.WH,R='#d5202a',P='#ff5fa2',B='#2f7fe0',T=[0,2,4.5,6.8,9.1,11.4,13.6],nt=t>=T[5];let i=T.findIndex((a,j)=>t>=a&&t<(T[j+1]||99));const u=t-T[i];D.begin(t,nt?'#2b3566':'#FFD21F');const I=nt?W:K;C.logo(62,196,44,I);
 const S=[['km on the bike',30000,2914,440,80],['punctures fixed','0','11',50,210],['slices of cake','4','97',50,470],['fun had','lots','lots',290,290]],H=[[120,120],...S.map(a=>[a[3],a[4]]),[290,290]];
 const e=ease(u/.55),h=H[Math.min(i,5)],g=H[Math.max(0,Math.min(i,5)-1)],hp=mix(g[0],h[0],e),hm=mix(g[1],h[1],e),y=1530,s=74,wob=Math.sin(t*3)*.12;
 if(i==5||i==6){D.shape([[-20,y],[1100,y-4],[1100,1960],[-20,1960]],{fill:'#1f2850',solid:true,w:0,s:9,c:false});for(const[a,x,yy,r,c]of[[.1,240,760,170,R],[.7,820,820,200,'#FFD21F'],[1.4,520,700,190,P],[2.3,200,850,170,'#7cc6f2'],[2.9,860,720,190,R],[3.6,480,800,210,'#FFD21F'],[4.2,800,860,160,P]])C.boom(x,yy,r,t-T[5]-a,c);}
 C.ground(y,{col:I});
 for(const[x,hh,c]of[[290,hp,C.bc(B)],[790,hm,P]])D.shape([[x-150,y],[x-146,y-hh],[x+148,y-hh-4],[x+152,y]],{fill:c,w:11,col:I=='#17130f'?K:K,s:x,c:false});
 const cheer=i>=4,arm=q=>cheer?[1.0,-4.9+Math.sin(t*12+q)*.25]:[.85,-2.1+wob],arml=q=>cheer?[-1.0,-4.9+Math.sin(t*12+q+1)*.25]:[-.75,-2.0];
 C.guy(290,y-hp,s,{col:B,helmet:K,shades:true,s:100,rh:arm(0),lh:arml(0),mouth:cheer?'smile':'flat'});
 C.guy(790,y-hm,s,{col:P,helmet:W,belly:1,s:300,flip:true,rh:i==3?[1.1,-3.2-.6*Math.abs(Math.sin(t*7))]:arm(2),lh:arml(2),mouth:i==3?(Math.sin(t*14)>0?'open':'smile'):i==1?'sad':'smile'});if(i==3)C.cake(690,y-hm-250+Math.abs(Math.sin(t*7))*-20,34);
 if(i==2&&u>.5){D.circ(600,y-90,82,{w:16,s:60,p:on(u,.5,.4)});D.text('psss',600,y-215,44,{col:R,s:61,p:on(u,.8,.3)});}
 if(i<5){D.text('pro',290,y+78,58,{s:1});D.text('me',790,y+78,58,{s:2});}
 if(i==0){D.text('our 2026 in numbers',540,370,104);D.text('a pro vs me',540,490,82,{col:R,p:on(t,.1,.45)});}
 else if(i<5){const q=S[i-1],n=v=>typeof v=='number'?String(Math.round(v*Math.min(1,u/.7)/(v>9999&&u<.7?1:1))).replace(/\B(?=(\d{3})+$)/g,','):v;D.text(q[0],540,370,112,{s:i});D.text(n(q[1]),290,y-Math.max(hp,0)-440,i==4?92:104,{col:R,s:i+3,max:480,p:i==1?1:on(u,.35,.25)});D.text(n(q[2]),790,y-Math.max(hm,0)-440,i==4?92:104,{col:R,s:i+5,max:480,p:i==1?1:on(u,.6,.25)});if(i==1&&u>1.1)D.text('one of those was to the bakery',540,480,54,{s:44,p:on(u,1.1,.6)});if(i==2&&u>1)D.text('he has a car for that',540,470,54,{s:45,p:on(u,1,.6)});}
 else if(i==5){D.text('happy new year',540,370,120,{col:W,p:on(u,0,.4)});D.text('see you out there in 2027',540,490,66,{col:'#FFD21F',p:on(u,.5,.5)});}
 else{D.text('your km this year?',540,370,108,{col:W,p:on(u,0,.35)});D.text('number only. no judging',540,490,66,{col:'#FFD21F',p:on(u,.4,.45)});}
 if(i>=5||i==0)C.cow(540,y,38,{s:88,nod:Math.sin(t*6)*.12});
});
