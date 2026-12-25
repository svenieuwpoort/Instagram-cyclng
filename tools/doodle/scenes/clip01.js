// DE KOE KEURT JE FILMPJE, nr 1. Echte video van een kijker in een gat in het papier, stift eroverheen. Maken: sh clip.sh clip01 <video> <uit.mp4>
// KNIP 0-6.6 8.15-10.65 11.3-12.4 18.45-20.05 24.8-27.3
// Feiten: rugnummer 11 = Jonas Vingegaard (bikeraceinfo, startlijst Tour 2026); bolletjestrui in etappe 9 omdat Pogacar geel had, 28 om 19 punten (procyclinguk, cyclingstage); etappe 9 Malemort - Ussel, 12-7-2026
// Voorbijgangers krijgen een bord voor hun hoofd: grap en niemand herkenbaar in beeld. Geluid van de video zelf gaat eruit (muziek van de speaker = claim).
go(18.1,(t,D,C)=>{const K=D.K,W=D.WH,x=D.x,R='#d5202a',P='#ff5fa2',Y='#ffc400',T=[0,2.5,6.6,9.1,11.8,14.3];let i=T.findIndex((a,j)=>t>=a&&t<(T[j+1]||99));const u=t-T[i];D.begin(t);
 const hd=(a,b,o={})=>{D.text(a,540,352,o.z||112,{s:i,p:on(u,-.12,.26)});if(b)D.text(b,540,470,o.z2||76,{col:R,s:i+9,p:on(u,o.d||.2,.32)});},
 pad=(L,v)=>{if(v<L[0][0]||v>L[L.length-1][0])return null;const k=Math.max(1,L.findIndex(e=>e[0]>=v)),a=L[k-1],b=L[k],q=(v-a[0])/(b[0]-a[0]);return[mix(a[1],b[1],q),mix(a[2],b[2],q)];},
 bord=(tx,a)=>{const v=u-a;if(v<0)return;const e=v<.14?v/.14:1+Math.sin(Math.min(1,(v-.14)/.4)*9)*.06*(1-Math.min(1,(v-.14)/.4)),y=mix(1960,1488,e);D.line([[238,1860],[240,y]],{w:16,s:70,col:'#7a4a25'});C.sign(C.br(tx),240,y,104,{s:71,bg:W});},
 koe=(tx,a,o={})=>{const h=i==0?mix(1500,900,ease((u-.35)/.45)):900;C.cow(h,1810+Math.sin(t*7)*4,98,{s:88,flip:true,nod:Math.sin(t*(u>a?13:4))*(u>a?.16:.05)});if(tx&&u>a)C.bub(tx,o.x||760,o.y||1290,64,800,1420,{s:60+i});};
 C.logo(62,196,44);
 if(i<5){// het gat: begint groot, papier schuift dicht
  const e=i==0?ease((t-.1)/.6):1;gat(D,mix(-40,50,e),540,mix(1120,1030,e),mix(1980,1750,e),t);
  if(i==0&&t<.75||false)for(let j=0;j<6;j++)D.line([[mix(-40,50,e)-26-j*9,700+j*190],[mix(-40,50,e)-70-j*9,700+j*190]],{w:8,s:j});
  if(e>.95)for(const[X,Y0,a]of[[70,548,-.7],[1012,1740,-.7]]){const c=Math.cos(a),s=Math.sin(a),q=(p,r)=>[X+p*c-r*s,Y0+p*s+r*c];D.shape([q(-70,-22),q(70,-22),q(70,22),q(-70,22)],{fill:P,solid:true,w:8,s:X,c:false});}
  D.text('clip: sven',1022,196,42,{al:'r',s:77});}
 if(i==0&&t<1.05){// ik ren filmend door beeld
  const X=mix(-260,1420,t/.95);C.guy(X,1890-Math.abs(Math.sin(t*22))*26,168,{col:P,helmet:W,belly:1,s:400,step:t*22,mouth:'open',rh:[1.35,-4.3],lh:[-.9,-2.6]});D.shape([[X+196,1890-168*5.1],[X+262,1890-168*5.15],[X+268,1890-168*4.25],[X+202,1890-168*4.2]],{fill:K,solid:true,w:12,s:410,c:false});for(let j=0;j<4;j++)D.line([[X-190-j*30,1250+j*150],[X-420-j*30,1254+j*150]],{w:14,s:20+j,col:W});}
 if(i==0){hd('my tour 2026 clip','rated by a cow',{z:104,z2:84});koe(u>1.25?'show me':'',1.25);}
 if(i==1){hd('jonas vingegaard!','stage 9, malemort',{z:100});if(u>.25&&u<2.6)D.arrow([[930,690],[860,650],[mix(690,740,on(u,.3,2)),640]],{w:15,h:46,col:R,p:on(u,.25,.3)});koe('nice spots',1.0);bord('10/10',1.9);}
 if(i==2){hd('man walks in','of course he does');const m=pad([[.55,1130,610],[.667,1001,592],[.833,821,567],[1,690,577],[1.167,608,577],[1.333,559,572],[1.5,486,572],[1.667,418,572],[1.833,321,570],[2,224,606],[2.167,68,600],[2.3,-160,600]],u);koe('no spots',1.15);bord('1/10',1.5);if(m)C.sign('not jonas',Math.min(m[0],845),m[1]+8,66,{s:81,bg:Y});}
 if(i==3){hd('so i filmed this',u>1.1?'a wheel':'',{d:1.12,z2:96});if(u>1.1){const v=u-1.1,m=pad([[0,930,1010],[.15,811,1010],[.35,670,1000],[.55,515,990],[.75,365,956],[.95,277,873],[1.15,238,810],[1.35,219,835],[1.65,219,907]],v);if(m)D.circ(m[0],m[1],262,{w:18,col:R,s:62,p:on(v,.12,.3)});koe('one big spot',.75+1.1-.45);}else koe('',9);bord('9/10',2.0);}
 if(i==4){hd('back to jonas','too late',{z2:96,d:.55});const m=pad([[.5,1200,700],[.667,1025,694],[.833,967,660],[1,933,645],[1.167,875,596],[1.333,802,587],[1.5,729,572],[1.667,637,560],[1.833,525,556],[2,403,556],[2.167,204,556],[2.333,24,550],[2.45,-240,550]],u);koe('where spots',1.0);bord('0/10',1.45);if(m)C.sign('also not jonas',Math.min(m[0],738),m[1]+16,64,{s:82,bg:Y});}
 if(i==5){// eigen tekening: ik geef de koe bolletjes
  D.shape([[-30,560],[1110,555],[1110,1960],[-30,1960]],{fill:'#8fd0ee',solid:true,w:14,s:2,c:false});C.heuvel(1390,120,420,'#5aa45a',t*90,{s:7,stap:330});C.veld(1385,'#8cc152',{s:9});hd('your score?','type a number, 1 to 10',{z:128,z2:78});
  const n=1+u*3.4,k=Math.min(8,Math.floor(n)),PT=[[-1.35,-1.95],[-.8,-1.45],[-.55,-2.1],[-.05,-1.65],[.25,-2.15],[.6,-1.4],[.95,-1.95],[-1.3,-1.4],[.05,-1.2]][k],S=172,cx=528,cy=1560;C.cow(cx,cy,S,{s:88,stip:Math.min(9,n),nod:Math.sin(t*6)*.06});
  if(u<2.6){const px=cx+PT[0]*S,py=cy+PT[1]*S;C.guy(128,1600,104,{col:P,helmet:W,belly:1,s:400,mouth:'smile',rh:[(px-60-128)/104,(py+36-1600)/104]});D.line([[px-70,py+44],[px-8,py+4]],{w:36,s:500,c:false});D.line([[px-66,py+41],[px-26,py+15]],{w:22,s:501,c:false,col:R});}else C.guy(128,1600,104,{col:P,helmet:W,belly:1,s:400,mouth:'open',rh:[1.5,-4.5+Math.sin(t*12)*.25],lh:[-1.05,-4.6-Math.sin(t*12)*.25]});
  if(u>.5)C.bub('spots. finally',500,690,80,770,900,{s:66});}
});
