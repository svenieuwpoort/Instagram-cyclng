// diepte.js  stap 1 van het groeiplan (vanaf klimduel 4, 11-1-2027): lagen die elk op hun eigen snelheid schuiven, zoals de multiplane-camera van 1937.
// Zelfde stift, zelfde papier, zelfde figuren. Aanzetten per scene: const L=Diep(D,C,t,v,{y,...}); L.achter(); ...figuren...; L.voor();
// z = camera (1 = stil, 1.2 = dichterbij): elke laag groeit anders, ver weg bijna niet, vooraan het meest. Zo rijd je het beeld in.
window.Diep=(D,C,t,v,o={})=>{const x=D.x,y=o.y||1500,h=y-250,z=o.z||1,cx=o.cx||540,W=D.WH,LU=o.lucht||'#8fd0ee',NV=o.nevel??.34;
 const laag=(k,f,y0=560)=>{const s=1+(z-1)*k;x.save();x.beginPath();x.rect(-20,y0,1120,1960);x.clip();x.translate(cx,h);x.scale(s,s);x.translate(-cx,-h);f();x.restore();},
 // nevel: elke laag die erna komt ligt dichterbij en blijft dus helderder
 nevel=(a,y1)=>{x.save();x.beginPath();x.rect(-20,560,1120,1500);x.clip();const g=x.createLinearGradient(0,560,0,y1);g.addColorStop(0,LU+'00');g.addColorStop(.35,LU+Math.round(a*150).toString(16).padStart(2,'0'));g.addColorStop(1,(o.gloed||'#fff6da')+Math.round(a*255).toString(16).padStart(2,'0'));x.fillStyle=g;x.fillRect(-20,560,1120,y1-560);x.restore();},
 rij=(n,stap,k,f)=>{const L=n*stap;for(let j=0;j<n;j++){const a=((j*stap-t*v*k)%L+L)%L-stap;f(a,j);}},
 berg=(X,Y0,s,c,sn,q,w=7)=>{D.shape([[X-s*1.1,Y0],[X-s*.45,Y0-s*.95],[X,Y0-s*1.5],[X+s*.5,Y0-s*.8],[X+s*1.15,Y0]],{fill:c,solid:true,w,col:o.ver||'#5b5590',s:q,am:2,sh:Math.min(70,s*.24)});if(sn)D.shape([[X-s*.3,Y0-s*1.12],[X,Y0-s*1.5],[X+s*.28,Y0-s*1.1],[X+s*.08,Y0-s*1.2],[X-s*.08,Y0-s*1.02]],{fill:W,solid:true,w:w-1,col:o.ver||'#5b5590',s:q+1,c:false,am:1.5});};
 return{laag,nevel,rij,h,y,
 achter(){D.shape([[-40,560],[1120,541],[1120,h+60],[-40,h+63]],{fill:LU,solid:true,w:11,s:2,c:false});
  if(o.zon)laag(.02,()=>C.sun(o.zon,o.zonY||700,o.zonR||54,{col:o.zonKleur||'#ffc400'}));
  laag(.06,()=>{rij(4,420,.03,(a,j)=>C.cloud(a,650+(j%2)*90,70+(j%3)*18,{s:21+j}));});
  laag(.12,()=>rij(6,330,.045,(a,j)=>berg(a,h+40,300+(j%3)*70,o.berg1||'#b3aed6',1,30+j*3,5)));nevel(NV*1.25,h+40);
  laag(.3,()=>rij(6,360,.1,(a,j)=>berg(a+140,h+50,210+(j%2)*80,o.berg2||'#8f8ac2',0,60+j*3,6)));nevel(NV*.8,h+50);
  laag(.5,()=>{C.heuvel(h+54,70,250,o.heuvel1||'#8fcf9a',t*v*.17+60,{s:24});rij(9,210,.2,(a,j)=>C.tree(a,h+34,58+(j%3)*10,{s:90+j,col:o.boom1||'#5fb07a'}));});nevel(NV*.42,h+60);
  laag(.7,()=>{D.shape([[-60,h+44],[300,h+34],[700,h+50],[1140,h+38],[1140,1990],[-60,1990]],{fill:o.veld||'#5aa45a',solid:true,w:11,s:25,c:false});rij(5,390,.42,(a,j)=>C.tree(a,h+112,132+(j%2)*36,{s:26+j,col:o.bomen||'#1f8a4c'}));});
  D.shape([[-40,y-92],[1120,y-96],[1120,y+140],[-40,y+143]],{fill:o.weg||'#8f8a86',solid:true,w:11,s:9,c:false});rij(4,430,1,(a,j)=>D.line([[a,y+58],[a+190,y+55]],{w:14,s:15+j,col:W}));},
 // vooraan: groot, donker en onscherp, raast voorbij. Alleen onder y=1570 of aan de rand, nooit over een gezicht of tekst
 voor(){x.save();x.filter=`blur(${7*(window.SCALE||1)}px)`;C.heuvel(1995,150,235,o.voor||'#1d5136',t*v*2.3,{s:140,stap:130,w:2});rij(5,460,2.3,(a,j)=>{for(const[e,k]of[[-90,300],[-20,350],[60,290]])D.line([[a+e*.8,1960],[a+e,1960-k]],{w:13,col:o.voor||'#1d5136',s:140+j*7+e,am:3});D.circ(a-20,1960-360,30,{fill:j%2?'#ff5fa2':'#ffd21f',solid:true,w:0,s:180+j,sh:0});D.circ(a+60,1960-298,22,{fill:j%2?'#ffd21f':'#ffffff',solid:true,w:0,s:190+j,sh:0});});x.restore();}};};
