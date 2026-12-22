import * as M from './world.js';import {Y,W,K} from './overlay.js';import {kit,RM} from './kit.js';
const {THREE,V,cl,ss,mix,rnd}=M;export const len=15;
// kerstdag: boven een prof in de sneeuw, onder ik aan tafel. Zelfde klok, 10:00 tot 14:00
const A=M.build({plain:true,top:'#8FB9D6',low:'#EAF3F7',fog:'#E3EEF3',fn:18,ff:120}),{sc,cam,r:R}=A,k=kit(A);
const flat=(x,z)=>-.03+ss(2.6,14,Math.abs(x))*(1.8+1.6*M.noise(x*.1,z*.08));
sc.add(M.field(M.range(-50,50,2),M.range(-40,260,2),flat,(x,z)=>Math.abs(x)<3.2?'#EEF3F5':M.hash(x,z)>.5?'#F7FAFB':'#E6EEF2'));
sc.add(M.strip(M.mat('#6A7078',{flatShading:false}),M.range(-40,260,2).map(z=>[0,0,z]),3.4));for(const o of[-1.45,1.45])sc.add(M.strip(M.mat('#DDE6EA',{flatShading:false}),M.range(-40,260,2).map(z=>[o+Math.sin(z*.7)*.12,0,z]),.7,.07));
{const T=[],S=[],Q=[];for(let i=0;i<330;i++){const x=(rnd()<.5?-1:1)*(3.6+rnd()**1.5*30),z=mix(-40,250,rnd()),s=.8+rnd()*.9,y=flat(x,z)-.1;T.push({x,y,z,s,ry:rnd()*6,c:['#35604A','#2F5743','#3F6B52'][i%3]});S.push({x,y,z,s,c:'#5B4433'});Q.push({x,y:y+1.05*s,z,s:s*.74,ry:rnd()*6,c:'#FFFFFF'});}const sg=new THREE.ConeGeometry(.86,1.7,6);sg.translate(0,3.75,0);const sg2=new THREE.ConeGeometry(1.12,1.0,6);sg2.translate(0,1.95,0);sc.add(M.instanced(M.treeGeo(),T),M.instanced(M.trunkGeo(),S),M.instanced(sg,Q));}
for(let i=0;i<9;i++){const s=i%2?1:-1,c=M.chalet(5,4,6,'#EAD9BC','#F4F8FA'),x=s*(10+rnd()*5),z=10+i*26;c.position.set(x,flat(x,z)-.1,z);c.rotation.y=-s*1.2;sc.add(c);}
const pro=M.rider('#E8552D',{helmet:'#fff',frame:'#222',shorts:'#1b1b1b',skin:'#1b1b1b'});sc.add(pro.root);
{const g=new THREE.Group();M.ball(g,M.mat('#E9B08C'),.1,V(0,0,.06),1,1,1);} 
const flakes=[...Array(420)].map(()=>({x:rnd()*12-6,y:rnd()*7,z:rnd()*16-8,v:.8+rnd()*.7,s:.025+rnd()*.035}));const FG=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,0),new THREE.MeshBasicMaterial({color:'#fff'}),420);FG.frustumCulled=false;FG.userData.noInk=true;sc.add(FG);const mm=new THREE.Matrix4(),qq=new THREE.Quaternion();
// sneeuw op de prof
const hs=new THREE.Mesh(new THREE.SphereGeometry(.15,10,6,0,7,0,1.5),M.mat('#fff'));sc.add(hs);const bs=new THREE.Mesh(new THREE.SphereGeometry(.2,10,6,0,7,0,1.4),M.mat('#fff'));sc.add(bs);
// ---------- kamer, ver weg van de sneeuw
const RX=400,room=new THREE.Group();room.position.set(RX,0,0);sc.add(room);const bx=(c,w,h,d,x,y,z,g=room)=>{const q=M.box(M.mat(c),w,h,d,x,y,z);g.add(q);return q;};
bx('#C98A54',16,.2,12,0,-.1,0);bx('#C8473A',16,11,.2,0,5.5,-3);for(let i=-7;i<=7;i++)bx('#BC3F33',.42,11,.22,i*1.0,5.5,-2.98);bx('#F4EFE2',16,.35,.3,0,.17,-2.9);
{const g=new THREE.Group();bx('#F4EFE2',1.7,2.0,.12,0,0,0,g);const s=M.box(M.mat('#8FB9D6'),1.45,1.75,.14,0,0,.01);g.add(s);bx('#F4EFE2',.08,1.8,.18,0,0,.02,g);bx('#F4EFE2',1.5,.08,.18,0,0,.02,g);bx('#fff',1.6,.16,.3,0,-.95,.08,g);g.position.set(1.95,2.75,-2.8);room.add(g);}
const tree=new THREE.Group();{for(const[r,h,y]of[[1.05,1.3,1.0],[.82,1.15,1.7],[.56,1.0,2.35]]){const q=new THREE.Mesh(new THREE.ConeGeometry(r,h,9),M.mat('#2F6B3F'));q.position.y=y;q.castShadow=true;tree.add(q);}bx('#6B4A33',.25,.5,.25,0,.25,0,tree);const st=new THREE.Mesh(new THREE.OctahedronGeometry(.17,0),new THREE.MeshBasicMaterial({color:'#FFD21F'}));st.position.y=2.98;tree.add(st);tree.b=[];for(let i=0;i<34;i++){const y=.55+i/34*2.05,l=y<1.35?[1.05,1.65,1.3]:y<2.0?[.82,2.275,1.15]:[.56,2.85,1.0],rr=l[0]*(l[1]-y)/l[2]*1.0,a=i*2.4,q=new THREE.Mesh(new THREE.SphereGeometry(.062,8,6),new THREE.MeshLambertMaterial({color:['#FFD21F','#E8552D','#3FA7F5','#F4F3EE'][i%4],emissive:['#FFD21F','#E8552D','#3FA7F5','#F4F3EE'][i%4],emissiveIntensity:.3}));q.position.set(Math.cos(a)*rr,y,Math.sin(a)*rr);tree.add(q);tree.b.push(q);}tree.position.set(-1.95,0,-1.9);room.add(tree);for(const[x,z,w,c]of[[-1.2,-1.35,.5,'#FFD21F'],[-2.5,-1.0,.42,'#3FA7F5'],[-1.75,-.85,.36,'#F4F3EE']]){bx(c,w,w*.8,w,x,w*.4,z);bx('#E8552D',w*.18,w*.82,w*1.02,x,w*.41,z);}}
// ik
const me=new THREE.Group();room.add(me);const J=M.mat('#FF5FA2'),Sk=M.mat('#E3A883'),Rd=M.mat('#D8322A'),Wh=M.mat('#fff');bx('#8C5B34',.75,1.5,.1,0,.95,-.62,me);bx('#8C5B34',.7,.08,.6,0,.55,-.35,me);
const tors=M.limb(me,J,.27);M.put(tors,V(0,.6,-.3),V(0,1.28,-.36));M.ball(me,J,.28,V(0,1.28,-.36),1.18,.7,.85);const belly=M.ball(me,J,.3,V(0,.9,-.16),1,1,1);
const hd=new THREE.Group();M.ball(hd,Sk,.2,V(0,0,0),.95,1.08,1);for(const s of[-1,1])hd.eye=[...(hd.eye||[]),M.ball(hd,M.mat('#1b1b1b'),.026,V(s*.075,.03,.185))];M.ball(hd,M.mat('#D98F70'),.04,V(0,-.02,.2));const mouth=M.box(M.mat('#7A2F26'),.09,.03,.03,0,-.1,.18);hd.add(mouth);{const c=new THREE.Mesh(new THREE.ConeGeometry(.2,.46,9),Rd);c.position.set(.03,.35,-.02);c.rotation.z=-.22;c.castShadow=true;hd.add(c);const t=new THREE.Mesh(new THREE.TorusGeometry(.185,.05,6,14),Wh);t.rotation.x=Math.PI/2;t.position.y=.13;hd.add(t);M.ball(hd,Wh,.065,V(.085,.58,-.02));}hd.position.set(0,1.68,-.33);me.add(hd);
const arm=[-1,1].map(s=>({s,u:M.limb(me,J,.085),f:M.limb(me,J,.07),h:M.ball(me,Sk,.075,V(0,0,0))}));const fork=M.limb(me,M.mat('#C9C6BD'),.014);
const table=new THREE.Group();{const top=new THREE.Mesh(new THREE.CylinderGeometry(1.55,1.55,.08,22),M.mat('#F4EFE2'));top.position.y=.86;top.scale.z=.52;top.castShadow=top.receiveShadow=true;table.add(top);const sk=new THREE.Mesh(new THREE.CylinderGeometry(1.54,1.58,.34,22,1,true),new THREE.MeshLambertMaterial({color:'#D8322A',flatShading:true,side:THREE.DoubleSide}));sk.position.y=.68;sk.scale.z=.52;table.add(sk);bx('#8C5B34',.2,.8,.2,0,.4,0,table);table.position.set(0,0,.62);room.add(table);}
function dessert(i){const g=new THREE.Group();const pl=new THREE.Mesh(new THREE.CylinderGeometry(.3,.22,.04,16),Wh);pl.castShadow=true;g.add(pl);const f=new THREE.Group();const b=(c,r,x,y,z,sx=1,sy=1,sz=1)=>M.ball(f,M.mat(c),r,V(x,y,z),sx,sy,sz);
 if(i==0){b('#7A4A2B',.19,0,.13,0,1,.85,1);b('#fff',.17,0,.21,0,1,.55,1);b('#D8432F',.045,0,.33,0);}
 if(i==1){const s=new THREE.Shape();s.moveTo(-.22,-.1);s.lineTo(.22,-.02);s.lineTo(-.16,.2);const q=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.17,bevelEnabled:false}),M.mat('#E9B36A'));q.rotation.x=-Math.PI/2;q.position.set(0,.03,.03);q.castShadow=true;f.add(q);b('#fff',.07,.05,.24,0);}
 if(i==2){b('#F2C7C0',.12,-.1,.11,.05);b('#7A4A2B',.12,.1,.11,.05);b('#FFF3D0',.12,0,.12,-.1);b('#D8432F',.04,0,.27,-.04);}
 if(i==3){const q=M.box(M.mat('#8C5530'),.42,.17,.18,0,.11,0),c=M.box(M.mat('#5B3520'),.44,.05,.2,0,.21,0);f.add(q,c);b('#D8432F',.035,-.08,.26,0);b('#3C7A45',.035,.02,.25,.02,1.6,.5,1);}
 g.add(f);g.f=f;return g;}
const D=[0,1,2,3].map(i=>{const g=dessert(i);table.add(g);return g;});
const pl=new THREE.PointLight('#FFD9A0',26,14,1.6);pl.position.set(RX+.6,3.6,2.4);sc.add(pl);
// de prof komt thuis
const p2=new THREE.Group();{const b=M.mat('#E8552D'),s=M.mat('#1b1b1b');for(const q of[-1,1]){M.stick(p2,s,.09,V(q*.12,0,0),V(q*.12,.85,0));M.stick(p2,b,.07,V(q*.28,1.42,0),V(q*.34,.95,.12));}M.stick(p2,b,.2,V(0,.85,0),V(0,1.42,0));M.ball(p2,b,.21,V(0,1.42,0),1.15,.7,.85);M.ball(p2,M.mat('#8FB9D6'),.16,V(0,1.75,0),.95,1.1,1);for(const q of[-1,1])M.ball(p2,s,.02,V(q*.06,1.77,.15));M.ball(p2,Wh,.18,V(0,1.83,-.02),.95,.72,1.2);const sn=[[.16,1.6,.1],[-.2,1.52,.05],[0,1.95,0]];for(const q of sn)M.ball(p2,Wh,.12,V(...q),1.3,.5,1);for(let i=0;i<4;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(.018,.13,5),M.mat('#CFE6F2'));c.rotation.x=Math.PI;c.position.set(-.06+i*.04,1.6,.14);p2.add(c);}p2.position.set(1.62,0,-.75);p2.rotation.y=-.35;room.add(p2);}
// de verstopte koe kijkt door het raam
const cowH=M.cow().h;cowH.position.set(2.25,2.55,-2.95);cowH.rotation.y=-.25;cowH.scale.setScalar(1.05);room.add(cowH);
// ---------- tijd
const T1=1.8,TE=9.4,T3=12.4;const hr=t=>t<T1?10:10+4*cl((t-T1)/(TE-T1));const clock=h=>String(Math.floor(h+1e-6)).padStart(2,'0')+':'+String(Math.floor((h%1)*60+1e-3)).padStart(2,'0');
let NOW=0;const half=(y,h,p,tg,f)=>{cam.aspect=1080/h;cam.fov=f;cam.position.copy(p);cam.updateProjectionMatrix();cam.lookAt(tg);cam.updateMatrixWorld();A.paint(cam,{t:NOW,y,h,far:70});};
k.go(len,t=>{NOW=t;const{O,x}=k,h=hr(t),e=h-10,home=t>=TE+.35,cut=home?ss(TE+.35,TE+.75,t):0;const Hs=Math.round(mix(960,0,cut));
 // prof
 const z=t*7.5,shiv=Math.sin(t*47)*.012*cl(e/2);pro.pose(t*8.2,.1,.35+e*.1);RM(pro,V(shiv,.07,z));const st=cl(e/4);hs.visible=bs.visible=st>.05;hs.scale.set(1.05,.4+st*1.3,1.25);hs.position.set(shiv,.07+1.64,z+.34);bs.scale.set(1.15,.25+st*.8,1.25);bs.position.set(shiv,.07+1.47,z+.06);
 flakes.forEach((f,i)=>{const n=i<90+st*330?f.s*(1+st*.5):.0001;mm.compose(V(((f.x+t*1.4*f.v+Math.sin(t+i))%12+12)%12-6,((f.y-t*2.6*f.v)%7+7)%7,z+((f.z-t*3)%16+16)%16-8),qq,V(n,n,n));FG.setMatrixAt(i,mm);});FG.instanceMatrix.needsUpdate=true;
 // ik
 const n=Math.min(3,Math.floor(e+1e-6)),u=e>=4-1e-6?1:e-n;D.forEach((g,i)=>{const cur=i==n&&!home;g.visible=true;if(cur&&t>=T1-.6){g.position.set(0,.92,.14);const s=1-.93*ss(.12,.82,u);g.f.scale.setScalar(Math.max(.001,s));g.f.visible=s>.1;}else if(i<n||home){g.f.visible=false;g.position.set(-1.0,.92+i*.05,.05);if(i==3&&home)g.position.set(0,.92,.14);}else{g.f.visible=true;g.f.scale.setScalar(1);const q=[0,.55,1.0,1.32][i];g.position.set(q,.92,[.14,.36,.1,-.18][i]);}});
 const eat=t>T1&&!home,c=eat?Math.sin(t*9)*.5+.5:0,gr=e/4;belly.scale.set(.9+gr*.75,.85+gr*.5,.8+gr*.95);belly.position.set(0,.93+gr*.05,-.2+gr*.12);
 arm.forEach(a=>{const sh=V(a.s*.33,1.3,-.34);let ha=V(a.s*.42,.98,.28);if(a.s>0)ha=ha.lerp(V(.13,1.55,-.02),c);if(home)ha=V(a.s*.3,1.02,.08+gr*.1);const el=sh.clone().lerp(ha,.5).add(V(a.s*.16,-.14,-.02));M.put(a.u,sh,el);M.put(a.f,el,ha);a.h.position.copy(ha);if(a.s>0)M.put(fork,ha,ha.clone().add(V(-.1,.02+.05*c,.1-.02*c)));});fork.visible=!home;
 hd.rotation.set(home?.12:c*.12,home&&t>TE+1.5?.5*ss(TE+1.5,TE+1.8,t):0,home?.0:0);mouth.scale.set(1,1+c*2.2,1);hd.position.y=1.68;tree.b.forEach((b,i)=>b.material.emissiveIntensity=(Math.sin(t*5+i*1.7)>0?.9:.12));p2.visible=home;p2.position.x=mix(3.0,1.42,ss(TE+.5,TE+1.0,t));p2.rotation.z=Math.sin(t*50)*.012;
 R.shadowMap.needsUpdate=true;
 cowH.visible=t>TE+1.0;cowH.position.y=mix(1.7,2.55,ss(TE+1.0,TE+1.5,t));cowH.rotation.z=Math.sin(t*5)*.06;
 // beeld
 if(Hs>4){A.light(V(0,0,z+3),11,.6,1,.5);A.sun.intensity=1.9;A.hemi.color.set('#F2F8FF');A.hemi.intensity=1.8;pl.intensity=0;half(0,Hs,V(1.5,1.55,z+4.3),V(-.05,1.52,z),50);}
 A.light(V(RX,0,0),7,.45,1,1.1);A.sun.intensity=1.1;A.hemi.color.set('#FFE9CF');A.hemi.intensity=1.25;pl.intensity=26;{const H=1920-Hs,p=home?V(RX+mix(0,.75,cut),mix(1.75,1.7,cut),mix(4.15,6.0,cut)):V(RX,1.75,4.15);half(Hs,H,p,V(RX+mix(0,.62,cut),mix(1.36,1.8,cut),-.2),mix(46,52,cut));}
 x.drawImage(R.domElement,0,0);
 if(Hs>4){x.fillStyle=K;x.fillRect(0,Hs-7,1080,14);}O.logo(70,196,K,Y);
 if(!home){O.tape(t<T1?'christmas day':'a pro',t<T1?540:215,t<T1?315:350,t<T1?112:64,{rot:-.03,e:1});if(t<T1)O.tape('a pro vs me',540,960,104,{bg:Y,fg:K,rot:.012});
  if(t>=T1){O.tape('me',150,1075,64,{bg:'#FF5FA2',fg:K,rot:.02,e:1});O.clock(clock(h),540,Hs,118,h>=14);const H=Math.floor(e+1e-6);O.tape(H+(H==1?' hour':' hours')+' in the cold',800,350,62,{hand:true,bg:W,fg:K,rot:.02});const ds=Math.min(4,Math.floor(e+.18));O.tape(ds+(ds==1?' dessert':' desserts'),850,1425,62,{hand:true,bg:W,fg:K,rot:.02});}}
 else if(t<T3){O.tape('14:00. home at last.',540,340,82,{e:(t-TE-.5)/.2});if(t>TE+1.3)O.tape('any dessert left?',690,720,62,{hand:true,bg:W,fg:K,rot:.03,e:(t-TE-1.3)/.15});if(t>TE+2.1)O.tape('no.',265,800,84,{hand:true,bg:'#FF5FA2',fg:K,rot:-.05,e:(t-TE-2.1)/.12});}
 else{O.tape('which one are you?',540,340,98,{rot:-.03,e:(t-T3)/.2});O.tape('merry christmas from the couch',540,470,62,{hand:true,bg:Y,fg:K,rot:.012,e:(t-T3-.2)/.2});}
});
