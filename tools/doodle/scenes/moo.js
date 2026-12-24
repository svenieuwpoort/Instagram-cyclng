// The Weekly Moo: voorpagina van onze sensatiekrant (1500x2120). Inhoud komt uit editions/<datum>.js, zie README
// maken: sh moo.sh <editie> <map>
window.FOTO={// kant en klare foto's, vak van 960x532, grond op y=474
 winst(D,C,t,o={}){const K=D.K,W=D.WH,cs=o.fans||['#e8552d','#2f7fe0','#2FA84F','#ffb400'];C.fans(20,960,250,38,cs,t);D.line([[-10,318],[970,314]],{w:9,s:9});for(let j=0;j<8;j++)for(let k=0;k<2;k++)if((j+k)%2)D.shape([[780+k*40,482+j*8],[820+k*40,482+j*8],[820+k*40,490+j*8],[780+k*40,490+j*8]],{fill:K,solid:true,w:0,c:false,s:60+j});C.rider(500,476,66,{col:W,helmet:K,ph:.8,up:true,mouth:'open',s:280,...o.win});C.rider(190,470,58,{col:o.col2||'#e8552d',helmet:W,ph:2,stand:.6,mouth:'sad',s:300});C.cow(860,526,46,{s:88,flip:true});},
 modder(D,C,t,o={}){const W=D.WH;D.shape([[-20,474],[240,455],[500,476],[760,452],[980,470],[980,560],[-20,560]],{fill:'#8a5a34',solid:true,w:10,s:20});C.fans(20,960,250,34,o.fans||['#e8552d','#2f7fe0','#ffb400'],t);C.rider(470,470,66,{col:'#2f7fe0',helmet:W,ph:t*3,mouth:'open',stand:.5,s:280,...o.win});for(let j=0;j<16;j++)D.dot(180+D.h1(j)*420,250+D.h1(j*3)*230,5+D.h1(j*7)*8,'#6b4425');C.cow(850,522,50,{s:88,flip:true});}};
go(1,(t,D,C)=>{const K=D.K,W=D.WH,x=D.x,R='#d5202a',P='#ff5fa2',B='#1c4fb0',Y='#FFD21F',ME={col:P,helmet:W,belly:1},Q=window.MOO;D.begin(t+.01,'#f6f1e3');D.ink=K;
 const L=(s,a,b,z,o={})=>D.text(s,a,b,z,{al:'l',...o}),
 box=(a,b,c,d,fill,o={})=>D.shape([[a,b],[c,b-3],[c+2,d],[a-2,d+3]],{fill,solid:true,c:false,w:9,am:2.4,...o}),
 // regels die niemand leest
 blah=(a,b,w,n,q)=>{for(let j=0;j<n;j++){const e=j==n-1?.55:.92+D.h1(q+j)*.08,p=[];for(let i=0;i<=26;i++)p.push([a+w*e*i/26,b+j*25+(i%2?-4:4)*(.5+D.h1(q+j*31+i))]);D.line(p,{w:3.6,s:q+j,am:1.2,col:'#5a5348'});}},
 kop=(s,px,py)=>{const c=document.createElement('canvas'),I=Ink(c,Math.ceil(3.1*s),Math.ceil(3.3*s),3);I.x.translate(1.5*s,1.55*s);I.x.scale(s*.0031,s*.0031);vaart(I,{los:1,w:28,tong:0,stuur:1});x.drawImage(c,px-1.5*s,py-1.55*s,3.1*s,3.3*s);},
 // zo groot als past, in de breedte en in de hoogte
 maat=(s,zm)=>Math.min(zm,1360/D.wid(s,1));
 // titelbalk: de eerste o is de koe
 L(Q.date,52,72,34);D.text(Q.price||'free. cappuccino 4.50',1448,72,34,{al:'r'});box(40,96,1460,318,B,{w:11,s:3});
 {const a='the weekly m',b='o',z=1330/(D.wid(a,1)+D.wid(b,1)+1.5),y=207+z*.5,o={al:'l',col:W,w:z*.2,max:9999},X=84+D.wid(a,z);D.text(a,84,y,z,o);D.text(b,X+z*1.45,y,z,{...o,s:5});kop(z*.6,X+z*.74,207);}
 D.text(Q.slogan||"news for people who'd rather be riding",52,366,32,{al:'l',max:1000});D.text('@cyclng',1448,366,36,{al:'r',col:R});
 Q.teasers.forEach(([s,u],i)=>{const a=[40,516,996][i],b=[500,980,1460][i],m=i==1;box(a,382,b,498,m?R:Y,{s:10+i});D.text(s,(a+b)/2,439,46,{col:m?W:K,max:b-a-44});D.text(u,(a+b)/2,481,29,{col:m?W:K,max:b-a-44});});
 // de schreeuwkop: twee regels, samen tussen y 512 en 1122
 {const[a,b]=Q.head,ac=/[čšžéèêáóúíöüñ]/i,za=maat(a,195),zb=maat(b,300),ea=ac.test(a)?.3*za:0,eb=ac.test(b)?.3*zb:0,vrij=610-(za*1.12+zb*1.12+ea+eb),g=Math.max(-40,vrij/3),ya=520+g+ea+za*1.06,yb=ya+g+eb+zb*1.1;D.text(a,750,ya,za,{w:za*.21,max:9999});D.text(b,750,yb,zb,{col:R,w:zb*.2,max:9999});}
 L(Q.sub,52,1178,46,{max:1396});
 // de foto met onderschrift
 x.save();x.translate(40,1200);x.save();x.beginPath();x.rect(0,0,960,532);x.clip();x.fillStyle=Q.sky||'#bfe0f2';x.fillRect(0,0,960,532);Q.photo(D,C,t);x.restore();D.shape([[0,0],[960,-3],[962,532],[-2,535]],{w:10,c:false,s:21,am:2.4});x.restore();L(Q.caption,44,1776,32,{max:950});
 // rechterkolom: twee kleine schandalen
 const S=Q.story1;D.shape([[1030,1198],[1212,1192],[1216,1244],[1028,1248]],{fill:R,solid:true,c:false,w:0,s:30});D.text(S.tag||'exclusive',1122,1235,36,{col:W,max:166});L(S.l[0],1030,1322,60,{max:420});L(S.l[1],1030,1396,60,{max:420});L(S.sub,1030,1436,32,{col:R,max:420});
 if(S.draw)S.draw(D,C,t);else{C.bike(1200,1584,46,{frame:R,s:60});D.shape([[1330,1490],[1352,1462],[1446,1458],[1448,1518],[1354,1522]],{fill:Y,solid:true,c:false,w:7,s:61});D.text('5,900',1400,1504,32,{s:62,max:80});}
 D.line([[1026,1608],[1456,1604]],{w:7,s:31});const V=Q.story2;L(V.l[0],1030,1668,54,{max:420});L(V.l[1],1030,1748,62,{col:R,max:420});L(V.sub,1030,1792,32,{max:420});
 // onderkant: klein nieuws, het weer, advertentie
 D.line([[40,1818],[750,1812],[1460,1819]],{w:10,s:32});const Z=Q.small;L(Z.l[0],50,1882,50,{max:520});L(Z.l[1],50,1936,44,{max:520,col:R});blah(52,1968,250,5,400);if(Z.draw)Z.draw(D,C,t);else{C.guy(425,2078,23,{...ME,s:100,mouth:'open',rh:[1.35,-2.9]});C.cake(505,2074,32);}
 D.line([[600,1840],[596,2080]],{w:7,s:33});L('weather',630,1882,50);C.cloud(905,1956,56,{s:40});for(let j=0;j<3;j++)D.line([[646,1928+j*22],[700,1918+j*22],[760,1932+j*22],[800-j*20,1922+j*22]],{w:7,col:B,s:41+j});L(Q.weather[0],630,2020,36,{max:340});L(Q.weather[1],630,2068,36,{max:340,col:R});
 const A=Q.ad;box(1004,1844,1458,2080,Y,{s:50});D.text(A[0],1231,1914,48,{max:410});D.text(A[1],1231,1962,34,{max:410});D.text(A[2],1231,2018,42,{col:R,max:410});D.text(A[3],1231,2058,28,{max:410});
});
