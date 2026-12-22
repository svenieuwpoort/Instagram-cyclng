const Y='#FFD21F',K='#17130f',W='#fffdf6',P='#ff4f98';
const av=(n,bg,f)=>({n,w:1080,h:1080,k:1,f(I){I.x.fillStyle=bg;I.x.fillRect(0,0,1080,1080);I.x.save();I.x.translate(540,545);f(I);I.x.restore();I.grain(8);}});
const til=(I,a,s=1,dx=0,dy=0)=>{I.x.translate(dx,dy);I.x.rotate(a);I.x.scale(s,s);};
const koe=(I,o)=>{til(I,.07,1.02,-8,8);vaart(I,o);};
// profielfoto = de koe op snelheid (vaart.js). De koe recht van voren (cow.js) blijft voor stickers en kleine beelden
window.ART=[
 av('profielfoto',Y,I=>koe(I)),
 av('profielfoto-roze',P,I=>koe(I,{lens:Y,berg:'#e8a800'})),
 av('koe-voorkant',Y,I=>{til(I,-.08,1.1,-6,14);cow(I,{helm:W,vent:K,trui:K,lens:P});}),
 av('beeldmerk',Y,I=>{const R=330,Q=[];for(let i=0;i<=26;i++){const a=-.86-i/26*(6.283-1.72);Q.push([Math.cos(a)*R-18,Math.sin(a)*R*1.03]);}I.brush(Q,150,{s:3,am:4});
  const f=t=>1.3-.55*t,B=[[52,-168],[36,-60],[28,14]];I.brush(B,150,{s:5,wf:f});I.brush([[52,-163],[36,-60],[28,10]],150,{s:5,wf:t=>f(t)-.34,col:P});I.fill(I.oval(24,150,62,62),W,{s:6});I.stroke(I.oval(24,150,62,62),30,{closed:true,s:6});for(let k=0;k<3;k++){const q=.3+k*1.047;I.stroke([[24+Math.cos(q)*60,150+Math.sin(q)*60],[24-Math.cos(q)*60,150-Math.sin(q)*60]],11,{s:72+k,taper:0,am:0});}}),
];
