// duel.js  vaste onderdelen voor het klimduel (elke maandag). const U=Duel(D,C,t,T,km) geeft titels, bergen, wegen en de twee banen onder elkaar.
// Alles wat de grond raakt heeft een snelheid: v in px/s. Trapritme = ph:t*v/s (s = wielstraal), dan rolt het wiel zonder te slippen. helling(...,v) laat ook gras en asfalt meeschuiven.
// v per beeld (v*factor/24) altijd onder de helft van de tussenafstand houden, anders lijken strepen en gras achteruit te lopen.
// Voorbeeld: scenes/galibier.js. Eerste versies los uitgeschreven in scenes/h2h.js en scenes/stelvio.js.
window.Duel=(D,C,t,T,kmu)=>{const W=D.WH,R='#d5202a',AS='#8f8a86';let i=T.findIndex((a,j)=>t>=a&&t<(T[j+1]||99));const u=t-T[i];
 const hm=k=>{const m=k/kmu*60;return Math.floor(m/60+1e-6)+':'+String(Math.floor(m%60+.001)).padStart(2,'0');},
 hd=(a,b,o={})=>{const v=u-(o.van||0);D.text(a,540,350,o.z||112,{s:i+3+(o.van?3:0),p:i?on(v,-.12,.26):1,max:930});if(b)D.text(b,540,466,o.z2||76,{col:R,s:i+11,p:i?on(v,.1,.3):1,max:930});},
 vlak=(y0,y1,c,s=2)=>D.shape([[-30,y0],[1110,y0-4],[1110,y1],[-30,y1+3]],{fill:c,solid:true,w:12,s,c:false}),
 berg=(X,Y0,s,c,sn=1,q=1)=>{D.shape([[X-s*1.1,Y0],[X-s*.45,Y0-s*.95],[X,Y0-s*1.5],[X+s*.5,Y0-s*.8],[X+s*1.15,Y0]],{fill:c,solid:true,w:7,col:'#4b4675',s:q,am:2,sh:Math.min(64,s*.2)});if(sn)D.shape([[X-s*.3,Y0-s*1.12],[X,Y0-s*1.5],[X+s*.28,Y0-s*1.1],[X+s*.08,Y0-s*1.2],[X-s*.08,Y0-s*1.02]],{fill:W,solid:true,w:6,col:'#4b4675',s:q+1,c:false,am:1.5});},
 // weg door (540,y) met helling h, gras eronder tot yb; geeft de hoogte van de weg op X
 helling=(y,h,yb,gr,s,V)=>{const f=X=>y-(X-540)*h;D.loop=V?t*V:null;D.shape([[-30,f(-30)-26],[540,f(540)-32],[1110,f(1110)-26],[1110,yb],[-30,yb]],{fill:gr,solid:true,w:11,s,c:false});D.shape([[-30,f(-30)-6],[1110,f(1110)-6],[1110,f(1110)+74],[-30,f(-30)+74]],{fill:AS,solid:true,w:11,s:s+1,c:false});D.loop=null;return f;},
 strepen=(f,v,s)=>{for(let j=0;j<4;j++){const a=1300-((t*v+j*400)%1600);D.line([[a,f(a)+38],[a+150,f(a+150)+36]],{w:12,s:s+j,col:W});}},
 gras=(g,v)=>{for(let j=0;j<6;j++){const a=1300-((t*v+j*290)%1740),b=g(a)+176+(j%3)*46;for(const[e,h]of[[-17,30],[1,44],[18,28]])D.line([[a,b],[a+e*.5,b-h*.55],[a+e,b-h]],{w:9,col:'#2f6b3a',s:120+j*3+e,am:1.5});if(j%2){D.line([[a+46,b],[a+45,b-26]],{w:6,col:'#2f6b3a',s:126+j,am:1});D.circ(a+45,b-34,12,{fill:j%4==1?W:'#ffd21f',solid:true,w:5,s:130+j,sh:0});}}},
 // twee banen: boven klim 1 (helling h1), onder klim 2 (h2). o: v snelheid, l1/l2 lucht, b1/b2 bergen, g1/g2 gras
 duo=(o)=>{const v=o.v||520;vlak(545,1020,o.l1||'#8fd0ee',2);C.cloud(1250-(t*40)%1500,612,58,{s:21});for(let j=0;j<5;j++){const a=1500-((t*v*.12+j*330)%1650);berg(a,1000,210+(j%2)*70,(o.b1||['#8a86b8','#a5a2c9'])[j%2],1,20+j*3);}
  const f=helling(940,o.h1||.08,1100,o.g1||'#8cc152',5,v);strepen(f,v,40);
  D.x.save();D.x.beginPath();D.x.rect(0,1040,1080,920);D.x.clip();vlak(1045,1960,o.l2||'#ffd9a0',3);for(let j=0;j<5;j++){const a=1500-((t*v*.12+j*330)%1650);berg(a,1640,330+(j%2)*90,(o.b2||['#7fb89a','#9acbb0'])[j%2],0,50+j*3);}
  const g=helling(1520,o.h2||.15,1980,o.g2||'#5aa45a',7,v);strepen(g,v,46);gras(g,v*1.25);D.x.restore();D.line([[-20,1046],[540,1041],[1100,1046]],{w:18,s:9});return[f,g];};
 return{i,u,hm,hd,vlak,berg,helling,strepen,gras,duo,AS,R,W};};
