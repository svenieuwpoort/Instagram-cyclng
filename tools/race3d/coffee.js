import * as M from './world.js';import {Y,W,K} from './overlay.js';import {kit,RM} from './kit.js';import {person,table,chair,cup,bx,cylr} from './people.js';
const {THREE,V,cl,ss,mix,rnd}=M;export const len=16;
// koffiestop: vijf bestellingen, vijf types. Een terras op een dorpsplein in december
const A=M.build({plain:true,fn:30,ff:130}),{sc}=A,k=kit(A);const DX=3.3,X=i=>(i-2)*DX;
sc.add(M.field(M.range(-40,40,1.3),M.range(-14,34,1.3),()=>-.02,(x,z)=>{const h=M.hash(Math.floor(x),Math.floor(z));return h>.66?'#D9CBA6':h>.33?'#CDBE98':'#E3D6B4';}));
// gevels
let SG;
{const g=new THREE.Group();bx(g,'#E9D3A6',19,6,4,0,3,-5.2);bx(g,'#8C3B2E',19.6,.5,4.6,0,6.1,-5.2);for(let i=0;i<5;i++){const x=X(i);bx(g,'#5B3B2A',2.3,2.2,.12,x,1.75,-3.18);bx(g,'#FFE7A0',2.1,2.0,.14,x,1.75,-3.16);bx(g,'#5B3B2A',.07,2.0,.16,x,1.75,-3.14);bx(g,'#5C8FA0',1.0,1.3,.12,x,4.6,-3.18);bx(g,'#F4F3EE',1.25,.12,.2,x,3.88,-3.12);bx(g,'#3C7A45',.24,1.3,.1,x-.66,4.6,-3.14);bx(g,'#3C7A45',.24,1.3,.1,x+.66,4.6,-3.14);}
 for(let i=0;i<30;i++){const a=bx(g,i%2?'#F4F3EE':'#D8322A',.62,.07,1.7,-9+i*.62,3.12,-2.45);a.rotation.x=.42;}
 const s=M.sign('CAFÉ DE LAATSTE KLIM',9,.8,'#FFD21F','#141414','700 88px "Space Grotesk"');s.position.set(0,3.62,-1.62);g.add(s);SG=s;sc.add(g);
 for(const[x,c,h]of[[-14.2,'#C46A45',7.5],[14.2,'#8FB0C4',7],[-21,'#EAD9BC',6.2],[21,'#C98A54',8]]){const q=new THREE.Group();bx(q,c,8,h,4,0,h/2,-5.4);bx(q,'#6B4A33',8.4,.5,4.5,0,h+.2,-5.4);for(let a=0;a<3;a++)for(let b=0;b<2;b++)bx(q,'#4B6A73',1.1,1.5,.1,-2.6+a*2.6,1.9+b*2.7,-3.36);q.position.x=x;sc.add(q);}}
// kerstlampjes en fietsen tegen de muur
const bulbs=[];for(let i=0;i<46;i++){const x=-9.2+i*.41,q=new THREE.Mesh(new THREE.SphereGeometry(.075,7,6),new THREE.MeshBasicMaterial({color:['#FFD21F','#FF5FA2','#3FA7F5','#F4F3EE'][i%4]}));q.position.set(x,2.72-Math.abs(Math.sin(i*.55))*.18,-1.6);sc.add(q);bulbs.push(q);}
for(let i=0;i<4;i++){const b=M.bike(['#FF5FA2','#3FA7F5','#E8552D','#2FA84F'][i]);b.g.position.set(X(i)+DX/2,0,-2.7);b.g.rotation.set(0,Math.PI/2,0);sc.add(b.g);}
const cow=M.cow();cow.h.position.set(X(3)+.35,1.72,-3.22);sc.add(cow.h);
const O5=[{k:'espresso',p:{col:'#E8552D',tcol:'#222',shades:true,skin:'#D9A177'}},{k:'cappuccino',p:{col:'#3FA7F5',tcol:'#F4F3EE',skin:'#8C5B3C'}},{k:'flat',p:{col:'#2f2f2f',top:'beanie',tcol:'#E9B36A',beard:'#5B3520',shades:true,skin:'#F0C5A0'}},{k:'cap2',p:{col:'#2FA84F',tcol:'#FFD21F',skin:'#D9A177',belly:.6}},{k:'choc',p:{col:'#FF5FA2',top:'beanie',tcol:'#D8322A',skin:'#E3A883',belly:1}}];
const S=O5.map((o,i)=>{const g=new THREE.Group();g.position.x=X(i);const t=table();t.position.z=.55;const c=chair(['#8C5B34','#4B6A63'][i%2]);c.position.z=-.36;const p=person(o.p);p.g.position.set(0,0,-.3);const u=cup(o.k=='cap2'?'cappuccino':o.k);g.add(t,c,p.g,u);sc.add(g);return{g,t,c,p,u};});
// gezelschap bij de cappuccino, gebak, deken, stof
const pal=person({col:'#FFD21F',tcol:'#E8552D',top:'pony',hair:'#2a1d14',skin:'#F0C5A0'});pal.g.position.set(X(1)+1.12,0,.35);pal.g.rotation.y=-1.25;const pc=chair('#4B6A63');pc.position.set(X(1)+1.17,0,.34);pc.rotation.y=-1.25;const pu=cup('cappuccino');pu.position.set(X(1)+.3,.82,.7);sc.add(pal.g,pc,pu);
const cake=new THREE.Group();{cylr(cake,'#FBF8F0',.24,.2,.02,0,.01,0,14);const s=new THREE.Shape();s.moveTo(-.2,-.13);s.lineTo(.22,0);s.lineTo(-.2,.13);for(const[y,h,c]of[[.02,.09,'#C98A54'],[.11,.05,'#FBF8F0'],[.16,.09,'#C98A54'],[.25,.05,'#FF5FA2']]){const q=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:h,bevelEnabled:false}),M.mat(c));q.rotation.x=-Math.PI/2;q.position.y=y;q.castShadow=true;cake.add(q);}M.ball(cake,M.mat('#D8322A'),.045,V(-.1,.34,0));}cake.position.set(X(3)+.2,.81,.72);cake.scale.setScalar(1.25);sc.add(cake);
const bl=new THREE.Group();{const m=M.mat('#3F6FA8');const q=M.ball(bl,m,.44,V(0,.62,.12),1.05,.62,1.0);const r=M.ball(bl,m,.36,V(0,1.02,-.12),1.15,.7,.8);for(let i=0;i<4;i++)bx(bl,'#F4F3EE',.9-.1*i,.03,.02,0,.48+i*.1,.55-i*.015);}bl.position.set(X(4),0,-.3);sc.add(bl);
const snow=[...Array(150)].map(()=>({x:rnd()*1.7-.85,y:rnd()*3,z:rnd()*1.6-.9,v:.7+rnd()*.6,s:.022+rnd()*.03}));const SN=M.instanced(new THREE.IcosahedronGeometry(1,0),snow.map(()=>({x:0,y:0,z:0,s:.01})),new THREE.MeshBasicMaterial({color:'#fff'}));SN.userData.noInk=true;SN.castShadow=false;sc.add(SN);const cloud=new THREE.Group();for(const[x,y,r]of[[-.5,0,.36],[0,.12,.46],[.5,0,.36],[.15,-.1,.36]])M.ball(cloud,M.mat('#E6EEF2'),r,V(x,y,0),1,.75,.8);cloud.position.set(X(4),3.35,-.2);sc.add(cloud);const heap=M.ball(sc,M.mat('#fff'),.3,V(X(4),0,-.3),1,.4,1);
const dust=[...Array(9)].map((_,i)=>{const q=M.ball(sc,M.mat('#EFE3C6'),.2,V(0,0,0));return{q,a:i/9*6.28};});const mm=new THREE.Matrix4(),qq=new THREE.Quaternion();
const ph=new THREE.Group();bx(ph,'#181818',.3,.17,.025,0,0,0);ph.position.x=X(2);const ph0=ph;sc.add(ph);ph.rotation.x=.45;const flash=M.ball(sc,new THREE.MeshBasicMaterial({color:'#fff'}),.09,V(X(2)+.1,1.2,.72));flash.userData.noInk=true;
const T=[0,2.0,4.6,7.0,9.2,11.6,14.0];// opening, 5 bestellingen, slot
k.go(len,t=>{const{O}=k;let i=T.findIndex((a,j)=>t>=a&&t<(T[j+1]||99));const u=t-T[i];bulbs.forEach((b,j)=>b.visible=Math.sin(t*4+j*2.1)>-.75);cow.h.rotation.z=Math.sin(t*4)*.07;
 const gone=t>T[1]+1.55,q0=t>T[1]&&t<T[2]?u:0;
 // espresso: trilt, drinkt, weg
 {const s=S[0],sip=q0>.45&&q0<1.0,z=gone?(t-T[1]-1.55):0;const j=Math.sin(t*60)*.018*(q0>1.0||sip?1:0);s.p.g.visible=!(gone&&z>.5);s.u.saucer.visible=!sip;const run=cl(z/.35);s.p.g.position.set(j+run*run*9,0,-.3+run*1.3);s.p.g.rotation.y=run*1.4;s.p.pose({sit:!gone,lh:V(-.28,.86,.62),rh:sip?V(.05,1.3,.3):V(.18,.9,.62),nod:sip?-.35:0,step:gone?t*3:0,lean:gone?.6:0});s.u.position.copy(sip?s.p.hand(1).clone().add(V(-.02,.02,-.25)):V(.12,.81,.7));if(gone){s.c.rotation.set(-1.35,z*3>1?1:z*3,0);s.c.position.set(-.35,.12,-.9);}else{s.c.rotation.set(0,0,0);s.c.position.set(0,0,-.36);}
  dust.forEach((d,n)=>{const on=gone&&z<1.4;d.q.visible=on;if(on){const r=.35+z*1.1;d.q.position.set(X(0)+.2+(n/9)*2.6+z*.4,.75+Math.sin(d.a*2)*.35+z*.35,-.5+Math.sin(d.a)*.3);d.q.scale.setScalar(Math.max(.01,(1-z/1.4)*(.85+.45*Math.sin(n*2.3))));}});}
 // cappuccino: praten
 {const s=S[1],tk=Math.abs(Math.sin(t*9)),who=Math.floor(t*1.1)%2;s.p.pose({sit:true,lh:V(-.25,.88,.62),rh:who?V(.42,1.25+.12*Math.sin(t*9),.45):V(.2,.9,.62),turn:.6,talk:who?tk:0});s.u.position.set(-.12,.81,.66);pal.pose({sit:true,lh:V(-.25,.9,.5),rh:who?V(.25,.9,.5):V(.45,1.3+.12*Math.sin(t*8),.35),talk:who?0:tk,turn:.35});}
 // flat white: foto van zijn koffie
 {const s=S[2];s.p.pose({sit:true,lh:V(-.2,1.12+.02*Math.sin(t*4),.62),rh:V(.2,1.12+.02*Math.sin(t*4),.62),nod:.25});s.u.position.set(0,.81,.8);ph.position.set(0,1.14+.02*Math.sin(t*4),.66);flash.visible=t>T[3]+.9&&t<T[3]+1.0||t>T[3]+1.7&&t<T[3]+1.8;}
 // taart
 {const s=S[3],c=Math.sin(t*8)*.5+.5;s.p.pose({sit:true,lh:V(-.28,.88,.6),rh:V(.2,.95,.62).lerp(V(.06,1.4,.24),c),nod:.1*c,talk:c>.6?1:0});s.u.position.set(-.26,.81,.66);const e=cl((t-T[4])/2.2);cake.scale.set(1.25,1.25,1.25*(1-.0*e));}
 // warme chocola
 {const s=S[4];s.p.pose({sit:true,lh:V(-.12,.98,.42),rh:V(.12,.98,.42),nod:.12,turn:t>T[5]+1.3&&t<T[6]?-.25:0});s.u.position.set(0,.93,.2);s.u.saucer.visible=false;}
 snow.forEach((f,n)=>{mm.compose(V(X(4)+f.x+Math.sin(t*2+n)*.05,((f.y-t*1.1*f.v)%3+3)%3,f.z),qq,V(f.s,f.s,f.s));SN.setMatrixAt(n,mm);});SN.instanceMatrix.needsUpdate=true;const h=.5+.5*cl((t-T[5])/2.4);heap.scale.set(.55,.62*h,.55);heap.position.set(X(4),1.6,-.29);
 if(i==0){const q=u/2;k.look(V(mix(-9.6,-9.0,q),mix(2.2,2.0,q),mix(5.4,4.9,q)),V(-1.6,1.9,-.9),60);A.light(V(0,0,0),18,-.5,1,.9);}
 else if(i<6){const x=X(i-1),q=u/2.4;const o=[[.5,0],[.85,.45],[-.4,0],[.45,.05],[-.35,0]][i-1];k.look(V(x+o[0]+q*.12,1.55,3.55-q*.25),V(x+o[1]*.9,1.62,-.3),54);A.light(V(x,0,0),9,-.5,1,.9);}
 else{const q=cl(u/2);k.look(V(mix(9.4,9.0,q),mix(2.1,2.3,q),mix(5.0,5.6,q)),V(1.4,1.85,-.9),60);A.light(V(0,0,0),18,-.5,1,.9);}
 SG.visible=i==0||i==6;ph.position.x=X(2);k.render(t,{far:70});O.logo(70,196,K,Y);const say=(a,b,c,bg=W)=>{O.tape(a,540,330,112,{rot:-.03,e:u/.15,bg:Y});O.tape(b,540,455,72,{rot:.012,e:(u-.35)/.15});if(c)O.tape(c[0],c[1],c[2],62,{hand:true,rot:c[4]||.03,e:(u-c[3])/.12,bg});};
 if(i==0){O.tape('your café order',540,330,108,{rot:-.03});O.tape('says everything',540,455,92,{bg:Y,rot:.012});}
 else if(i==1){say('espresso','we ride hard after this');if(gone)O.tape('allez!',560,900,90,{hand:true,rot:-.06,e:(u-1.6)/.12});}
 else if(i==2){say('cappuccino','social ride, no one gets dropped');const w=Math.floor(t*1.1)%2;O.tape('bla bla bla',w?330:740,w?760:700,58,{hand:true,rot:w?-.05:.05});}
 else if(i==3)say('flat white','went to melbourne once',['3 years ago',770,800,1.2,.05]);
 else if(i==4)say('cake + coffee','100 km done. earned it',['it was 22.',760,800,1.25,-.05],'#FF5FA2');
 else if(i==5)say('hot chocolate',"it's december. leave me alone",['me',250,840,.8,-.04],'#FF5FA2');
 else{O.tape("what's yours?",540,330,120,{rot:-.03,e:u/.18});O.tape('be honest',540,460,86,{bg:Y,e:(u-.25)/.18,rot:.012});}
});
