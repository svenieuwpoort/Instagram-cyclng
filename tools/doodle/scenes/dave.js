// Proef 3: echte 3D-ruimte met echt licht, getekend met de stift (ruimte.js). Verhaal: Dave zei dat het vlak was. Eerst opzij, dan draait de camera achter 'me' langs en zie je de klim, dan het gezicht van 'me' in de avondzon.
// 12 haarspeldbochten zijn echt getekend (N=12), dus de tekst klopt. Figuren bewegen 12 keer per seconde, de camera 24 keer: dat geeft het handgemaakte gevoel.
// T1 = klap, TR = zijn gezicht, T2 = avond, T3 = eindvraag, EI = camera zwaait terug naar beeld 1. Dezelfde tijden staan in sound/dave_sound.py.
const T1=4.15,TR=6.5,T2=7.7,T3=9.9,LEN=12.1,EI=LEN-.44;
go(LEN,(t,D,C)=>{const T=Ruimte(D,C),x=D.x,K=D.K,W=D.WH,R='#d5202a',avond=t>=T2,voor=t>=TR,schrikbeeld=voor&&!avond,LB=avond?'#ffc48a':'#bfe6f7',tq=Math.floor(t*12+1e-6)/12,E=k=>{k=D.cl(k);return k*k*(3-2*k);},m=(a,b,k)=>a+(b-a)*k,h=D.h1,N=12,X0=72-t*.6,weg=t<T1?13*t:!avond?13*T1+2.6*(t-T1):80+6.5*(t-T2);D.begin(t);
 // ---- camera ----
 const A={th:-4,d:11.5,h:3.3,look:[.3,3.3,0],f:1480,cy:1130},B={th:80,d:21,h:7.4,look:[7.5,5.0,-.4],f:1120,cy:1215};let c;
 if(!avond){const k=E((t-1.5)/2.3),z=E((t-T1+.05)/.4),q=Math.max(0,t-T1-.4);// bij de klap: camera naar achteren en inzoomen tegelijk, dan springt de berg naar je toe
  c={th:m(A.th+t*1.6,B.th,k),d:m(A.d,m(12.5,B.d,z),k)-q*.45,h:m(A.h,m(6.3,B.h,z),k),look:A.look.map((a,i)=>m(a,B.look[i],k)),f:m(A.f,m(690,B.f,z),k),cy:m(A.cy,B.cy,k)};}
 else{const k=E((t-T2)/4.2),u=E((t-EI)/(LEN-EI));c={th:-64-k*6,d:m(8.7,7.7,k),h:m(4.6,4.2,k),look:[.4,4.0,-1.05],f:1330,cy:1085};
  for(const s of['th','d','h','f','cy'])c[s]=m(c[s],A[s],u);c.look=c.look.map((a,i)=>m(a,A.look[i],u));}
 if(schrikbeeld)c={th:-66,d:7.6-(t-TR)*.5,h:4.5,look:[.75,4.75,-.35],f:1560,cy:1130};// zijn gezicht als hij het ziet
 c.cy+=D.vn(t*.9,3)*5+(t>T1?Math.sin((t-T1)*62)*16*Math.exp(-(t-T1)*8):0);c.th+=D.vn(t*.7,8)*.35; // heel licht uit de hand gefilmd
 D.cam(1,540,1230,0,0,560);T.zon(avond?{L:[-.77,.34,.37],licht:'#ffe7a0',donker:'#9a4a8a',kl:.7,kd:.13,km:1,vloer:.3}:schrikbeeld?{L:[.15,.8,.6],licht:'#fff1b8',donker:'#33257a',kl:.36,kd:.24,km:.86,vloer:.28}:{L:[-.2,.84,.5],licht:'#fff1b8',donker:'#33257a',kl:.36,kd:.28,km:.82,vloer:.28});T.camera(c);const hy=T.horizon();
 // ---- lucht in stiftbanen ----
 const lucht=avond?['#8d74c4','#c97fb4','#f29a86','#ffb876','#ffd591']:['#74bfec','#8fceef','#a9dbf3','#c3e7f7'],y0=540,bh=(hy-y0)/lucht.length;
 lucht.forEach((kl,i)=>{const y=y0+i*bh,P=[];for(let j=0;j<=8;j++)P.push([-60+j*150,i?y+D.vn(j*.9+i*4,5)*26:y-10]);D.shape([...P,[1160,1980],[-60,1980]],{fill:kl,solid:true,w:0,s:2+i,sh:.01,c:false,ang:.02,hk:0});});
 if(avond){const P=[150*Math.cos(3.28),47,150*Math.sin(3.28)],q=T.p(P);x.save();x.globalAlpha=.2;for(const r of[250,180,120])D.circ(...q,r,{fill:'#fff0b0',solid:true,w:0,s:12+r,sh:0});x.restore();for(let i=0;i<14;i++){const a=i/14*6.283+t*.05;D.line([[q[0]+Math.cos(a)*92,q[1]+Math.sin(a)*92],[q[0]+Math.cos(a)*(122+i%2*22),q[1]+Math.sin(a)*(122+i%2*22)]],{w:9,col:'#fff3c4',s:940+i,am:1.5});}D.circ(...q,70,{fill:'#fff3c4',solid:true,w:0,s:14,sh:0});}
 for(const[a,y,S,q]of[...(avond?[]:[[194,58,5,8]]),[-100,46,11,1],[-60,38,9,2],[-130,42,12,3],[-18,56,9,4],[36,50,11,5],[165,44,11,6],[216,44,8,7]])T.wolk(a+t*.8,150,y,S,q*20,avond?'#ffe3cf':W);
 for(let j=0;j<20;j++)T.berg(j*18+7,140,-2,24+h(j*3.1)*16,avond?(j%2?'#a184c0':'#b592c6'):j%2?'#a5a2c9':'#b7b3d6',{s:300+j*3,w:4,lijn:avond?'#7d5d9e':'#7a75a8'});
 const nevel=(y1,y2,kl,a)=>{const g=x.createLinearGradient(0,y1,0,y2);g.addColorStop(0,kl+'00');g.addColorStop(1,kl+Math.round(a*255).toString(16).padStart(2,'0'));x.fillStyle=g;x.fillRect(-20,y1,1120,y2-y1);};
 nevel(hy-230,hy,avond?'#ffd9a0':'#e6f5f8',.75);
 for(let j=0;j<16;j++){const az=j*22.5+3;if(!avond&&Math.abs(((az+180)%360)-180)<26)continue;T.berg(az,105,-1,10+h(j*7.7)*7,avond?(j%2?'#8f9a6a':'#a3a46e'):j%2?'#79bf7a':'#8ccb86',{s:400+j,sn:0,w:5,lijn:avond?'#6a5a5e':'#3f7d55'});}
 nevel(hy-90,hy,avond?'#ffcf90':'#dff2ea',.5);
 // ---- grond, akkers en weg ----
 const gras=avond?'#7f9a4c':'#62ad57',lus=(j,L,g,f=.45)=>((j*g-weg)%L+L)%L-L*f;
 D.shape([[-40,hy],[540,hy-2],[1120,hy],[1120,1990],[-40,1990]],{fill:gras,solid:true,w:7,s:25,c:false,sh:.01,ang:.01,hk:0});
 for(let j=0;j<22;j++){const zij=j%2?1:-1,a=lus(j,264,12),b=avond?a+22:Math.min(X0-6,a+22),z0=(17+h(j*1.9)*8)*zij,z1=z0+(26+h(j*4.1)*20)*zij;if(b<a+3)continue;T.vlak([[a,0,z0],[b,0,z0+3*zij],[b-2,0,z1],[a+2,0,z1]],T.hx(['#d8bf4a','#4f9b55','#8cc463','#c6d06a','#3f8a50','#e0c85c'][j%6],avond?'#e09a50':'#ffffff',avond?.3:.05),{s:1200+j,w:Math.max(0,3),sh:.01,col:'#3f7d45'});}
 // lichte banen in het gras, net gemaaid
 for(let j=0;j<16;j++){const a=lus(j,128,8);if(!avond&&a>X0-12)continue;for(const zij of[-1,1])T.vlak([[a,0,3.4*zij],[a+4,0,3.4*zij],[a+5.5,0,17*zij],[a+1.5,0,17*zij]],avond?'#8aa552':'#6fb861',{s:1300+j,sh:.01});}
 for(const z of[-2.95,2.95])T.vlak([[-600,0,z-.5],[avond?600:X0,0,z-.5],[avond?600:X0,0,z+.5],[-600,0,z+.5]],avond?'#c79a6a':'#cdb98a',{s:24+z,sh:.01});
 const weg1=avond?600:X0;T.vlak([[-600,0,-2.6],[weg1,0,-2.6],[weg1,0,2.6],[-600,0,2.6]],avond?'#8c7a86':'#98928d',{s:26,sh:0});
 for(let j=0;j<15;j++){const z=-2.4+j*.33+h(j)*.1,a=-30+h(j*3.1)*26,b=a+60+h(j*1.9)*60;T.vlak([[a,.004,z],[Math.min(b,weg1),.004,z],[Math.min(b,weg1),.004,z+.12+h(j*7)*.16],[a,.004,z+.12+h(j*7)*.16]],j%2?'rgba(255,255,255,.07)':'rgba(15,5,40,.06)',{s:1380+j,sh:0});}// stiftstrepen lopen met de weg mee
 for(let j=0;j<9;j++){const a=lus(j,126,14),z=(h(j*2.7)-.5)*2.6;if(a<weg1-6)T.vlak([[a,.005,z-.9],[a+4+h(j)*4,.005,z-.8],[a+4+h(j)*4,.005,z+.8],[a,.005,z+.9]],avond?'#7b6a78':'#86807c',{s:1400+j,sh:0});}
 for(const z of[-2.32,2.32])T.vlak([[-600,.01,z-.05],[weg1,.01,z-.05],[weg1,.01,z+.05],[-600,.01,z+.05]],'#f3eee2',{s:44+z,sh:0});
 for(const z of[-2.6,2.6]){T.verlijn([0,0,z],[weg1,0,z],{w:.1,s:27+z});T.verlijn([0,0,z],[-600,0,z],{w:.1,s:37+z});}
 for(let j=0;j<14;j++){const a=lus(j,112,8,.5),z=(h(j*3.3)-.5)*4;if(a<weg1-4)T.lijn([[a,.01,z],[a+.7,.01,z+.25],[a+1.3,.01,z-.1],[a+2.1,.01,z+.2]],{w:.035,s:1450+j,col:'#5d5753',min:2});}
 for(let j=0;j<18;j++){const a=lus(j,108,6);if(a<weg1-4)T.vlak([[a,.01,-.09],[a+2.6,.01,-.09],[a+2.6,.01,.09],[a,.01,.09]],W,{s:60+j});}
 // stof: korrels in het asfalt en sprietjes langs de berm, elk een eigen stiftstreek
 for(let j=0;j<420;j++){const a=lus(j,64,.1524*7,.3),z=(h(j*7.3)-.5)*5,P=[a,.01,z],Zt=T.Z(P);if(Zt<2||Zt>30||a>weg1-4)continue;const q=T.p(P),r=T.sc(P)*(.018+.022*h(j*2.9));if(q[0]<0||q[0]>1080||q[1]>1930)continue;x.fillStyle=j%3?'rgba(40,30,50,.28)':'rgba(255,250,240,.34)';x.beginPath();x.ellipse(q[0],q[1],Math.max(1.4,r*1.5),Math.max(1,r*.7),0,0,7);x.fill();}
 x.lineCap='round';for(let j=0;j<300;j++){const zij=j%2?1:-1,a=lus(j,75,.25*7,.35),P=[a,0,zij*(3.35+h(j*5.7)*(j%3?.5:9))],Zt=T.Z(P);if(Zt<3||Zt>42||(!avond&&a>X0-4))continue;const q=T.p(P),r=T.sc(P)*(.22+.2*h(j));if(q[0]<-20||q[0]>1100||q[1]>1960)continue;x.strokeStyle=avond?(j%4?'#66803f':'#c9b765'):(j%4?'#3f8f45':'#a4d873');x.lineWidth=Math.max(1.6,r*.16);x.beginPath();for(const u of[-.4,0,.45]){x.moveTo(q[0]+u*r*.6,q[1]);x.lineTo(q[0]+u*r*1.3,q[1]-r*(1-Math.abs(u)*.6));}x.stroke();}
 // ---- de klim ----
 const vl=(a,b)=>[X0+36*b,53*b,a*50*(1-b)+Math.sin(b*9)*1.5];
 if(!avond&&T.Z(vl(0,.5))>30){const g1=T.tint('#74bb6c'),g2=T.tint('#8a86b8');
  T.vlak([vl(-1.15,0),vl(-1,.3),vl(-1.35,.55),vl(-.5,.86),vl(0,1),vl(.6,.84),vl(1.5,.5),vl(1,.25),vl(1.15,0)],g1.b,{w:8,s:500,sh:.01,ang:1.25,hk:0,bin:()=>{const pp=P=>P.map(([a,b])=>vl(-a,b));T.vul3(pp([[.1,1],[.45,.8],[.3,.6],[.62,.4],[.5,.2],[.75,-.05],[1.8,-.05],[1.8,.9]]),g1.h,1);T.vul3(pp([[.9,.75],[.8,.5],[1.0,.3],[.92,-.05],[2,-.05],[2,.8]]),g1.d,2);T.vul3(pp([[-1.5,.6],[-1.05,.34],[-1.2,-.05],[-.86,-.05],[-.8,.3],[-.98,.56],[-.4,.86],[-.6,.9]]),g1.l,3);}});
  T.vlak([vl(-1.32,.56),vl(-.5,.86),vl(0,1),vl(.6,.84),vl(1.38,.54),vl(.7,.62),vl(.2,.56),vl(-.3,.64),vl(-.8,.57)],g2.b,{w:6,s:503,sh:.01,bin:()=>{const pp=P=>P.map(([a,b])=>vl(-a,b));T.vul3(pp([[0,1.02],[.1,.86],[.5,.7],[.35,.55],[1.6,.5],[1,.9]]),g2.d,4);T.vul3(pp([[-1.4,.56],[-.5,.88],[0,1.02],[-.18,.88],[-.6,.74],[-.9,.6]]),g2.l,5);}});
  T.vlak([vl(-.62,.84),vl(0,1),vl(.7,.83),vl(.25,.87),vl(0,.82),vl(-.3,.88)],W,{w:6,s:505,sh:.01,bin:()=>T.vul3([[0,1.02],[-.12,.8],[-.9,.8]].map(([a,b])=>vl(a,b)),T.tint(W).d,6)});
  for(let j=0;j<9;j++){const b=.1+h(j*5.3)*.62,a=(j%2?1:-1)*(.5+h(j*2.1)*.35)*(1-b*.5),q=T.p(vl(a,b)),r=7+h(j)*9;D.shape([[q[0]-r*1.5,q[1]],[q[0]-r,q[1]-r],[q[0]+r*.2,q[1]-r*1.35],[q[0]+r*1.2,q[1]-r*.7],[q[0]+r*1.5,q[1]]],{fill:'#b9b4c4',solid:true,w:4,s:780+j,c:false,am:.8,sh:.01,bin:()=>T.vul([[q[0]-r*2,q[1]+4],[q[0]-r*.6,q[1]-r*1.5],[q[0]+r*.1,q[1]+4]],'#8f89a6',j)});}
  for(let j=0;j<46;j++){const cl_=j%5,b=.02+h((j-cl_)*3.7)*.5+cl_*.012,a=(h((j-cl_)*1.3)-.5)*1.7+(cl_%2?1:-1)*cl_*.03;if(Math.abs(a)<.56-b*.2)continue;T.boom(vl(a,b),3.4+h(j)*1.5,['#2f8a4f','#3f9a58'][j%2],800+j*10);}
  const Q=[vl(0,-.01)];for(let i=0;i<N;i++){const b=.05+i*.074;Q.push(vl((i%2?-.46:.46)*(1-b*.15),b),vl((i%2?-.46:.46)*(1-b*.15),b+.02));}Q.push(vl(0,.97));const S=Q.map(T.p),g=D.cl((t-T1-.2)/.9);
  if(g>0){D.line(S.map(a=>[a[0]+5,a[1]+13]),{w:19,s:510,c:false,am:1.5,p:g,col:'rgba(30,14,80,.3)'});D.line(S,{w:24,s:510,c:false,am:1.5,p:g});D.line(S,{w:14,s:510,c:false,am:1.5,p:g,col:'#d8d2ca'});}
  if(g>=1)for(let j=0;j<9;j++){if(j>=(t-T1-1.1)*18)break;const u=((tq*.045+j/9)%1)*(S.length-2),i=Math.floor(u),k=u-i;D.circ(m(S[i][0],S[i+1][0],k),m(S[i][1],S[i+1][1],k)-9,11,{fill:[R,'#2f7fe0','#ffd21f','#ff6b35'][j%4],solid:true,w:4,s:520+j,am:.5,sh:0});}
  // eigen onweerswolk boven de top
  const wk=E((t-T1-.5)/.5);if(wk>0){const q=T.p(vl(-.02,1.03)),X=q[0]+(1-wk)*420,Y=q[1]-4;for(let j=0;j<7;j++){const u=(tq*1.7+j*.37)%1;D.line([[X-78+j*26-u*10,Y+16+u*60],[X-82+j*26-u*10,Y+32+u*60]],{w:5,col:'#2f7fe0',s:560+j,am:.6});}const z=62;x.fillStyle=K;const Bw=[[-1.1,-.1,.62],[-.35,-.5,.8],[.6,-.42,.76],[1.25,-.05,.56],[.1,0,.62]];for(const[u,v,r]of Bw){x.beginPath();x.arc(X+u*z,Y+v*z,r*z+7,0,7);x.fill();}Bw.forEach(([u,v,r],i)=>D.circ(X+u*z,Y+v*z,r*z,{fill:'#8a86a0',solid:true,w:0,s:570+i,sh:.01,am:1,bin:()=>T.belicht([[[X+u*z,Y+v*z],r*z*1.03]],'#8a86a0',570+i)}));}}
 // schaduwen van wolken glijden over het land
 x.save();for(let j=0;j<4;j++){const a=lus(j,160,40),z=(j%2?1:-1)*(12+j*6);T.vlak([...Array(16).keys()].map(i=>[a+15*Math.cos(i*Math.PI/8)*(1+.2*h(i+j)),.02,z+8*Math.sin(i*Math.PI/8)]),'rgba(28,20,90,.12)',{s:1600+j,sh:0});}x.restore();
 // ---- alles op volgorde van ver naar dichtbij; eerst alle schaduwen op de grond ----
 const pz=avond?-4.8:-3.7,O=[],ph=avond?tq*6:tq<T1?tq*10:41.5+Math.max(0,tq-T1-.8)*2.2,Hp=t-T1,hop=Hp>0&&Hp<.45?Math.sin(Hp/.45*Math.PI)*1.25:0;
 const bk=(kl)=>T.hx(kl,avond?'#d98a4a':'#ffffff',avond?.28:.0);
 for(let j=0;j<34;j++){const z=(j%2?1:-1)*(9+h(j*2.3)*24),a=lus(j,120,3.53),P=[a,0,z],Zt=T.Z(P);if((!avond&&a>X0-6)||Zt<8)continue;const hg=3.6+h(j*5)*2.4;if(Zt<60)T.werp([[[a,.3,z],1],[[a,hg*.45,z],1.0],[[a,hg,z],.15]]);const ver=T.hx(bk(j%3==0?'#58a94a':['#1f8a4c','#2f9d58','#17753f'][j%3]),LB,D.cl((Zt-25)/110)*.7);O.push([Zt,()=>j%3==0?T.bol(P,hg*.95,ver,600+j*9):T.boom(P,hg,ver,600+j*9)]);}
 for(let j=0;j<24;j++){const a=avond?lus(j,120,5):lus(j,240,10,.4417);if((!avond&&a>X0-3)||T.Z([a,0,pz])<2)continue;T.werp([[[a,.05,pz],.12],[[a,1.25,pz],.12]]);O.push([T.Z([a,0,pz]),()=>{T.lijn([[a,0,pz],[a,1.25,pz]],{w:.34,s:640+j});T.lijn([[a,.1,pz],[a,1.15,pz]],{w:.2,s:640+j,col:W,min:2});T.lijn([[a,.85,pz],[a,1.0,pz]],{w:.2,s:640+j,col:R,min:2});}]);}
 for(let j=0;j<7;j++){const z=(j%2?1:-1)*(13+h(j*6.1)*9),a=lus(j,140,20),P=[a,0,z],Zt=T.Z(P);if((!avond&&a>X0-8)||Zt<9)continue;T.werp([[[a,1,z],1.2]]);O.push([Zt,()=>T.baal(P,1.25,1000+j*5)]);}
 for(let j=0;j<30;j++){const a=lus(j,120,4),z=8.6,P=[a,0,z];if((!avond&&a>X0-6)||T.Z(P)<3||T.Z(P)>75||voor)continue;T.werp([[[a,.1,z],.14],[[a,1.5,z],.14]]);const g=t<2.2?0:1;if(!g)continue;O.push([T.Z(P)+.3,()=>{for(const y of[.75,1.3]){const A=[a,y,z],B=[a+4,y+.04,z];T.lijn([A,B],{w:.26,s:1700+j+y,dik:22});T.lijn([A,B],{w:.15,s:1700+j+y,col:'#c99a63',dik:13,min:1.5});}T.lijn([[a,0,z],[a,1.65,z]],{w:.36,s:1740+j,dik:30});T.lijn([[a,.1,z],[a,1.58,z]],{w:.22,s:1740+j,col:'#b07f4a',dik:19,min:2});}]);}
 if(!avond)for(let j=0;j<64;j++){const a=lus(j,128,2,schrikbeeld?.62:.4),z=schrikbeeld?-(8+(j%4)*1.9+h(j*3.3)*.7):10+(j%4)*1.7+h(j*3.3)*.7,P=[a,0,z],Zt=T.Z(P);if(a>X0-6||Zt<7||Zt>60||t<2.2)continue;O.push([Zt,()=>T.zonnebloem(P,2+h(j)*.5,1900+j*5)]);}
 // dorpje met een kerk
 const dorp=(a,z,sch)=>{if(!avond&&a>X0-4)return;for(const[i,[u,w,b,hh,d,kl,dk]]of[[-9,2,2.4,2.6,2,'#f3e3c4','#c8553d'],[-3.5,-3,2.2,3,2,'#fffdf6','#b8472f'],[2.5,1.5,2.6,2.5,2.1,'#f0d3a8','#c8553d'],[8,-2,2.3,2.8,2,'#fffdf6','#a8402c']].entries()){const P=[a+u*sch,0,z+w];if(T.Z(P)<9)continue;T.werp([[[P[0]-b,1,P[2]],.9],[[P[0]+b,hh,P[2]],.9]]);O.push([T.Z(P),()=>T.doos(P,b,hh,d,bk(kl),{h:.7,col:bk(dk)},1100+i*20)]);}const P=[a,0,z-5];if(T.Z(P)>9){T.werp([[[a,1,z-5],1.2],[[a,9,z-5],1]]);O.push([T.Z(P),()=>{T.doos(P,1.3,7,1.3,bk('#f3e3c4'),{punt:.75,col:bk('#5d6a9a')},1190);}]);}};
 if(!avond){dorp(24-weg,-38,1);dorp(13*T1+46-weg,-21,.9);}else dorp(-52,-26,1);
 for(let j=0;j<110;j++){const z=(j%2?1:-1)*(3.6+h(j*1.7)*(j%5?7:14)),a=lus(j,92,2.01),Zt=T.Z([a,0,z]);if(Zt<(t<2.6?8.5:4.5)||Zt>38)continue;O.push([Zt,()=>{const kl=j%4?(avond?'#4f6a35':'#2f7a3f'):(avond?'#b9b45a':'#9fd06a');for(const[u,y]of[[-.28,.5],[0,.75],[.3,.45]])T.lijn([[a+u*.6,0,z],[a+u*.8,y*.6,z],[a+u,y,z]],{w:.08,s:700+j*3+u,col:kl,c:true,dik:16});if(j%3==0){const q=T.p([a+.05,.95,z]),r=T.sc([a,.9,z])*.19,kf=[W,'#ffd21f','#ff7fb3','#e5484d'][j%4];D.circ(...q,r,{fill:kf,solid:true,w:Math.max(2.5,r*.26),s:760+j,sh:.01,am:.8,bin:r>7?()=>T.belicht([[q,r]],kf,j):null});}}]);}
 // bord van Dave springt uit het gras, na de klim
 {const u=t-T1-1.15,P=[13*T1-weg+11.5,0,5.0];if(!voor&&u>0){const op=u<.16?u/.16*1.18:1+.18*Math.exp(-(u-.16)*9)*Math.cos((u-.16)*26);T.werp([[[P[0],.4,P[2]-1.6],.3],[[P[0],2.6*op,P[2]-1.6],.2],[[P[0],2.6*op,P[2]+1.6],.2],[[P[0],.4,P[2]+1.6],.3]]);O.push([T.Z(P),()=>T.bord(P,4.4,2.6,[{t:'ha ha'},{t:'- dave',col:R}],1800,op)]);}}
 // ---- 'me' en de koe ----
 const naarKoe=E((t-T2-1.35)/.2)*(1-E((t-T2-2.3)/.22)),oogKoe=E((t-T2-1.15)/.1)*(1-E((t-T2-2.2)/.1)),knip=[T2+.5,T3-.12,T3+1.5].some(a=>t>a&&t<a+.1)?1:0,hurk=(t>T1-.16&&t<T1)||(t>T1+.45&&t<T1+.6)?1:0,sr=t-TR,ziet=E((sr-.36)/.08),zucht=E((sr-.6)/.12),terug=E((t-EI)/(LEN-EI)),mompel=t>T3+.72&&t<T3+1.12;
 const me=voor&&!avond?{s:200,ph,belly:1,stand:0,schrik:1,leun:0,tired:.1,ogenop:1,nek:.02+.05*zucht,draai:.42+.12*ziet,mond:zucht>.3?'plat':'o',hap:1-.4*ziet,oog:1.15-.12*zucht,kijk:[-.62*ziet,-.75*(1-ziet)+.15],pupil:.66+.34*ziet,lid:.48*zucht,brauw:-.55+.75*zucht,brauwh:.1-.1*zucht}:
 {s:200,ph,belly:1,stand:avond?.25:0,schrik:t>T1,leun:Math.sin(ph)*(avond?.015:.02),
  tired:avond?.5:.12+hurk*.5,nek:avond?-.2:t>T1-.05?-.35*E((t-T1+.05)/.25)+hurk*.2:hurk*.25,draai:avond?(.42-1.5*naarKoe)*(1-terug):1.0*E((t-T1-1.4)/.17)*(1-E((t-TR+.27)/.17)),
  mond:!avond?(t>T1?'o':'lach'):mompel?(tq*12%2<1?'o':'plat'):t>T3+.15?'scheef':t>T2+1.5?'plat':0,hap:avond?.4:1,
  oog:avond?1:1.12,kijk:avond?[oogKoe*.55-(t>T3?0:.05),oogKoe*.25]:[.1,-.45],pupil:avond?1:.62,
  lid:avond?(knip?.98:t>T3+.15?[.46,.1]:t>T2+1.5?.42:.16):0,brauw:avond?(t>T3+.15?.1:t>T2+1.5?.35:.8):-.7,brauwh:avond?(t>T3+.15?[-.03,t>T3+.72?.26:.14]:-.02):.13};
 const ik=[0,hop-hurk*.12,0];T.renner(ik,{...me,sw:1});
 let ko=null;if(t<4.1){const a=Math.min(Math.max(3.9,8.5-t*4),3.9-(t-2.0)*6.2);ko=[[a,0,-9],.95,{s:88,gal:tq*11,nod:Math.sin(tq*11)*.1}];}if(avond){const a=m(-26,-1.15,E((t-T2-.1)/1.4))+terug*5.5;ko=[[a,Math.abs(Math.sin(tq*6.5))*.12,-2.75],.92,{s:88,gal:tq*13,nod:Math.sin(tq*13)*.08}];}
 if(ko){T.koe(ko[0],ko[1],{...ko[2],sw:1});O.push([T.Z(ko[0]),()=>T.koe(...ko)]);}
 T.schaduwen();
 // warme avondgloed over het landschap, daarna pas de figuren
 O.push([T.Z([0,0,0]),()=>T.renner(ik,me)]);O.sort((a,b)=>b[0]-a[0]).forEach(a=>a[1]());
 if(avond){const a=T.p([.9,5.9,.5]);C.zweet(tq,a[0]-92,a[1]+110,84,3);}
 // bloemen vlak voor de lens, onscherp, alleen onderin
 const lens=(a,y,k,kl,b1)=>{x.strokeStyle=kl;x.lineCap='round';x.lineWidth=20;for(const[u,f]of[[-70,.72],[-10,1],[58,.8],[105,.55]]){x.beginPath();x.moveTo(a+u*.6,y);x.quadraticCurveTo(a+u*.8,y-k*f*.6,a+u*1.15,y-k*f);x.stroke();}for(const[u,f,r,c]of[[-12,1.05,40,b1[0]],[70,.84,29,b1[1]]]){x.fillStyle=c;x.beginPath();x.arc(a+u,y-k*f,r,0,7);x.fill();}};
 x.save();x.filter='blur(10px)';
 if(t<2.6){const vb=Math.max(0,1-Math.max(0,t-1.6)/.9);for(let j=0;j<6;j++){const a=((j*330-t*900)%1980+1980)%1980-420;lens(a,2010+(1-vb)*420,290,'#1f5a35',[['#ff5fa2',W],['#ffd21f','#ff7fb3'],[W,'#ffd21f']][j%3]);}}
 if(avond)for(const[a,k,c]of[[1040,330,['#ff8fb0','#ffd98a']],[880,220,['#ffd98a','#ff8fb0']],[-10,250,['#ffd98a','#fff0d0']]])lens(a+D.vn(t*.8,a)*14,2010,k,'#33452a',c);
 x.restore();
 // rand iets donkerder, zodat je naar het midden kijkt
 {const g=x.createRadialGradient(540,1180,520,540,1180,1050);g.addColorStop(0,'rgba(30,10,60,0)');g.addColorStop(1,'rgba(30,10,60,.3)');x.fillStyle=g;x.fillRect(-20,540,1120,1400);}
 D.uncam(560);
 // ---- titel ----
 const kop=(a,b,z,z2,s)=>{D.text(a,540,b?384:425,z,{s,max:900});if(b)D.text(b,540,514,z2,{col:R,s:s+6,max:900});};
 if(t<T1){D.text('dave said',540,352,100,{s:5,max:900});D.text('"it\'s flat"',540,516,134,{col:R,s:11,max:900});}else if(!avond)kop("it's not flat",'12 hairpins',122,96,15);else if(t<T3)kop('thanks dave','',150,0,25);else kop("who's the dave",'in your group?',112,100,35);
 C.logo(62,196,44);
});
