import * as M from './world.js';import {Y,W,K} from './overlay.js';import {kit,RM} from './kit.js';
const {THREE,V,cl,ss,mix,rnd}=M;export const len=14;
// Biniam Girmay, Tour 2024: ritten 3 (Turijn), 8 (Colombey) en 12 (Villeneuve-sur-Lot), groen tot in Nice
const A=M.build({plain:true,fn:45,ff:230}),{sc}=A,k=kit(A);
const FZ=80,G='#2FA84F',box=(g,c,w,h,d,x,y,z)=>{const q=M.box(M.mat(c),w,h,d,x,y,z);g.add(q);return q;};
sc.add(M.field(M.range(-60,60,4),M.range(-60,190,4),()=>-.02,(x,z)=>M.hash(x,z)>.5?'#D9CBA6':'#E3D6B4'));
sc.add(M.strip(M.mat('#55524F',{flatShading:false}),M.range(-60,190,3).map(z=>[0,0,z]),8));for(const o of[-3.8,3.8])sc.add(M.strip(M.mat('#F4F3EE',{flatShading:false}),M.range(-60,190,3).map(z=>[o,0,z]),.16,.07));
for(let i=0;i<4;i++)sc.add(M.strip(M.mat(i%2?'#F4F3EE':'#2a2826',{flatShading:false}),[[0,0,FZ-.5+i*.28],[0,0,FZ-.22+i*.28]],8,.08));
// huizen met bogen
for(let i=0;i<34;i++){const s=i%2?1:-1,h=8+rnd()*4,z=-50+Math.floor(i/2)*8.6,g=new THREE.Group(),c=['#E9B36A','#E08A4E','#EFD9A8','#D98F70'][i%4];box(g,c,7,h,8.4,0,h/2,0);box(g,'#A8502F',7.5,.6,8.8,0,h+.3,0);for(let a=0;a<3;a++){box(g,'#4B3A33',.1,2.2,1.6,-s*3.52,1.2,-2.7+a*2.7);for(let b=0;b<2;b++){box(g,'#4B6A63',.1,1.5,.95,-s*3.52,4.4+b*2.9,-2.7+a*2.7);box(g,'#F4F3EE',.2,.14,1.3,-s*3.55,3.5+b*2.9,-2.7+a*2.7);}}g.position.set(s*12.2,0,z);sc.add(g);}
// hekken
for(const s of[-1,1])for(let z=-40;z<150;z+=3){const g=new THREE.Group();box(g,(z/3&3)==0?'#FFD21F':'#F4F3EE',.08,.85,2.8,0,.52,0);box(g,'#8d8a83',.12,.08,2.9,0,1.0,0);g.position.set(s*4.35,0,z);sc.add(g);}
// boog met drie borden
const arch=new THREE.Group();box(arch,'#FFD21F',.6,5.6,.6,-4.7,2.8,0);box(arch,'#FFD21F',.6,5.6,.6,4.7,2.8,0);box(arch,'#FFD21F',10,1.5,.65,0,5.9,0);
const signs=['TORINO','COLOMBEY','VILLENEUVE'].map(n=>{const q=M.sign(n,8,1.15,'#FFD21F','#141414','700 130px "Space Grotesk"');q.position.set(0,5.9,.36);arch.add(q);return q;});arch.position.z=FZ;sc.add(arch);
const cols=['#E8552D','#3FA7F5','#F4F3EE','#FFD21F','#2FA84F','#FF5FA2','#8C5B34','#D8322A'];
const ppl=[];for(let i=0;i<430;i++){const s=rnd()<.5?1:-1;ppl.push({x:s*(4.9+rnd()**1.3*2.6),y:0,z:mix(-38,FZ+14,rnd()**.7),c:cols[Math.floor(rnd()*8)],s:.95+rnd()*.2,ph:rnd()*6,v:.8+rnd()*.5,e:.9,ry:0});}
const CR=M.crowd(ppl);sc.add(CR.g);
const eri=x=>{x.fillStyle='#3FA7F5';x.fillRect(0,128,512,128);x.fillStyle=G;x.fillRect(0,0,512,128);x.fillStyle='#E0322A';x.beginPath();x.moveTo(0,0);x.lineTo(512,128);x.lineTo(0,256);x.fill();x.strokeStyle='#FFD21F';x.lineWidth=13;x.beginPath();x.ellipse(120,128,46,54,0,.5,5.8);x.stroke();x.beginPath();x.moveTo(120,170);x.lineTo(120,84);x.moveTo(120,120);x.lineTo(98,98);x.moveTo(120,120);x.lineTo(142,98);x.stroke();};
const FL=[];const flag=(x,z,s,ry=0,y=.9)=>{const f=M.drawnFlag(eri,s);f.position.set(x,y,z);f.rotation.y=ry;sc.add(f);FL.push(f);return f;};
for(let i=0;i<16;i++){const s=i%2?1:-1;flag(s*(5+rnd()*1.4)-(s>0?.2:.9),FZ-30+i*2.7,1+rnd()*.35,(rnd()-.5)*.5);}
const cow=M.hidden(sc,V(6.6,.55,FZ-6),-1.1,1.15);
// renners: b is Girmay
const b=M.rider('#2C5FA8',{helmet:'#F4F3EE',skin:'#5C3A28',frame:'#E8552D',shorts:'#1b2a4a'}),g2=M.rider(G,{helmet:G,skin:'#5C3A28',frame:G,shorts:'#1b1b1b'});sc.add(b.root,g2.root);
const jer=['#E8552D','#F4F3EE','#FFD21F','#D8322A','#8FB0C4','#6B4A9A','#FF5FA2','#F4F3EE','#3C7A45','#2f2f2f','#E9B36A'];
const P=jer.map((c,i)=>{const m=M.rider(c,{helmet:['#2f2f2f','#F4F3EE','#E8552D'][i%3],skin:['#D9A177','#F0C5A0','#8C5B3C'][i%3]});sc.add(m.root);const row=Math.floor(i/3);return{m,x:[-2.3,-.95,2.5][i%3]+(rnd()-.5)*.4,dz:-row*2.3-(i%3)*.55,ph:rnd()*6,s:rnd()};});
// Nice: zee, palmen, kinderen op kleine fietsen
const NX=600,N=new THREE.Group();N.position.x=NX;sc.add(N);{const f=M.field(M.range(-40,8,3),M.range(-120,60,3),()=>-.02,()=> '#E9D9AE');N.add(f);const sea=M.field(M.range(6.6,300,9),M.range(-420,60,9),(x,z)=>-.6+M.noise(x*.2,z*.2)*.25,(x,z)=>M.hash(x,z)>.5?'#3FA7F5':'#5CB5F2');N.add(sea);N.add(M.strip(M.mat('#55524F',{flatShading:false}),M.range(-120,60,3).map(z=>[0,0,z]),6.4));for(let z=-110;z<50;z+=4)N.add(M.strip(M.mat('#F4F3EE',{flatShading:false}),[[0,0,z],[0,0,z+1.8]],.13,.08));
 for(let i=0;i<22;i++){const z=-112+i*7.4,g=new THREE.Group();for(let a=0;a<5;a++)M.stick(g,M.mat('#A9794A'),.2-a*.02,V(a*a*.03,a*1.05,0),V((a+1)**2*.03,(a+1)*1.05,0));for(let a=0;a<8;a++){const u=a*.785,p=V(.75,5.25,0);const m=M.mat(a%2?'#3C7A45':'#4A8648');let q=p.clone();for(let j=1;j<4;j++){const n=p.clone().add(V(Math.cos(u)*j*.75,.55*j-.32*j*j,Math.sin(u)*j*.75));const l=M.limb(g,m,.17-.03*j);M.put(l,q,n);q=n;}}g.position.set(6.2,0,z);g.rotation.y=rnd()*6;N.add(g);}
 for(let i=0;i<14;i++){const h=8+rnd()*4,z=-112+i*11,g=new THREE.Group();box(g,['#F6D9C0','#F4EAD2','#EFC7A8'][i%3],8,h,10,0,h/2,0);box(g,'#C8673F',8.4,.6,10.4,0,h+.3,0);for(let a=0;a<3;a++)for(let q=0;q<3;q++)box(g,'#5C8FA0',.1,1.3,1,4.02,1.8+q*2.6,-3+a*3);g.position.set(-13,0,z);N.add(g);}
 for(let i=0;i<16;i++){const f=M.drawnFlag(eri,1.05);const s=i%2?1:-1;f.position.set(s*4.7-(s>0?.1:1),.8,-70+i*6.3);N.add(f);FL.push(f);}}
const p2=[];for(let i=0;i<190;i++){const s=rnd()<.55?-1:1;p2.push({x:NX+s*(4.1+rnd()*1.7),y:0,z:mix(-95,40,rnd()),c:[G,'#E0322A','#3FA7F5','#FFD21F','#F4F3EE'][i%5],s:.9+rnd()*.25,ph:rnd()*6,v:1,e:.9,ry:0});}const C2=M.crowd(p2);sc.add(C2.g);
const kids=[['#E0322A',-1.35,-.7,.62],['#FFD21F',1.35,-1.0,.56],['#3FA7F5',-2.35,-1.9,.66],['#F4F3EE',2.35,-2.2,.6],['#FF5FA2',-.75,-3.0,.58]].map(([c,x,z,s],i)=>{const m=M.rider(c,{helmet:['#F4F3EE','#E8552D','#FFD21F'][i%3],skin:['#5C3A28','#6E4630','#4A2E20'][i%3],frame:cols[i]});sc.add(m.root);return{m,x,z,s,ph:i*1.7};});
const T1=2.5,T2=5.4,T3=7.6,T4=9.7,T5=11.9,sp=13.6,tc=5.55;
k.go(len,t=>{const{O}=k;const all=[b,g2,...P.map(p=>p.m),...kids.map(q=>q.m)];all.forEach(m=>m.root.visible=false);FL.forEach((f,i)=>f.wave(t,i));cow.h.rotation.z=Math.sin(t*5)*.12;cow.h.rotation.x=Math.sin(t*9)*.1;
 const z0=FZ+(t-tc)*sp;// kop van het peloton
 const adv=ss(1.6,5.0,t),rel=mix(-8.3,1.1,adv),bx=.85+Math.sin(t*2.2)*.18-mix(0,.65,ss(4.1,5,t));let place=1;const slow=t>tc?(t-tc)*sp*.62:0;
 if(t<T3){P.forEach((p,i)=>{const z=(t>tc?FZ+slow-(t-tc)*2.2:z0)+p.dz+Math.sin(t*1.3+p.ph)*.25;if(z>z0+rel)place++;p.m.pose(t*15+p.ph,.9,.25);RM(p.m,V(p.x+Math.sin(t*3+p.ph)*.1,.06,z),0,0,1);p.m.root.visible=true;});
  const up=ss(tc-.12,tc+.12,t);b.pose(up>.5?tc*16:t*16,.95*(1-up),.2*(1-up)-.2*up,up);const z=t>tc?FZ+rel+slow:z0+rel;RM(b,V(bx,.06,z),0,0,1.06);b.root.visible=true;b.p=V(bx,.06,z);
  if(t<T1){k.look(V(mix(2.6,1.6,t/T1),mix(1.15,1.5,t/T1),z0+mix(5.2,4.4,t/T1)),V(.1,1.5,z0-6),60);A.light(V(0,0,z0-5),26,.5,1,.75);}
  else if(t<T2){const q=(t-T1)/(T2-T1);k.look(V(mix(-2.6,-1.5,q),mix(2.8,1.8,q),z0+mix(4.6,7.2,q)),V(mix(.7,.15,q),mix(1.3,1.7,q),z0-3.4),56);A.light(V(0,0,z0-5),26,.5,1,.75);}
  else{const q=(t-T2)/(T3-T2);k.look(V(mix(1.0,.6,q),mix(1.6,1.75,q),FZ+mix(16,24.5,q)),V(-.1,mix(3.1,2.9,q),FZ+mix(0,4,q)),54);A.light(V(0,0,FZ+4),30,.5,1,.75);}
  signs.forEach((s,i)=>s.visible=i==0);CR.upd(t);}
 else if(t<T4){const n=Math.min(2,Math.floor((t-T3)/.7)),q=(t-T3)/.7-n;const m=n?g2:b;m.pose(4,0,-.2,1);const z=FZ-1+q*3.4;RM(m,V([.2,-.9,.7][n],.06,z),0,0,1.1);m.root.visible=true;signs.forEach((s,i)=>s.visible=i==n);
  P.forEach((p,i)=>{if((i+n)%3==0||i>7)return;const o=p.x*(n%2?-1:1);p.m.pose(t*15+p.ph,.8,.7);RM(p.m,V(o,.06,z-3.2+p.dz*.8-(i%2)),0,0,1);p.m.root.visible=true;});
  k.look([V(1.6,1.3,FZ+8.6),V(-2.2,1.2,FZ+8.8),V(2.6,2.3,FZ+9.2)][n],V(0,3.65,FZ),62);A.light(V(0,0,FZ),26,[.5,-.7,.2][n],1,.75);CR.upd(t);}
 else{const u=t-T4,z=-52+u*6.4;g2.pose(t*6.5,.05,-.15,.0+ss(T5,T5+.3,t)*.0);RM(g2,V(NX-.1,.06,z),0,0,1.1);g2.root.visible=true;kids.forEach((q,i)=>{const c=ss(0,2.6,u);q.m.pose(t*(11+i)+q.ph,.75,0,i==1&&t>T5+.4?ss(T5+.4,T5+.7,t):0);RM(q.m,V(NX+q.x+Math.sin(t*4+q.ph)*.13,.06,z+q.z-(1-c)*9),0,0,q.s);q.m.root.visible=true;});
  const v=ss(0,4,u);k.look(V(NX+mix(-2.2,-1.0,v),mix(1.75,1.5,v),z+mix(7.2,5.6,v)),V(NX+mix(.9,.35,v),mix(2.3,2.2,v),z-4),56);A.light(V(NX,0,z-3),24,-.6,1,.6);C2.upd(t);}
 k.render(t,{far:t<T4?110:130});O.logo(70,196,K,t>=T1&&t<T4?Y:undefined);
 if(t<T1){O.tape('110 tours. zero eritrean wins.',540,330,76,{rot:-.03});O.tape('until this guy',540,440,78,{bg:Y,rot:.012});const p=k.proj(b.p.clone().add(V(0,1.95,0)));O.tag(p[0],p[1],'him','','#3FA7F5',1,1.15);}
 else if(t<T2){O.tape('biniam girmay, eritrea',540,330,80,{e:(t-T1)/.18});const o=place==1?'1st':place==2?'2nd':place==3?'3rd':place+'th';O.clock(o,540,480,150,place==1);const p=k.proj(b.p.clone().add(V(0,1.95,0)));O.tag(p[0],p[1],'girmay','','#3FA7F5',1,.95);}
 else if(t<T3){if(t>tc+.1){O.tape('first eritrean ever',540,330,92,{e:(t-tc-.1)/.18,rot:-.03});O.tape('to win a tour stage',540,452,82,{bg:Y,e:(t-tc-.35)/.18,rot:.015});}}
 else if(t<T4){const n=Math.min(2,Math.floor((t-T3)/.7));O.tape(['stage 3. one.','stage 8. two.','stage 12. three!'][n],540,318,100,{rot:[-.03,.025,-.02][n],bg:n==2?Y:W});}
 else if(t<T5){O.tape('green jersey',540,330,104,{bg:G,e:(t-T4)/.18,rot:-.03});O.tape('all the way to nice',540,452,74,{e:(t-T4-.25)/.18,rot:.012});}
 else{O.tape("who's next?",540,340,120,{e:(t-T5)/.18,rot:-.03});O.tape('name one african rider to watch',540,470,62,{bg:Y,e:(t-T5-.25)/.18,rot:.012});}
});
