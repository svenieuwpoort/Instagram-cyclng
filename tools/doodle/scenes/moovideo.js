// The Weekly Moo als video: krant draait in beeld, camera loopt langs de stukjes. IMGS = 3 beelden van de pagina (moo.sh regelt dat)
// V = [vanaf seconde, x en y van het midden op de pagina, breedte die in beeld past, scheef]
window.MV=[[1.0,750,1060,1640,0],[3.7,520,1480,1010,-.012],[6.3,1243,1405,500,.02],[8.3,1243,1702,480,-.02],[10.1,310,1968,600,.018],[11.9,800,1968,440,-.018],[13.5,1231,1965,520,.02],[15.4]];
go(18.4,(t,D,C)=>{const x=D.x,R='#d5202a',P='#ff5fa2',Q=window.MOO,V=window.MV,im=window.IMGS[Math.floor(t*6)%window.IMGS.length],E=V[V.length-1][0];D.begin(t);
 // pagina neerleggen: punt (px,py) van de pagina komt op (sx,sy), s = schaal
 const leg=(px,py,s,rot,sx=540,sy=870)=>{x.save();x.translate(sx,sy);x.rotate(rot);x.scale(s,s);x.fillStyle='rgba(60,35,0,.28)';x.fillRect(-px+20,-py+24,1500,2120);x.drawImage(im,-px,-py,1500,2120);x.strokeStyle=D.K;x.lineWidth=7/Math.max(s,.4);x.strokeRect(-px,-py,1500,2120);x.restore();};
 if(t<1){C.logo(62,196,44);D.text('extra! extra!',540,400,150,{p:on(t,-.25,.35)});C.ground(1500);C.cow(540,1500,150,{s:88,nod:Math.sin(t*22)*.13});const q=Math.max(0,(t-.3)/.7),e=1-Math.pow(1-q,2.2);if(q>0)leg(750,1060,mix(.04,1080/1640,e),(1-e)*-13);return;}
 if(t<E){let i=V.findIndex((v,j)=>t>=v[0]&&t<V[j+1][0]);const a=V[Math.max(0,i-1)],b=V[i],e=i?ease((t-b[0])/.42):1,k=[1,2,4].map(n=>mix(a[n],b[n],e)),w=mix(a[3],b[3],e)*(1+(i?Math.sin(Math.PI*Math.min(1,(t-b[0])/.42))*.18:0)),duw=1+(t-b[0])*.012;leg(k[0],k[1],1080/w*duw,k[2]);return;}
 // eindvraag, krant ligt ernaast
 const u=t-E;C.logo(62,196,44);D.text(Q.ask[0],540,370,108,{p:on(u,-.05,.3)});D.text(Q.ask[1],540,505,108,{col:R,p:on(u,.25,.35)});C.ground(1500);const e=ease(u/.45);leg(750,1060,mix(.62,.375,e),mix(0,-.07,e),mix(540,320,e),mix(870,1010,e));C.guy(800,1500,112,{col:P,helmet:D.WH,belly:1,s:100,mouth:'open',flip:true,rh:[1.3,-3.3+Math.sin(t*5)*.12],lh:[-.7,-1.9]});C.cow(560,1590,66,{s:88,nod:Math.sin(t*5)*.1});if(u>.8)C.bub('cake',800,680,84,790,860,{s:51});
});
