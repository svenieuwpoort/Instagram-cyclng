import * as M from './world.js';import {overlay,Y,W,K} from './overlay.js';
const {THREE,V,cl,ss,mix,road,TOT,START,FIN,YT}=M;
const END=35.45,KM=13.8;
// tijden uit een natuurkundig model (13,8 km, 1.120 hm, 75 kg + 10 kg fiets); 7 W/kg geeft daarin 35:36
const R=[{n:'pogačar',s:'7 W/kg',t:35.45,c:'#FFD21F',o:-.75,rpm:92,st:.55,k:{helmet:'#fff',frame:'#fff'}},
 {n:'club racer',s:'4 W/kg',t:58.3,c:'#FF6B35',o:.8,rpm:80,st:.15,k:{helmet:'#222',frame:'#FF6B35'}},
 {n:'sunday rider',s:'3 W/kg',t:77,c:'#3FA7F5',o:-.1,rpm:66,st:0,k:{helmet:'#3FA7F5',frame:'#eee',belly:1}},
 {n:'me',s:'2 W/kg',t:114.3,c:'#FF5FA2',o:.95,rpm:46,st:.95,k:{helmet:'#fff',frame:'#FF5FA2',belly:1}}];
const L=22;export const len=17.6;
const A=M.build(),{sc,cam}=A;R.forEach(r=>{r.m=M.rider(r.c,r.k);r.m.root.rotation.order='YXZ';sc.add(r.m.root);});
const trailM=new THREE.MeshBasicMaterial({color:'#FFD21F'});let trail=null;
// aankleding
for(const[t,d,o]of[['ALLEZ',START+16,0],['CYCL!NG',START+30,0],['HUP!',START+46,0]])sc.add(M.paint(t,d,o,3.6,3.1));
const ppl=[];const col=(q)=>q[Math.floor(M.rnd()*q.length)],MIX=['#E8552D','#3FA7F5','#F4F3EE','#FFD21F','#3C7A45','#D8432F','#FF8A1F'],OR=['#FF7A00','#FF8A1F','#FF6A00','#FF9A33','#F4F3EE'];
function fans(d0,d1,n,cols,e,lo=2.25,hi=4.2,leave){for(let i=0;i<n;i++){const d=mix(d0,d1,M.rnd()),{p,t}=road(d),l=Math.hypot(t.x,t.z),sd=M.rnd()<.5?-1:1,o=sd*mix(lo,hi,M.rnd()**1.5),x=p.x+t.z/l*o,z=p.z-t.x/l*o;if(M.near(x,z)[0]<lo-.15)continue;ppl.push({x,z,y:M.ground(x,z),c:col(cols),s:.92+M.rnd()*.25,ph:M.rnd()*6,v:.8+M.rnd()*.6,e,ry:M.rnd()*6,leave:leave?leave():0});}}
// bocht 7 van boven: eerste punt voorbij 14 benen
let D7=0;{const zt=14*190/L;let bx=0;for(let d=START;d<FIN;d+=1){const p=road(d).p;if(Math.abs(p.z-zt)<4&&Math.abs(p.x)>bx){bx=Math.abs(p.x);D7=d;}}}
fans(START-4,START+62,110,MIX,.7);{const c=road(D7).p,s=Math.sign(c.x),zc=c.z;for(let i=0;i<330;i++){const a=(M.rnd()-.5)*3.5,q=5.5+M.rnd()**1.3*6,X=c.x-s*3.3+s*Math.cos(a)*q,Z=zc+Math.sin(a)*q;if(M.near(X,Z)[0]<2.15)continue;ppl.push({x:X,z:Z,y:M.ground(X,Z),c:col(OR),s:.95+M.rnd()*.25,ph:M.rnd()*6,v:.8+M.rnd()*.6,e:1,ry:M.rnd()*6,leave:0});}}fans(D7-46,D7+30,520,OR,1,2.1,6.5);fans(D7-46,D7+30,60,MIX,1);for(let i=1;i<21;i++)if(i!=14)fans(START+110+i*88,START+135+i*88,16,MIX,.8);
fans(FIN-30,FIN+13,210,MIX,1,2.9,5.6,()=>mix(40,100,M.rnd()));

const flags=[];const addF=(d,o,c,s=1)=>{const{p,t}=road(d),l=Math.hypot(t.x,t.z),x=p.x+t.z/l*o,z=p.z-t.x/l*o,f=M.flag(c,s);f.position.set(x,M.ground(x,z),z);sc.add(f);flags.push(f);};
const NL=['#C8102E','#F4F3EE','#1F4E9E'],YY=['#FFD21F'];for(let i=0;i<13;i++)addF(D7-40+i*5.4,i%2?3.4:-3.6,i%4==3?['#FF7A00']:NL,1.15);for(let i=0;i<6;i++)addF(START+4+i*11,i%2?3.3:-3.3,YY);
for(let i=0;i<4;i++){const{p}=road(D7-26+i*15),q=new THREE.Group(),x=p.x*1+(i%2?6:-6)*.6,z=p.z+7.5;q.add(M.box(M.mat('#F4F3EE'),2.4,2.2,5,0,1.6,0),M.box(M.mat('#FF7A00'),2.44,.3,5.04,0,1.4,0),M.box(M.mat('#2b3338'),2.2,.7,.1,0,2,2.5));q.position.set(x,M.ground(x,z),z);q.rotation.y=1.4+i;if(M.near(x,z)[0]>4.2)sc.add(q);}
// finish
const arch=new THREE.Group();{const y=M.mat('#FFD21F');arch.add(M.box(y,.9,6.2,.9,-3.6,3.1,0),M.box(y,.9,6.2,.9,3.6,3.1,0),M.box(y,8.1,1.7,.95,0,6.6,0));for(const s of[1,-1]){const g=M.sign('ARRIVÉE',6.4,1.3,'#FFD21F','#141414','700 190px "Space Grotesk"');g.position.set(0,6.6,s*.49);if(s<0)g.rotation.y=Math.PI;arch.add(g);}const p=road(FIN).p;arch.position.copy(p);sc.add(arch);
 const ln=new THREE.Mesh(new THREE.PlaneGeometry(3.4,.5),new THREE.MeshLambertMaterial({color:'#F4F3EE'}));ln.rotation.x=-Math.PI/2;ln.position.copy(p).add(V(0,.13,0));sc.add(ln);}
for(const[x,z,w,h,d,r]of[[-11,206,5,4.4,6,.3],[11.5,204,5.4,4.8,6,-.25],[-18,212,5,4,6,.7],[18,214,5,4.6,6,-.7],[-12,234,6,5,6,1.9],[13,236,6,5,6,-1.9],[-22,224,5,4,6,1.3],[22,226,5,4.2,6,-1.3],[-17,199,4.6,4,5,.2],[18,197,4.6,4,5,-.2]]){const c=M.chalet(w,h,d);c.position.set(x,YT-.1,z);c.rotation.y=r;sc.add(c);}
// wachtplek van pogačar
const P0=V(-1.62,YT+.02,road(FIN).p.z+2.6),sit=M.sitter('#FFD21F',{helmet:'#fff'});sit.g.position.copy(P0);sit.g.rotation.y=.42;sc.add(sit.g);
const tb=new THREE.Group();{const w=M.mat('#F4F3EE');const top=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,.06,14),w);top.position.y=.72;top.castShadow=true;const leg=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.7,6),M.mat('#444'));leg.position.y=.36;tb.add(top,leg);tb.position.copy(P0).add(V(1.12,0,.5));sc.add(tb);}
const items=[];function cup(x,z,at){const g=new THREE.Group(),a=new THREE.Mesh(new THREE.CylinderGeometry(.085,.06,.13,10),M.mat('#E8552D')),s=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,.02,12),M.mat('#fff'));a.position.y=.09;a.castShadow=true;g.add(a,s);g.position.set(x,.76,z);tb.add(g);items.push([g,at]);}
cup(-.05,.3,36);cup(.27,.12,44);cup(-.32,.05,52);cup(.1,-.28,63);cup(-.2,-.25,72);cup(.36,-.16,84);cup(.05,.02,96);
{const g=new THREE.Group(),b=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.05,16),M.mat('#E0A045')),c=new THREE.Mesh(new THREE.CylinderGeometry(.36,.36,.03,16),M.mat('#D8432F'));b.position.y=.03;c.position.y=.06;g.add(b,c);for(let i=0;i<6;i++){const q=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.03,8),M.mat('#F7E7B0'));q.position.set(Math.cos(i)*.2,.08,Math.sin(i*1.7)*.2);g.add(q);}g.position.copy(P0).add(V(-.1,.86,.12));g.rotation.x=.12;g.scale.setScalar(.8);sc.add(g);items.push([g,55,75]);}
const pb=M.bike('#fff');pb.g.position.copy(P0).add(V(-1.25,0,-.9));pb.g.rotation.set(0,.5,.16);sc.add(pb.g);
const cw=M.cow();sc.add(cw.g);
// plek van "me" als pogačar bij bocht 7 is
const d2rt=d=>(d-START)/TOT*END,RT7=d2rt(D7),ME7=START+TOT*RT7/R[3].t;const DM=START+TOT*(RT7+.43)/R[3].t,FM=(()=>{const{p,t}=road(DM),l=Math.hypot(t.x,t.z);return{p,f:V(t.x/l,0,t.z/l),n:V(t.z/l,0,-t.x/l)};})(),CS=FM.n.z<0?1:-1; // koe aan de dalkant
{const q=FM.p.clone().addScaledVector(FM.f,.6).addScaledVector(FM.n,CS*2.95);cw.g.position.set(q.x,M.ground(q.x,q.z)-.02,q.z);const h=FM.f.clone().addScaledVector(FM.n,-CS*.75);cw.g.rotation.y=Math.atan2(h.x,h.z);}

{const q=ppl.filter(p=>Math.hypot(p.x-FM.p.x,p.z-FM.p.z)>34||Math.abs(p.y-FM.p.y)>9);ppl.length=0;ppl.push(...q);}
const CR=M.crowd(ppl);sc.add(CR.g);

// ---------- tijdlijn
const T1=2.5,T2=4.5,T3=6.3,T4=9.6,T5=15.0;
export const cuts={T1,T2,T3,T4,T5};
const WAIT=[[T4,35.45],[T4+.7,36.5],[T4+4.5,114.3],[99,114.3]];
function rtAt(t){if(t<T1)return .012+t*.27*(1+t*.12);if(t<T2)return RT7+(t-T1-.85)*.16;if(t<T3)return RT7+.25+(t-T2)*.2;if(t<T4)return Math.min(END,mix(RT7+.6,END,ss(T3-.35,T4-1.15,t)*1));let i=0;while(t>WAIT[i+1][0])i++;return mix(WAIT[i][1],WAIT[i+1][1],cl((t-WAIT[i][0])/(WAIT[i+1][0]-WAIT[i][0])));}
export const rt=rtAt;const TA=m=>{for(let i=0;i<3;i++)if(m<=WAIT[i+1][1])return mix(WAIT[i][0],WAIT[i+1][0],(m-WAIT[i][1])/(WAIT[i+1][1]-WAIT[i][1]));};
const proj=v=>{const q=v.clone().project(cam);return[(q.x+1)*540,(1-q.y)*960,q.z];};
const cv=document.createElement('canvas');cv.width=1080;cv.height=1920;document.body.appendChild(cv);const x=cv.getContext('2d'),O=overlay(x);
const look=(p,t,f)=>{cam.fov=f;cam.position.copy(p);cam.updateProjectionMatrix();cam.lookAt(t);cam.updateMatrixWorld();};
const hms=m=>{const s=Math.floor(m*60+.001);return m<60?String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'):Math.floor(m/60)+'h'+String(Math.floor(m%60)).padStart(2,'0');};
function place(r,d,sc_=1,ph,st,tired,o=r.o){const{p,t}=road(d),l=Math.hypot(t.x,t.z);r.p=p.clone().add(V(t.z/l*o,.06,-t.x/l*o));r.m.root.position.copy(r.p);r.m.root.rotation.set(-Math.asin(t.y),Math.atan2(t.x,t.z),0);r.m.root.scale.setScalar(sc_);r.m.pose(ph,st,tired);r.m.root.visible=true;}
export function draw(t){const rt=rtAt(t),wide=t>=T3&&t<T4,top=t>=T4;
 R.forEach((r,i)=>{const d=START+TOT*Math.min(1,rt/r.t);let dd=d,o=r.o;if(top){const over=rt-r.t;const ta=TA(r.t);dd=FIN+Math.min([0,1.4,2.9,5.2][i],(t-ta)*[0,7,6,4.6][i]*(t<ta?2.3:1));o=[0,2.35,1.25,.2][i];}
  const mv=top&&dd>=FIN+[0,1.4,2.9,5.2][i]-.01?0:1;r.ph=mv?t*r.rpm/60*6.283*(t<T3?1:1.5):1.2;const wob=i==3?Math.sin(t*3.1)*.28:0;
  if(t<T1)dd+=[1.6,.9,.2,-.6][i];place(r,dd,wide?mix(1.3,5.2,ss(T3,T3+.9,t)):1.12,r.ph,r.st*mv,i==3?.8:i==2?.4:0,wide?0:o+(top?0:wob));});
 if(top)R[0].m.root.visible=false;sit.g.visible=tb.visible=pb.g.visible=t>=T4-.01;items.forEach(([g,a,b])=>g.visible=top&&rt>=a&&(!b||rt<b));
 const zz=top&&rt>88;sit.head.rotation.x=zz?.45:Math.sin(t*2)*.06;sit.head.rotation.z=zz?.35:0;
 cw.g.visible=true;cw.h.rotation.y=t>=T2&&t<T3?Math.sin((t-T2)*1.6-.9)*.35:0;cw.h.rotation.x=Math.sin(t*5)*.05;
 CR.upd(t,top?rt:0);flags.forEach((f,i)=>f.f.rotation.y=Math.sin(t*6+i)*.35+.4*(i%3));
 if(trail){sc.remove(trail);trail.geometry.dispose();trail=null;}
 let me=R[3],P=R[0];sc.fog.near=170;
 if(t<T1){const q=t/T1,a=road(START+TOT*rt/R[3].t).p;look(V(mix(.15,.45,q),mix(1.0,1.9,ss(0,1,q)),a.z-mix(4.9,6.2,q)),V(mix(-.3,.15,q),mix(3.2,4.4,ss(0,1,q)),a.z+14),mix(66,60,q));A.light(V(0,0,a.z+22),50,.6,1,-.75);}
 else if(t<T2){const c=road(D7),b=road(D7-13).p,l=Math.hypot(c.t.x,c.t.z),s=Math.sign(c.p.x),q=(t-T1)/(T2-T1);const pos=V(c.p.x-s*11,c.p.y+5.0-q*.6,c.p.z-8.5);const pp=P.p.clone();look(pos,V(mix(b.x,c.p.x,.55)*.25+pp.x*.75,c.p.y+1.3,mix(b.z,c.p.z,.5)*.25+pp.z*.75),46);A.light(c.p,40,.3,1,-.8);}
 else if(t<T3){const q=(t-T2)/(T3-T2),p=FM.p;look(p.clone().addScaledVector(FM.f,mix(12.6,11.8,q)).addScaledVector(FM.n,CS*.5).add(V(0,2.0,0)),me.p.clone().lerp(cw.g.position,.5).add(V(0,1.75,0)),52);A.light(p,30,.3,1,-.8);}
 else if(!top){const q=ss(T3,T4-.4,t);look(V(mix(-58,-44,q),mix(84,98,q),mix(-132,-116,q)),V(mix(0,2,q),mix(58,66,q),112),50);A.light(V(0,60,100),135,-.62,1,-.55);
  const pd=START+TOT*Math.min(1,rt/END);trail=ribbonY(pd);sc.add(trail);}
 else{const q=ss(T4,T5+1.5,t),z=road(FIN).p.z;look(V(mix(.5,.9,q),YT+mix(2.0,2.2,q),z+mix(12.9,13.5,q)),V(mix(-.1,.1,q),YT+3.3,z),54);const a=mix(0,1,cl((rt-35)/80));A.light(V(0,YT,z),34,mix(.7,-.9,a),mix(1.1,.55,a),mix(.8,.5,a));}
 A.paint(cam,{t,far:wide?520:t<T1?230:150});x.drawImage(A.r.domElement,0,0);
 // ---- tekst
 const at=(r,h=2.05,k=1)=>proj(r.p.clone().add(V(0,h*k,0)));
 O.logo(70,196,K,t>=T1&&t<T2?Y:null);
 if(t<T1){const e=cl(t/.12+.5);O.tape('me vs pogačar',540,330,118,{e:1,rot:-.03});O.tape("up alpe d'huez",540,462,92,{bg:Y,fg:K,e:1,rot:.012});const g=cl((t-.55)/.25);const lb=R.map(r=>({r,p:at(r)})).sort((a,b)=>a.p[1]-b.p[1]);let last=1e9;for(const q of lb.reverse()){let y=Math.min(q.p[1]-4,last-78);last=y;O.tag(q.p[0],y,q.r.n,'',q.r.c,g,.92);}}
 else if(t<T2){O.tape('dutch corner. going well.',540,330,74,{e:(t-T1)/.18});const p=at(P);O.tag(p[0],p[1],'pogačar','7 W/kg',P.c,1,1.05);O.clock(hms(rt),540,470,92);}
 else if(t<T3){O.tape('meanwhile, me.',540,330,96,{e:(t-T2)/.18});const p=at(me);O.tag(p[0],p[1],'me','2 W/kg',me.c,1,1.05);O.clock(hms(rt),540,470,92);if(t>T2+.8){const q=proj(cw.g.position.clone().add(V(0,2.35,0)));O.tape('moo',q[0]+20,q[1]-60,62,{hand:true,bg:W,fg:K,rot:.06,e:(t-T2-.8)/.15});}}
 else if(!top){const done=rt>=END-.001;O.clock(hms(rt),540,330,done?150:120,done);const k=mix(1.3,5.2,ss(T3,T3+.9,t));const ls=R.map((r,i)=>({r,i,p:at(r,2.0,k)}));const e=cl((t-T3-.3)/.3);
  ls.sort((a,b)=>b.p[1]-a.p[1]);let ys=[];for(const q of ls){let y=q.p[1];for(const o of ys)if(Math.abs(o.x-q.p[0])<330&&y>o.y-76&&y<o.y+76)y=o.y-76;ys.push({x:q.p[0],y});const left=((1-rt/q.r.t)*KM).toFixed(1);O.tag(q.p[0],y,q.r.n,done?left+' km left':q.r.s,q.r.c,done&&!q.i?0:e,.92);}
  if(done&&t>T4-1.05)O.tape('so he waits.',540,480,84,{hand:true,bg:W,fg:K,e:(t-T4+1.05)/.2,rot:.02});}
 else{const w=rt-END+.16;if(t<T5){O.tape('pogačar has been waiting',540,735,66,{bg:K,e:(t-T4)/.2+.3,rot:-.012});O.clock(w<60?Math.floor(w)+' min':'1h'+String(Math.floor(w-60)).padStart(2,'0'),540,860,128,rt>=114.2);}
  const cap=[[36.2,48,'coffee'],[48,57.5,'another coffee'],[57.8,75,'club racer is here'],[76.6,92,'sunday rider is here'],[93,112,'...'],[113.9,999,'me. hi.']].find(q=>rt>=q[0]&&rt<q[1]);if(cap&&t<T5)O.tape(cap[2],540,985,72,{hand:true,bg:W,fg:K,rot:.018});
  R.forEach((r,i)=>{const nx=R[i+1];if(i&&t>TA(r.t)-.1&&(!nx||t<TA(nx.t)-.15)&&t<T5){const p=at(r,2.0);O.tag(p[0],p[1],r.n,'',r.c,cl((t-TA(r.t)+.1)/.15),.95);}});
  if(zz){const p=proj(P0.clone().add(V(-.2,1.75,-.5)));for(let i=0;i<3;i++){const q=(t*.7+i/3)%1;O.txt('z',p[0]-20-q*70+Math.sin(q*6)*10,p[1]-10-q*130,'700 '+(44+q*46)+'px Caveat',K);}}
  if(t>=T5){O.tape('which one are you?',540,745,98,{bg:K,e:(t-T5)/.2,rot:-.03});O.tape("comment your W/kg, we'll race you next",540,880,58,{hand:true,bg:Y,fg:K,e:(t-T5-.25)/.2,rot:.012});}}
 if(t>=T5)O.tape('13.8 km at 8.1%, steady power, 75 kg + 10 kg bike',540,968,25,{rot:0,e:(t-T5)/.3});
 O.grain();return cv;}
function ribbonY(d1){const g=[],id=[];const n=Math.ceil((d1-START)/1.6);for(let i=0;i<=n;i++){const{p,t}=road(START+(d1-START)*i/n),l=Math.hypot(t.x,t.z);for(const o of[-1.5,1.5])g.push(p.x+t.z/l*o,p.y+.3,p.z-t.x/l*o);if(i<n){const a=i*2;id.push(a,a+2,a+1,a+1,a+2,a+3);}}const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.Float32BufferAttribute(g,3));b.setIndex(id);trailM.side=THREE.DoubleSide;return new THREE.Mesh(b,trailM);}
window.SC={len,fr:t=>draw(t).toDataURL('image/jpeg',.92),info:()=>({cuts,ta:R.slice(1).map(r=>TA(r.t)),len})};window.READY=1;
