// Proef: echte 3D-ruimte, getekend met de stift (ruimte.js). Verhaal: Dave zei dat het vlak was. Eerst het gewone zijaanzicht, dan draait de camera achter 'me' langs en zie je de klim, dan het gezicht van 'me'.
// 12 haarspeldbochten zijn echt getekend (N=12), dus de tekst klopt. Figuren bewegen 12 keer per seconde, de camera 24 keer: dat geeft het handgemaakte gevoel.
go(10.2,(t,D,C)=>{const T=Ruimte(D,C),K=D.K,W=D.WH,R='#d5202a',P='#ff5fa2',LB=t<6?'#8fd0ee':'#ffc08a',tq=Math.floor(t*12+1e-6)/12,E=k=>{k=D.cl(k);return k*k*(3-2*k);},m=(a,b,k)=>a+(b-a)*k,h=D.h1,N=12,X0=72-t*.8,weg=t<4.15?13*t:t<6?53.95+3*(t-4.15):59.5+6*(t-6);D.begin(t);
 const A={th:-3,d:11.5,h:3.4,look:[.3,3.3,0],f:1480,cy:1130},B={th:80,d:21,h:7.4,look:[7.5,5.0,-.4],f:1120,cy:1225};let c;
 if(t<6){const k=E((t-1.5)/2.6),q=Math.max(0,t-4.1);c={th:m(A.th+t*1.5,B.th,k),d:m(A.d,B.d,k)-q*.7,h:m(A.h,B.h,k),look:A.look.map((a,i)=>m(a,B.look[i],k)),f:m(A.f,B.f,k),cy:m(A.cy,B.cy,k)};}
 else{const k=E((t-6)/3.6);c={th:-66-k*5,d:m(8.6,7.9,k),h:m(4.9,4.4,k),look:[.4,3.95,-1.1],f:1330,cy:1085};}
 D.cam(1,540,1230,0,0,560);T.camera(c);const hy=T.horizon(),st=h(3);
 D.shape([[-40,540],[1120,540],[1120,1980],[-40,1980]],{fill:LB,solid:true,w:0,s:2,c:false});
 for(const[a,y,S,q]of[[-100,46,11,1],[-60,38,9,2],[-130,42,12,3],[-20,50,10,4],[30,47,12,5],[165,40,11,6],[205,37,10,7],[190,36,8,8]])T.wolk(a+t*.8,150,y,S,q);
 for(let j=0;j<20;j++)T.berg(j*18+7,140,-2,24+h(j*3.1)*16,j%2?'#a5a2c9':'#b7b3d6',{s:300+j*3,w:5,lijn:'#7a75a8'});
 for(let j=0;j<16;j++){const az=j*22.5+3;if(Math.abs(((az+180)%360)-180)<26)continue;T.berg(az,105,-1,11+h(j*7.7)*7,j%2?'#79bf7a':'#8ccb86',{s:400+j,sn:0,w:6,lijn:'#2f6b45'});}
 // grond en weg
 D.shape([[-40,hy],[540,hy-2],[1120,hy],[1120,1990],[-40,1990]],{fill:'#5aa45a',solid:true,w:8,s:25,c:false,sh:0});
 T.vlak([[-600,0,-2.6],[X0,0,-2.6],[X0,0,2.6],[-600,0,2.6]],'#8f8a86',{s:26});for(const z of[-2.6,2.6]){T.verlijn([0,0,z],[X0,0,z],{w:.13,s:27+z});T.verlijn([0,0,z],[-600,0,z],{w:.13,s:37+z});}
 for(let j=0;j<18;j++){const a=((j*6-weg)%108+108)%108-48;if(a<X0-4)T.vlak([[a,.01,-.1],[a+2.6,.01,-.1],[a+2.6,.01,.1],[a,.01,.1]],W,{s:60+j});}
 // de klim: een driehoek in de ruimte met de weg erop getekend
 const vl=(a,b)=>[X0+36*b,53*b,a*50*(1-b)+Math.sin(b*9)*1.5];
 if(T.Z(vl(0,.5))>30){T.vlak([vl(-1.15,0),vl(-1,.3),vl(-1.35,.55),vl(-.5,.86),vl(0,1),vl(.6,.84),vl(1.5,.5),vl(1,.25),vl(1.15,0)],'#6fb56b',{w:9,s:500,sh:1});
  T.vlak([vl(-1.32,.56),vl(-.5,.86),vl(0,1),vl(.6,.84),vl(1.38,.54),vl(.7,.62),vl(.2,.56),vl(-.3,.64),vl(-.8,.57)],'#8a86b8',{w:7,s:503,sh:1});T.vlak([vl(-.62,.84),vl(0,1),vl(.7,.83),vl(.25,.87),vl(0,.82),vl(-.3,.88)],W,{w:7,s:505});
  const Q=[vl(0,-.01)];for(let i=0;i<N;i++){const b=.05+i*.074;Q.push(vl((i%2?-.46:.46)*(1-b*.15),b),vl((i%2?-.46:.46)*(1-b*.15),b+.02));}Q.push(vl(0,.97));const S=Q.map(T.p),g=D.cl((t-4.35)/.9);
  D.line(S,{w:24,s:510,c:false,am:1.5,p:g});D.line(S,{w:13,s:510,c:false,am:1.5,p:g,col:'#cfc9c2'});
  if(g>=1)for(let j=0;j<9;j++){if(j>=(t-5.25)*18)break;const u=((tq*.045+j/9)%1)*(S.length-2),i=Math.floor(u),k=u-i;D.circ(m(S[i][0],S[i+1][0],k),m(S[i][1],S[i+1][1],k)-9,10,{fill:[R,'#2f7fe0','#ffd21f','#ff6b35'][j%4],solid:true,w:4,s:520+j,am:.5,sh:0});}}
 // alles langs de weg op volgorde van ver naar dichtbij
 const pz=t<6?-3.3:-4.8,O=[],lus=(j,L,g)=>((j*g-weg)%L+L)%L-L*.45;
 for(let j=0;j<34;j++){const z=(j%2?1:-1)*(9+h(j*2.3)*24),a=lus(j,120,3.53),P0=[a,0,z];if(a>X0-6||T.Z(P0)<7)continue;O.push([T.Z(P0),()=>{const s=T.sc(P0),q=T.p(P0);if(q[0]<-200||q[0]>1280)return;C.tree(q[0],q[1],s*(1.5+h(j*5)*.9),{s:600+j,col:T.hx(['#1f8a4c','#2f9d58','#17753f'][j%3],LB,D.cl((T.Z(P0)-25)/110)*.7)});}]);}
 for(let j=0;j<24;j++){const a=lus(j,120,5);if(a>X0-3||T.Z([a,0,pz])<2)continue;O.push([T.Z([a,0,pz]),()=>{T.lijn([[a,0,pz],[a,1.25,pz]],{w:.34,s:640+j});T.lijn([[a,.1,pz],[a,1.15,pz]],{w:.2,s:640+j,col:W,min:2});T.lijn([[a,.85,pz],[a,1.0,pz]],{w:.2,s:640+j,col:R,min:2});}]);}
 for(let j=0;j<46;j++){const z=(j%2?1:-1)*(3.6+h(j*1.7)*9),a=lus(j,92,2.01),Zt=T.Z([a,0,z]);if(Zt<5||Zt>45)continue;O.push([Zt,()=>{for(const[u,y]of[[-.28,.5],[0,.75],[.3,.45]])T.lijn([[a+u*.6,0,z],[a+u*.8,y*.6,z],[a+u,y,z]],{w:.09,s:700+j*3+u,col:'#2f6b3a',c:true,dik:18});if(j%3==0){const q=T.p([a+.05,.95,z]);D.circ(...q,T.sc([a,.9,z])*.2,{fill:j%2?W:'#ffd21f',solid:true,w:Math.max(3,T.sc([a,.9,z])*.05),s:760+j,sh:0,am:.8});}}]);}
 const naar=t>=6,ph=naar?tq*6:tq<4.15?tq*10:41.5+Math.max(0,tq-5)*3,hop=t>4.15&&t<4.57?Math.sin((t-4.15)/.42*Math.PI)*1.2:0;
 O.push([T.Z([0,0,0]),()=>T.renner([0,hop,0],{s:200,ph,belly:1,tired:naar?.55:.15+.35*E((t-3.85)/.25)*(1-E((t-4.15)/.1)),schrik:t>4.15,mond:naar?0:t>4.15?'o':'lach',stand:naar?.25:0,leun:Math.sin(ph)*(naar?.05:.02),nek:naar?-.2:t>4.1?-.35*E((t-4.1)/.25):0,draai:naar?.42-1.5*E((t-7.2)/.22)*(1-E((t-8.1)/.2)):0})]);
 if(t<4.1){const a=8.5-t*4;O.push([T.Z([a,0,-9]),()=>T.koe([a,0,-9],.95,{s:88,gal:tq*11,nod:Math.sin(tq*11)*.1})]);}
 if(naar){const a=m(-26,-1.3,E((t-6.1)/1.4));O.push([T.Z([a,0,-2.7]),()=>T.koe([a,0,-2.7],.92,{s:88,gal:tq*13,nod:Math.sin(tq*13)*.1})]);}
 O.sort((a,b)=>b[0]-a[0]).forEach(a=>a[1]());
 if(naar){const a=T.p([.9,5.9,.5]);C.zweet(tq,a[0]-30,a[1]+110,84,3);}
 D.uncam(560);
 const kop=(a,b,z,z2,s)=>{D.text(a,540,b?384:425,z,{s,max:900});if(b)D.text(b,540,514,z2,{col:R,s:s+6,max:900});};
 if(t<4.15){D.text('dave said',540,352,100,{s:5,max:900});D.text('"it\'s flat"',540,516,134,{col:R,s:11,max:900});}else if(t<6)kop("it's not flat",'12 hairpins',122,96,15);else if(t<8.2)kop('thanks dave','',150,0,25);else kop("who's the dave",'in your group?',112,100,35);
 C.logo(62,196,44);
});
