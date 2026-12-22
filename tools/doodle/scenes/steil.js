// echte hellingshoek: 35% = 19,3 graden. De weg kantelt om het punt linksonder
go(17,(t,D,C)=>{const K=D.K,W=D.WH,R='#d5202a',P='#ff5fa2',T=[0,2.2,4.6,7.2,9.8,12.6,14.6];let i=T.findIndex((a,j)=>t>=a&&t<(T[j+1]||99));const u=t-T[i];D.begin(t);C.logo(62,196,44);
 const S=[8,8,22,24,35,35,35],prev=[0,8,8,22,24,35,35],pc=i==0?mix(0,8,ease(t/1.6)):mix(prev[i],S[i],ease(u/.7)),an=Math.atan(pc/100),ox=-20,oy=1500,X=d=>ox+d*Math.cos(an),Y=d=>oy-d*Math.sin(an),me={col:P,helmet:W,belly:1,s:100};
 const NM=[null,["alpe d'huez",'8% on average'],['koppenberg, belgium','22% and cobbles'],['angliru, spain','24%. at the end'],['baldwin street','35%. new zealand']];
 if(i==0){D.text('how steep can you go?',540,370,110);D.text('drawn at the real angle',540,490,68,{col:R,p:on(t,.1,.5)});}
 else if(i<5){D.text(NM[i][0],540,370,i==2?96:116,{s:i,p:on(u,-.05,.35)});D.text(NM[i][1],540,490,74,{col:R,s:i+5,p:on(u,.3,.4)});}
 else if(i==5){D.text('people live there',540,370,112,{p:on(u,-.05,.3)});D.text('with a bin day',540,490,76,{col:R,p:on(u,.4,.35)});}
 else{D.text('where do you',540,370,120,{p:on(u,-.05,.3)});D.text('get off and walk?',540,500,96,{col:R,p:on(u,.2,.35)});}
 if(i<5)C.sign(Math.round(pc)+'%',850,i==0?660:640,130,{s:24,bg:pc>30?R:W,col:pc>30?W:K});
 // weg
 D.shape([[ox,oy],[X(1300),Y(1300)],[1130,oy+4]],{fill:i==4||i==5?'#c9c1af':'#ffe27a',w:0,s:3,c:false});D.line([[ox-60,oy+3],[X(600),Y(600)-3],[X(1300),Y(1300)]],{w:14,s:1});D.line([[-20,oy+4],[540,oy],[1100,oy+6]],{w:9,s:2});
 if(i==2)for(let j=0;j<24;j++)D.circ(X(40+j*48),Y(40+j*48)-4,22,{ry:11,fill:'#a9a294',w:6,s:60+j});
 if(i>=1&&i<=5)D.arrow([[1000,oy-8],[1002,(oy+Y(1100))/2],[995,Y(1080)+22]],{w:7,h:22,col:R});
 const hs=(d,s,c)=>{const x=X(d),y=Y(d)+16;D.shape([[x,y],[x,y-s*1.5],[x+s*.8,y-s*2.2],[x+s*1.6,y-s*1.5],[x+s*1.6,y-s*.5]],{fill:c,w:9,c:false,s:d});D.shape([[x+s*.55,y-s*.25],[x+s*.55,y-s*1.0],[x+s*1.0,y-s*1.0],[x+s*1.0,y-s*.4]],{fill:W,solid:true,w:6,c:false,s:d+1});};
 if(i==4||i==5){hs(560,92,C.bc('#2f7fe0'));hs(790,92,'#ffb400');}
 if(i==5){const q=u*u*620;D.x.save();const x=X(730)-q,yy=oy-(x-ox)*Math.tan(an);D.x.translate(x,yy-34);D.x.rotate(-q*.02);D.shape([[-32,-42],[32,-42],[26,42],[-26,42]],{fill:'#1f8a4c',w:9,c:false,s:80});D.line([[-40,-46],[40,-48]],{w:12,s:81});D.x.restore();}
 const ride=(d,o)=>C.rider(X(d),Y(d)-4,104,{...me,rot:-an,...o});
 if(i==0)ride(300+t*60,{ph:t*9,mouth:'smile'});
 if(i==1)ride(430+u*40,{ph:t*6,mouth:'open',tired:.4,stand:.3});
 if(i==2){const z=Math.sin(t*9)*.09;ride(470+u*8,{ph:t*2.6,mouth:'open',tired:.7,stand:.9,rot:-an+z});if(u>1.2)D.text('d-d-d-d-d',330,700,64,{col:R,rot:-.06,p:on(u,1.2,.4)});}
 if(i==3){C.guy(X(420+u*30),Y(420+u*30),96,{...me,step:t*5,mouth:'sad',rot:0,rh:[1.4,-2.9],nod:.15});C.bike(X(620+u*30),Y(620+u*30),84,{frame:K,rot:-an,s:60});if(u>1){D.text('just stretching',322,600,52,{p:on(u,1,.35)});D.text('my legs',322,672,52,{p:on(u,1.35,.3)});}}
 if(i==4){const f=ease((u-1.0)/1.6),d=mix(520,250,f);D.x.save();D.x.translate(X(d),Y(d)-10);D.x.rotate(-an);C.bike(230-f*60,6,74,{frame:K,s:60,rot:.35*f});C.guy(0,0,92,{...me,sit:true,mouth:'open',rh:[1.2,-2.9],lh:[-1.1,-.5]});D.x.restore();if(u>1)D.text('nope nope nope',330,640,54,{col:R,p:on(u,1,.5)});}
 if(i==5){C.guy(X(230),Y(230),84,{...me,sit:true,mouth:'open',nod:-.15});}
 if(i==6){ride(520,{ph:t*2,mouth:'open',tired:1,stand:.6});}
 const cd=i<3?930:i==6?240:980;C.cow(X(cd),Y(cd)+4,i==6?52:44,{s:88,flip:i!=6,nod:Math.sin(t*4)*.1});if(i>=3&&i<5&&u>.8){C.cup(X(cd)-70,Y(cd)-150,30,{s:300});}
});
