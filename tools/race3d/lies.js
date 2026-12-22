import * as M from './world.js';import {Y,W,K} from './overlay.js';import {kit,RM} from './kit.js';import {person,table,chair,cup,bx,cylr} from './people.js';
const {THREE,V,cl,ss,mix,rnd}=M;export const len=20;
// swipepost (stilstaande beelden): vijf leugens van wielrenners, de neus groeit per plaatje. Beeld n staat op t = n+1
// alles valt binnen y 285..1635, zodat hetzelfde beeld als 4:5 (1080x1350) uitgesneden kan worden
const A=M.build({plain:true,fn:40,ff:170}),{sc}=A,k=kit(A),u=A.sky.material.uniforms,GX=i=>i*200;
const G=[...Array(7)].map((_,i)=>{const g=new THREE.Group();g.position.x=GX(i);sc.add(g);return g;});
const grass=(x,z)=>{const h=M.hash(x,z);return h>.6?'#8DB457':h>.3?'#7FA94C':'#A9B060';};
function meadow(g,f,n=60,free=5){g.add(M.field(M.range(-46,46,2),M.range(-46,30,2),f,grass));const T=[],S=[];for(let i=0;i<n;i++){const x=(rnd()-.5)*80,z=mix(-44,-free,rnd()),s=.7+rnd()*.8,y=f(x,z)-.1;T.push({x,y,z,s,ry:rnd()*6,c:['#3C7A45','#4A8648','#5D9650'][i%3]});S.push({x,y,z,s,c:'#6B4A33'});}g.add(M.instanced(M.treeGeo(),T),M.instanced(M.trunkGeo(),S));}
const hill=(x,z)=>-.03+ss(-6,-40,z)*(5+4*M.noise(x*.07,z*.06));
const roadX=(g,f=()=>0,a=-46,b=46,z=0)=>{const m=M.mat('#55524F',{flatShading:false}),w=M.mat('#F4F3EE',{flatShading:false});const s=(m,wd,l,o)=>{const q=M.strip(m,M.range(a,b,.5).map(v=>[o,f(v),v]),wd,l);q.rotation.y=Math.PI/2;q.position.z=z;g.add(q);};s(m,3.6,.04,0);s(w,.1,.07,1.6);s(w,.1,.07,-1.6);};
const SK='#E3A883',ME={col:'#FF5FA2',tcol:'#F4F3EE',belly:1,skin:SK};
// neus: groeit uit het gezicht langs +z, met blaadjes als hij lang wordt
function nose(parent,L,y=0,z=.17,r=.042){const g=new THREE.Group(),m=M.mat(SK);M.stick(g,m,r,V(0,0,0),V(0,0,L));M.ball(g,m,r*1.35,V(0,0,L));if(L>.8)for(const q of[.55,.8]){M.stick(g,M.mat('#6B4A33'),.012,V(0,r,L*q),V(0,r+.12,L*q+.05));M.ball(g,M.mat('#5D9650'),.06,V(0,r+.15,L*q+.09),.5,.6,1.3);}g.position.set(0,y,z);parent.add(g);return g;}
const rnose=(R,L)=>nose(R.lean,L,1.57,.49,.036);
const TIP=[];// punten om op te wijzen
// 0 omslag
{const g=G[0];meadow(g,hill,70,6);roadX(g,()=>0,-46,46,-2.2);const p=person(ME);p.pose({lh:V(-.34,.95,.2),rh:V(.36,1.55,.3),turn:0});p.g.rotation.y=1.12;p.g.position.set(-.55,0,0);nose(p.hd,.42);g.add(p.g);const b=M.bike('#FF5FA2');b.g.rotation.set(0,Math.PI/2,.0);b.g.position.set(-.2,0,-.75);g.add(b.g);}
// 1 vlak vanaf hier
{const g=G[1],f=x=>x<1.5?0:(x-1.5)*1.3;g.add(M.field(M.range(-40,24,.5),M.range(-30,20,2),(x,z)=>f(x)-.03+ss(-5,-28,z)*(4+3*M.noise(x*.1,z*.1)),grass));roadX(g,f,-40,24);
 const T=[],S=[];for(let i=0;i<46;i++){const x=mix(-22,14,rnd()),z=mix(-26,-4,rnd()),s=.7+rnd()*.7,y=f(x)-.1+ss(-5,-28,z)*4;T.push({x,y,z,s,ry:rnd()*6,c:['#3C7A45','#4A8648','#5D9650'][i%3]});S.push({x,y,z,s,c:'#6B4A33'});}g.add(M.instanced(M.treeGeo(),T),M.instanced(M.trunkGeo(),S));
 const m=M.rider('#FF5FA2',{belly:1,skin:SK,frame:'#FF5FA2'});m.pose(1.2);RM(m,V(-.75,.06,.5),Math.PI/2);g.add(m.root);rnose(m,.75);
 const o=M.rider('#3FA7F5',{skin:'#8C5B3C',helmet:'#FFD21F'});o.pose(2.4,0,-.5);RM(o,V(-2.25,.06,-.6),Math.PI/2);g.add(o.root);
 const c=M.rider('#E8552D',{helmet:'#222'});c.pose(.7,1,.9);RM(c,V(3.0,f(3.0)+.12,-.5),Math.PI/2,Math.atan(1.3));g.add(c.root);
 const s=new THREE.Group();bx(s,'#8C5B34',.09,2.0,.09,0,1.0,0);bx(s,'#D8322A',1.15,.7,.08,0,2.2,0);s.position.set(.75,0,-2.3);g.add(s);}
// 2 niet getraind: rollenbank in de garage
{const g=G[2];g.add(M.field(M.range(-9,9,1),M.range(-4,8,1),()=>0,(x,z)=>M.hash(x,z)>.5?'#B9B2A2':'#ADA695'));bx(g,'#E9D3A6',18,9,.2,0,4.5,-2.4);bx(g,'#8C5B34',18,.25,.12,0,.12,-2.26);
 const m=M.rider('#FF5FA2',{skin:SK,frame:'#FF5FA2',helmet:'#F4F3EE'});m.pose(.9,0,.15);RM(m,V(-.35,.14,0),Math.PI/2);g.add(m.root);rnose(m,1.05);
 for(const s of[-1,1]){M.stick(g,M.mat('#3a3a3a'),.04,V(-.85,.5,s*.12),V(-1.15,.02,s*.45));M.stick(g,M.mat('#3a3a3a'),.04,V(-.85,.5,s*.12),V(-.5,.02,s*.45));}bx(g,'#8C5B34',.5,.14,.4,.15,.07,0);
 const pm=new THREE.MeshBasicMaterial({color:'#6EC1EC'});for(const[x,z,a,b]of[[-.2,.75,1.35,.55],[.75,.95,.6,.3],[-1.2,1.0,.5,.22]]){const q=new THREE.Mesh(new THREE.CylinderGeometry(1,1,.02,18),pm);q.scale.set(a,1,b);q.position.set(x,.02,z);g.add(q);}
 for(const[x,y,z]of[[-.55,.8,.35],[-.05,.95,.4],[.1,.55,.4],[-.35,.45,.45],[.3,1.25,.2],[-.75,1.1,.3],[.42,.8,.3]])M.ball(g,pm,.045,V(x,y,z),.8,1.4,.8);
 const du=new THREE.Group();M.ball(du,M.mat('#FFD21F'),.13,V(0,.1,0),1.25,.8,.9);M.ball(du,M.mat('#FFD21F'),.085,V(.12,.24,0));bx(du,'#E8552D',.08,.03,.06,.22,.23,0);du.position.set(.75,.03,.95);g.add(du);
 const c=document.createElement('canvas');c.width=700;c.height=620;{const x=c.getContext('2d');x.fillStyle='#F4F3EE';x.fillRect(0,0,700,620);x.fillStyle='#D8322A';x.fillRect(0,0,700,130);x.strokeStyle='#141414';x.lineWidth=5;for(let i=0;i<=5;i++){x.beginPath();x.moveTo(i*140,130);x.lineTo(i*140,620);x.stroke();}for(let j=0;j<=4;j++){x.beginPath();x.moveTo(0,130+j*122.5);x.lineTo(700,130+j*122.5);x.stroke();}}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const q=new THREE.Mesh(new THREE.PlaneGeometry(1.75,1.55),new THREE.MeshBasicMaterial({map:t}));q.position.set(-1.05,2.6,-2.27);g.add(q);bx(g,'#6B4A33',1.85,1.65,.05,-1.05,2.6,-2.3);
 // ventilator en handdoek
 const v=new THREE.Group();bx(v,'#3a3a3a',.5,.06,.5,0,.03,0);M.stick(v,M.mat('#3a3a3a'),.035,V(0,0,0),V(0,1.05,0));const r=new THREE.Mesh(new THREE.TorusGeometry(.33,.03,6,20),M.mat('#3a3a3a'));r.position.y=1.35;v.add(r);for(let i=0;i<4;i++){const b=bx(v,'#8FB0C4',.12,.3,.03,Math.sin(i*1.57+.4)*.16,1.35+Math.cos(i*1.57+.4)*.16,0);b.rotation.z=-i*1.57-.4;}v.rotation.y=-.9;v.position.set(1.75,0,-.9);g.add(v);}
// 3 een koffie
{const g=G[3];g.add(M.field(M.range(-14,14,1.2),M.range(-6,9,1.2),()=>-.02,(x,z)=>M.hash(x,z)>.5?'#CDBE98':'#D9CBA6'));bx(g,'#C98A54',7.4,3.5,1,0,1.75,-4.2);bx(g,'#6B4A33',7.8,.22,1.4,0,3.55,-4.1);for(const x of[-2.4,0,2.4]){bx(g,'#5B3B2A',1.5,1.9,.12,x,1.7,-3.68);const w=new THREE.Mesh(new THREE.BoxGeometry(1.3,1.7,.14),new THREE.MeshBasicMaterial({color:'#FFD97A'}));w.position.set(x,1.7,-3.66);g.add(w);bx(g,'#5B3B2A',.06,1.7,.16,x,1.7,-3.64);}for(let i=0;i<12;i++){const q=bx(g,i%2?'#F4F3EE':'#D8322A',.62,.07,1.3,-3.4+i*.62,2.92,-3.1);q.rotation.x=.42;}for(let i=0;i<34;i++){const q=M.ball(g,new THREE.MeshBasicMaterial({color:'#FFF3BE'}),.05+rnd()*.05,V(-9+rnd()*18,5.2+rnd()*7,-14));q.userData.noInk=true;}
 const t=table();t.scale.set(1.25,1,1.1);t.position.z=.1;g.add(t);const c1=chair('#8C5B34');c1.position.x=-1.05;c1.rotation.y=Math.PI/2;const c2=chair('#4B6A63');c2.position.x=1.1;c2.rotation.y=-Math.PI/2;g.add(c1,c2);
 const p=person(ME);p.pose({sit:true,lh:V(-.2,.9,.55),rh:V(.3,1.25,.45),turn:.1});p.g.rotation.y=Math.PI/2;p.g.position.set(-1.02,0,0);nose(p.hd,1.3);g.add(p.g);
 const f=person({col:'#2FA84F',tcol:'#FFD21F',skin:'#8C5B3C',shades:true});f.pose({sit:true,lh:V(-.22,.86,.4),rh:V(.22,.86,.4),nod:.42});f.g.rotation.y=-Math.PI/2;f.g.position.set(1.12,0,0);g.add(f.g);
 let n=0;for(const[x,z,h]of[[-.38,.3,1],[-.12,.42,3],[.16,.36,4],[.42,.2,2],[0,.08,2]])for(let i=0;i<h;i++){const q=cup('cappuccino');q.position.set(x+(rnd()-.5)*.03,.81+i*.1,z);q.rotation.z=(rnd()-.5)*.08;if(i)q.saucer.visible=false;g.add(q);n++;}
 const hc=new THREE.Group();cylr(hc,'#FBF8F0',.085,.055,.12,0,-.12,0);const ring=new THREE.Mesh(new THREE.TorusGeometry(.055,.014,6,14),M.mat('#FBF8F0'));ring.position.y=-.01;hc.add(ring);hc.position.set(-.05,1.7,0);g.add(hc);g.hc=hc;g.p=p;
 const mo=new THREE.Mesh(new THREE.SphereGeometry(1.0,12,10),new THREE.MeshBasicMaterial({color:'#FFF3BE'}));mo.position.set(4.1,6.1,-13);g.add(mo);}
// 4 bijna thuis
{const g=G[4];meadow(g,hill,46,7);roadX(g,()=>0,-46,46,0);const m=M.rider('#FF5FA2',{belly:1,skin:SK,frame:'#FF5FA2'});m.pose(2.0);RM(m,V(-.55,.06,-.2),Math.PI/2);g.add(m.root);rnose(m,1.55);
 const s=new THREE.Group();bx(s,'#8C5B34',.1,2.6,.1,-.5,1.3,0);bx(s,'#8C5B34',.1,2.6,.1,.5,1.3,0);bx(s,'#1F5FA8',1.7,1.0,.08,0,2.35,.02);const c=document.createElement('canvas');c.width=680;c.height=400;const x=c.getContext('2d');x.fillStyle='#1F5FA8';x.fillRect(0,0,680,400);x.strokeStyle='#F4F3EE';x.lineWidth=14;x.strokeRect(18,18,644,364);x.fillStyle='#F4F3EE';const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const q=new THREE.Mesh(new THREE.PlaneGeometry(1.7,1.0),new THREE.MeshBasicMaterial({map:t}));q.position.set(0,2.35,.08);s.add(q);s.position.set(1.35,0,-2.25);g.add(s);
 const f=person({col:'#3FA7F5',tcol:'#FFD21F',skin:'#F0C5A0'});f.pose({lh:V(-.62,1.55,.1),rh:V(.62,1.5,.1),talk:1});f.g.rotation.set(-Math.PI/2,0,-1.45,'XYZ');f.g.position.set(-1.45,.2,1.15);g.add(f.g);const b=M.bike('#3FA7F5');b.g.rotation.set(0,1.2,1.42);b.g.position.set(1.15,.12,1.3);g.add(b.g);}
// 5 laatste fiets
{const g=G[5];g.add(M.field(M.range(-9,9,1),M.range(-4,8,1),()=>0,(x,z)=>M.hash(x,z)>.5?'#A98B66':'#9C7F5B'));for(let i=0;i<30;i++)bx(g,i%2?'#C9A877':'#BD9B69',.6,9,.2,-9+i*.6,4.5,-2.4);
 const C=['#3FA7F5','#E8552D','#2FA84F','#FFD21F','#D8322A','#F4F3EE'];C.forEach((c,i)=>{const b=M.bike(c);b.g.rotation.y=Math.PI/2;b.g.scale.setScalar(.95);const y=.62+Math.floor(i/2)*1.08;b.g.position.set(i%2?1.02:-1.02,y,-2.05);g.add(b.g);bx(g,'#5B3B2A',.08,.08,.4,(i%2?1.02:-1.02),y+.78,-2.15);});
 const p=person(ME);p.pose({lh:V(-.2,1.02,.5),rh:V(.25,1.0,.5),turn:.12});p.g.rotation.y=Math.PI/2-.12;p.g.position.set(-1.05,0,.35);nose(p.hd,3.4);g.add(p.g);const b=M.bike('#FF5FA2');b.g.rotation.y=Math.PI/2;b.g.position.set(.2,0,.75);g.add(b.g);bx(g,'#D8322A',.05,.5,.3,.12,.72,.76);for(const s of[-1,1]){const q=M.ball(g,M.mat('#D8322A'),.13,V(.15+s*.14,1.03,.8),1.1,.7,.5);}
 }
// 6 slot: de neus komt links binnen, wordt gestut, en een koe ruikt eraan
{const g=G[6];meadow(g,hill,56,7);const y=1.62;g.ny=y;const m=M.mat(SK);M.stick(g,m,.042,V(-9,y,0),V(.55,y-.02,0));M.ball(g,m,.06,V(.56,y-.02,0));for(const x of[-1.3,-.2]){M.stick(g,M.mat('#8C5B34'),.035,V(x,0,0),V(x,y-.17,0));for(const s of[-1,1])M.stick(g,M.mat('#8C5B34'),.03,V(x,y-.19,0),V(x+s*.11,y+.03,0));}
 for(const x of[-1.0,.1]){M.stick(g,M.mat('#6B4A33'),.012,V(x,y,0),V(x+.05,y+.17,0));M.ball(g,M.mat('#5D9650'),.075,V(x+.1,y+.2,0),1.3,.6,.5);}
 const b=new THREE.Group();M.ball(b,M.mat('#3FA7F5'),.11,V(0,.1,0),1.3,.95,.9);M.ball(b,M.mat('#3FA7F5'),.075,V(.11,.22,0));bx(b,'#E8552D',.07,.03,.03,.2,.21,0);M.ball(b,M.mat('#181818'),.014,V(.14,.24,.065));bx(b,'#2C6DB0',.17,.03,.08,-.17,.12,0);b.position.set(-.62,y+.03,0);g.add(b);
 const c=M.cow();c.g.position.set(1.75,0,-.1);c.g.rotation.y=-1.2;c.h.rotation.set(.0,-.12,.1);g.add(c.g);}
let GX5=[1.6,1.62,.35];
const D=['#FFC90A','#FFF3BE','#FFE98A'],N=['#141B3C','#3A3F73','#3A3F73'];
const say=(O,n,a,b)=>{O.clock('lie '+n,540,362,62);const w=O.wid('"'+a+'"',118);O.tape('"'+a+'"',540,486,Math.min(108,108*820/w),{rot:-.02});O.tape(b,540,604,66,{hand:true,bg:Y,rot:.012});};
k.go(len,t=>{const{O}=k,i=Math.max(0,Math.min(6,Math.round(t)-1)),X=GX(i),n=i==3,c=n?N:D;u.a.value.set(c[0]);u.b.value.set(c[1]);sc.fog.color.set(c[2]);A.hemi.intensity=n?1.15:1.7;A.hemi.color.set(n?'#FFEBD2':'#FFF6D8');A.sun.color.set(n?'#FFD9A0':'#FFF0CF');A.sun.intensity=n?1.6:2.6;G.forEach((g,j)=>g.visible=j==i);
 const L=(p,q,f)=>{k.look(V(X+p[0],p[1],p[2]),V(X+q[0],q[1],q[2]),f);A.light(V(X+q[0],0,0),12,-.5,1,.9);};
 [()=>L([.1,1.75,4.1],[.05,1.95,0],54),()=>L([.1,1.9,8.4],[.15,2.45,0],54),()=>L([.1,1.75,6.0],[.1,1.88,0],54),()=>L([.1,1.6,5.3],[.05,1.85,0],54),()=>L([.1,2.1,6.6],[.05,1.92,0],54),()=>L([0,1.9,6.5],[0,2.12,0],54),()=>L([.05,1.75,5.6],[.05,1.93,0],54)][i]();
 A.sky.position.copy(A.cam.position);if(i==3){const h=G[3].p.hd,q=new THREE.Vector3(0,-.02,.8);G[3].updateMatrixWorld(true);h.localToWorld(q);G[3].worldToLocal(q);G[3].hc.position.copy(q);}
 k.render(t,{far:90});O.logo(62,372,n?W:K);window.NP=[i==5?k.proj(V(X+GX5[0],GX5[1],GX5[2])):0,k.proj(V(X-1.6,1.62,0))];
 const P=(x,y,z)=>k.proj(V(X+x,y,z)),H=(s,x,y,z,zz,c)=>{const q=P(x,y,z);O.hand(s,q[0],q[1]+zz*.3,zz,c,'center',s.length);};
 if(i==1)H('28%',.75,2.2,-2.2,96,W);
 if(i==2){H('december',-1.05,3.21,-2.2,58,W);for(let j=0;j<13;j++)H('3h',-1.05-.7+(j%5)*.35,2.9-Math.floor(j/5)*.306,-2.2,50,'#D8322A');}
 if(i==4){H('home',1.35,2.58,-2.1,82,W);H('64 km',1.35,2.15,-2.1,104,W);}
 if(i==5){const q=P(.75,.5,.85);O.tape('new',q[0],q[1],62,{hand:true,rot:-.12});}
 if(i==0){O.tape('5 lies',540,478,150,{rot:-.03});O.tape('every cyclist tells',540,622,92,{bg:Y,rot:.012});{const x=k.x;x.save();x.strokeStyle=K;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(716,1158);x.quadraticCurveTo(640,1146,585,1078);x.moveTo(583,1112);x.lineTo(583,1074);x.lineTo(620,1080);x.stroke();x.restore();O.tape('watch the nose',800,1196,74,{hand:true,rot:-.03,bg:'#FF5FA2'});}}
 else if(i<6)say(O,i,...[["it's flat from here",'it was not flat from there'],["i haven't trained at all",'3 hours a day. since october'],['one coffee, then we go','that was at 10 am'],['nearly there','define nearly'],['last bike, i promise','number seven, by the way']][i-1]);
 else{O.tape('which one did',540,474,96,{rot:-.03});O.tape('you tell this week?',540,594,96,{rot:-.012});O.tape('send it to the liar in your group',540,714,60,{bg:Y,hand:true,rot:.012});}
});
