// Proefkaart voor het groeiplan (Sven 28-12-2026: "zorg dat onze content ook langzaam evolueert", "onze content moet herkenbaar blijven!!"). DATA='{"n":0}' t/m 3. Geen post.
go(4,(t,D,C)=>{const n=(window.DATA||{}).n||0,K=D.K,W=D.WH,x=D.x,P='#ff5fa2',R='#d5202a';D.begin(t);
 const kop=[['1928','geluid op de maat'],['wij, nu','kleur, camera, 24 beelden'],['stap 1','diepte in lagen'],['stap 3','licht en weer']][n],y=1480;
 const ik=o=>{C.rider(455,y+20,150,{col:P,helmet:W,belly:1,s:200,ph:t*11,rot:-.04+Math.sin(t*5)*.02,stand:.35,tired:.55,mouth:'tanden',...o});};
 const koe=o=>C.cow(900,y-26,72,{s:88,flip:true,nod:Math.sin(t*8)*.15,...o});
 if(n<2){D.cam(1.02,540,1230);C.land(t,520,{y,zon:890,wolk:n?200:0});koe();ik();C.zweet(t,455,y-500,120,3);D.uncam();}
 else{const av=n==3,L=Diep(D,C,t,520,av?{y,z:1.16,lucht:'#ffb36b',gloed:'#ffe7a0',zon:830,zonY:770,zonR:78,zonKleur:'#fff0a8',berg1:'#c79ac0',berg2:'#a06fa8',ver:'#6a3f78',heuvel1:'#c9a35e',boom1:'#9c7a4a',veld:'#7d8f43',bomen:'#4f6b33',weg:'#8a6f78',voor:'#2c2440',nevel:.42}:{y,z:1.16,zon:890});
  L.achter();if(av){x.save();x.filter='blur(3px)';x.fillStyle='rgba(48,22,66,.42)';for(const[a,b,w,h]of[[250,y+62,400,30],[800,y+4,200,17]]){x.beginPath();x.ellipse(a,b,w,h,-.03,0,7);x.fill();}x.restore();}
  koe(av?{schaduw:0}:{});ik(av?{schaduw:0}:{});C.zweet(t,455,y-500,120,3);
  if(av){x.save();x.beginPath();x.rect(-20,560,1120,1400);x.clip();x.globalCompositeOperation='multiply';let g=x.createRadialGradient(830,770,60,700,1000,1150);g.addColorStop(0,'rgba(255,250,215,.0)');g.addColorStop(.45,'rgba(255,205,150,.35)');g.addColorStop(1,'rgba(96,52,120,.62)');x.fillStyle=g;x.fillRect(-20,560,1120,1400);x.globalCompositeOperation='screen';g=x.createRadialGradient(830,770,10,830,770,520);g.addColorStop(0,'rgba(255,240,180,.75)');g.addColorStop(1,'rgba(255,200,120,0)');x.fillStyle=g;x.fillRect(-20,560,1120,1400);x.restore();}
  L.voor();D.line([[-30,560],[540,541],[1110,560]],{w:12,s:2,c:false,am:2});}
 D.text(kop[0],540,395,150,{s:5,max:900});D.text(kop[1],540,508,74,{col:R,s:12,max:900});C.logo(62,196,44);
 if(!n){const c=x.canvas,q=document.createElement('canvas');q.width=c.width;q.height=c.height;q.getContext('2d').drawImage(c,0,0);x.save();x.setTransform(1,0,0,1,0,0);x.filter='grayscale(1) contrast(1.15) brightness(1.04)';x.drawImage(q,0,0);x.filter='none';const g=x.createRadialGradient(540,1000,500,540,1000,1250);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.45)');x.fillStyle=g;x.fillRect(0,0,c.width,c.height);for(let j=0;j<60;j++){x.fillStyle=j%3?'rgba(255,255,255,.35)':'rgba(0,0,0,.3)';x.fillRect((j*397)%1080,(j*733)%1920,j%7?3:2,j%7?3:900*((j*31)%10)/10);}x.restore();}
});
