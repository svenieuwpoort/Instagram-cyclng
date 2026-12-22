import * as M from './world.js';import {Y,W,K} from './overlay.js';import {kit,RM} from './kit.js';
const {THREE,V,cl,ss,mix,rnd}=M;export const len=17;
// 60 renners, 1903. Na etappe 1 nog 37, aan het eind 21 (bikeraceinfo.com, Wikipedia)
const A=M.build({plain:true,fn:40,ff:260}),{sc}=A,k=kit(A);
const Z0=-60,Z1=420,FZ=300;
const flat=(x,z)=>{const a=Math.abs(x);return -.02+ss(4,30,a)*(2.5+2.5*M.noise(x*.06,z*.04))+M.noise(x*.4,z*.4)*.12*ss(3,5,a);};
sc.add(M.field(M.range(-90,90,3),M.range(Z0,Z1,3),flat,(x,z)=>{const h=M.hash(Math.floor(x/14),Math.floor(z/22));return Math.abs(x)<4.5?'#A9B060':h>.62?'#D9B94A':h>.35?'#93AF57':'#7FA24C';}));
sc.add(M.strip(M.mat('#C9AC7C',{flatShading:false}),M.range(Z0,Z1,2).map(z=>[0,0,z]),5.4));for(const o of[-.8,.8])sc.add(M.strip(M.mat('#B4956A',{flatShading:false}),M.range(Z0,Z1,2).map(z=>[o,0,z]),.35,.06));
{const S=[];for(let i=0;i<700;i++){const x=(rnd()-.5)*6.4;S.push({x,y:.05,z:mix(Z0,Z1,rnd()),s:.04+rnd()*.07,rx:rnd()*3,c:rnd()<.5?'#A58A60':'#E2CDA4'});}sc.add(M.instanced(new THREE.IcosahedronGeometry(1,0),S));}
// populieren
{const g=new THREE.ConeGeometry(.9,7.5,7);g.translate(0,4.6,0);const T=[],S=[];for(let z=Z0;z<FZ-18;z+=8.5)for(const s of[-1,1]){const x=s*(4.9+rnd()*.5);T.push({x,z:z+rnd()*2,y:flat(x,z),s:.85+rnd()*.35,c:rnd()<.5?'#4A8648':'#5D9650'});S.push({x,z,y:flat(x,z),s:1.1,c:'#6B4A33'});}sc.add(M.instanced(g,T),M.instanced(M.trunkGeo(),S));
 const T2=[];for(let i=0;i<120;i++){const x=(rnd()<.5?-1:1)*(16+rnd()*60),z=mix(Z0,Z1,rnd());T2.push({x,z,y:flat(x,z),s:1+rnd(),c:'#4A8648'});}sc.add(M.instanced(M.treeGeo(),T2));}
for(let i=0;i<16;i++){const s=i%2?1:-1,c=M.chalet(6,4.4,7,'#EFE3C6','#B5563A'),x=s*(13+rnd()*8),z=-20+i*19;c.position.set(x,flat(x,z)-.1,z);c.rotation.y=-s*1.3+rnd()*.4;sc.add(c);}
// parijs: huizen, boog, eiffeltoren
for(let i=0;i<14;i++){const s=i%2?1:-1,h=7+rnd()*3,z=FZ-10+Math.floor(i/2)*7.4,g=new THREE.Group();g.add(M.box(M.mat(['#EFE3C6','#E3D3AF','#F4EAD2'][i%3]),6,h,7,0,h/2,0),M.box(M.mat('#6E7A86'),5.4,1.8,7.05,0,h+.8,0));for(let a=0;a<3;a++)for(let b=0;b<3;b++)g.add(M.box(M.mat('#4B5A63'),.1,1.2,.8,-s*3.02,1.8+b*2.2,-2.3+a*2.3));g.position.set(s*9.4,0,z);sc.add(g);}
{const g=new THREE.Group(),m=M.mat('#6B5038');const R=y=>5.2*Math.pow(1-y/34,2.1)+.25;for(const[sx,sz]of[[1,1],[1,-1],[-1,1],[-1,-1]])for(let y=0;y<30;y+=2){const a=R(y),b=R(y+2);M.stick(g,m,.42-y*.009,V(sx*a,y,sz*a),V(sx*b,y+2,sz*b));if(y<24){M.stick(g,m,.12,V(sx*a,y,sz*a),V(-sx*b,y+2,sz*b));M.stick(g,m,.12,V(sx*a,y,sz*a),V(sx*b,y+2,-sz*b));}}
 g.add(M.box(m,8.2,.7,8.2,0,6,0),M.box(m,4.6,.6,4.6,0,13,0),M.box(m,1.5,1.2,1.5,0,30,0));M.stick(g,m,.12,V(0,30,0),V(0,35,0));g.scale.setScalar(.62);g.position.set(-10.5,0,FZ-84);sc.add(g);}
{const g=new THREE.Group(),y=M.mat('#FFD21F');g.add(M.box(y,.45,5,.5,-3.4,2.5,0),M.box(y,.45,5,.5,3.4,2.5,0),M.box(y,7.3,1.3,.55,0,5.2,0));for(const s of[-1,1]){const q=M.sign('PARIS 1903',6.6,1.1,'#FFD21F','#141414','700 160px "Space Grotesk"');q.rotation.y=s<0?Math.PI:0;q.position.set(0,5.2,s*.3);g.add(q);}g.position.z=FZ;sc.add(g);}
const ppl=[];const old=['#4B4A48','#6B4A33','#8A6B4A','#3A4A55','#F4F3EE','#8C5B34','#5D6B4A'];for(let i=0;i<230;i++){const s=rnd()<.5?1:-1;ppl.push({x:s*(3.5+rnd()**1.4*2.4),z:FZ-22+rnd()*44,y:0,c:old[i%7],s:.95+rnd()*.2,ph:rnd()*6,v:.8+rnd()*.5,e:.9,ry:0,leave:rnd()*.8+.1});}for(let i=0;i<70;i++){const s=rnd()<.5?1:-1;ppl.push({x:s*(3.6+rnd()*1.2),z:-14+rnd()*40,y:0,c:old[i%7],s:1,ph:rnd()*6,v:1,e:.8,ry:0});}
const CR=M.crowd(ppl);sc.add(CR.g);
// renners
const N=60,jer=['#F4F3EE','#3F6FA8','#A8402F','#4C7A4A','#D9B94A','#5A4A6B','#2f2f2f','#C97B3A','#8FB0C4'],caps=['#F4F3EE','#4B4A48','#8C5B34','#2f2f2f'],sk=['#D9A177','#F0C5A0','#C98F66'];
const R=[...Array(N).keys()].map(i=>{const m=M.rider(i?jer[(i*5+Math.floor(i/9))%9]:'#F4F3EE',{cap:caps[(i*7)%4],tyre:i%3!=1,tache:i%2==0,frame:'#23201c',shorts:'#2f2a26',skin:sk[i%3]});sc.add(m.root);const row=Math.floor(i/4),c=i%4;return{m,i,x:(c-1.5)*1.15+(rnd()-.5)*.3,dz:-row*2.15-(c%2)*.7-rnd()*.4,ph:rnd()*6,rp:4.6+rnd()*1.2,out:99,fall:rnd()<.5?1:-1};});
{// uitvalvolgorde: 23 in etappe 1, 16 daarna; nummers 0 (winnaar) en 59 (laatste) blijven
 const o=[...Array(N-2).keys()].map(i=>i+1);for(let i=o.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[o[i],o[j]]=[o[j],o[i]];}for(let i=0;i<23;i++)R[o[i]].out=2.75+2.75*Math.pow(i/22,.85);for(let i=0;i<16;i++)R[o[23+i]].out=6.5+2.7*(i/15);}
const T1=2.3,T2=5.9,T3=9.6,T4=11.7,T5=14.7;
const SKY={d:[new THREE.Color('#FFC90A'),new THREE.Color('#FFF3BE')],n:[new THREE.Color('#141B3C'),new THREE.Color('#3A3F73')]};
const stars=M.instanced(new THREE.IcosahedronGeometry(1,0),[...Array(170).keys()].map(()=>{const a=rnd()*6.28,e=.08+rnd()*1.1,r=700;return{x:Math.cos(a)*Math.cos(e)*r,y:Math.sin(e)*r,z:Math.sin(a)*Math.cos(e)*r,s:1.1+rnd()*2.2};}),new THREE.MeshBasicMaterial({color:'#FFF3BE',fog:false}));stars.castShadow=false;stars.userData.noInk=true;const moon=new THREE.Mesh(new THREE.SphereGeometry(34,16,12),new THREE.MeshBasicMaterial({color:'#FFF3BE',fog:false}));sc.add(stars,moon);
const u=A.sky.material.uniforms;function sky(n,f){u.a.value.copy(SKY.d[0]).lerp(SKY.n[0],n);u.b.value.copy(SKY.d[1]).lerp(SKY.n[1],n);sc.fog.color.copy(u.b.value);A.hemi.intensity=mix(1.7,.75,n);A.hemi.color.set(n>.5?'#9FB0FF':'#FFF6D8');A.sun.color.set(n>.5?'#B9C6FF':'#FFF0CF');A.sun.intensity=mix(2.6,1.15,n);stars.visible=moon.visible=n>.45;stars.position.copy(A.cam.position);moon.position.copy(A.cam.position).add(f);}
// kattenfiguur aan de streep
const cat=new THREE.Group();{const c=M.mat('#2f2a26');cat.add(M.box(c,.22,.24,.55,0,.32,0),M.box(c,.2,.2,.2,0,.5,.33),M.box(c,.05,.1,.05,-.07,.64,.33),M.box(c,.05,.1,.05,.07,.64,.33));for(const x of[-.07,.07])for(const z of[-.2,.2])cat.add(M.box(c,.06,.22,.06,x,.11,z));M.stick(cat,c,.03,V(0,.4,-.27),V(0,.78,-.42));cat.position.set(-1.5,.06,FZ+2.5);cat.rotation.y=.5;sc.add(cat);}
M.hidden(sc,V(5.6,0,FZ-24),-.9,1.0);
k.go(len,t=>{const{O}=k;let night=0,left=0,head=0;const sp=6.4;
 if(t<T3){head=t<T1?t*sp:t<T2?40+(t-T1)*sp:95+(t-T2)*sp*1.15;
  R.forEach(r=>{const f=cl((t-r.out)/.45);if(t<r.out)left++;const zr=r.out<99?(r.out<T2?40+(r.out-T1)*sp:95+(r.out-T2)*sp*1.15):head;const z=(t<r.out?head:zr+(t-r.out)*1.2*Math.exp(-(t-r.out)*2))+r.dz;const w=Math.sin(t*2+r.ph)*.08;
   r.m.pose(t<r.out?t*r.rp*1.5+r.ph:1,.18,.2);RM(r.m,V(r.x+w+f*r.fall*.35,.06,z),0,0,1);r.m.root.rotation.z=-f*r.fall*1.45;r.m.root.visible=true;r.p=V(r.x,.06,z);});}
 if(t<T1){const q=t/T1;k.look(V(mix(1.4,.4,q),mix(1.5,2.6,q),head+mix(6.2,7.4,q)),V(0,mix(1.7,1.9,q),head-8),58);A.light(V(0,0,head-12),32,.5,1,.75);sky(0,V(0,0,0));}
 else if(t<T2){const q=(t-T1)/(T2-T1);night=ss(0,.12,q)*(1-ss(.88,1,q));k.look(V(mix(2.9,2.2,q),mix(2.6,5.0,q),head+mix(6.0,7.6,q)),V(-.5,mix(2.3,1.5,q),head-12),58);A.light(V(0,0,head-13),32,.55,1,.5);sky(night,V(-150,250,-600));}
 else if(t<T3){const q=(t-T2)/(T3-T2);const cyc=(q*3)%1;night=ss(.55,.7,cyc)*(1-ss(.9,1,cyc));k.look(V(mix(-2.6,-1.6,q),mix(4.6,2.8,q),head+mix(8,6.6,q)),V(.2,mix(1.2,1.9,q),head-13),58);A.light(V(0,0,head-13),32,mix(-.8,.8,cyc),1,.55);sky(night,V(120,260,-600));}
 else{left=21;const late=t>=T4,z=FZ;const days=late?cl((t-T4)/1.15)*2.7:0,cyc=days%1;night=late&&days<2.7?ss(.35,.5,cyc)*(1-ss(.85,1,cyc)):0;
  R.forEach(r=>{r.m.root.visible=false;});
  if(!late){const g=R[0],zz=FZ-7+(t-T3)*5.4;g.m.pose(t*7,.1);RM(g.m,V(0,.06,Math.min(zz,FZ+3.6)),0,0,1.12);g.m.root.visible=true;g.p=g.m.root.position;k.look(V(1.3,1.7,FZ+11.6),V(0,3.2,FZ),56);}
  else{const g=R[59],ta=T4+1.15,zz=FZ-13+(t-ta)*4.6;if(t>ta-.2){g.m.pose(t<T5+.1?t*5:1.2,.5,.9);RM(g.m,V(.35+Math.sin(t*3)*.15,.06,Math.min(zz,FZ+4.2)),0,0,1.12);g.m.root.rotation.z=Math.sin(t*3.2)*.06;g.m.root.visible=true;}g.p=g.m.root.position.clone();k.look(V(1.3,1.7,FZ+11.6),V(0,3.2,FZ),56);}
  cat.visible=late&&days>1.4;A.light(V(0,0,FZ),32,late?mix(-.9,.9,cyc):.5,1,.55);sky(night,V(-120,330,-600));}
 CR.upd(t,t>=T4?cl((t-T4)/.5):t>=T3?0:0);
 k.render(t,{far:t<T3?120:150});O.logo(70,196,night>.5?W:K);const cnt=(n,s)=>{O.clock(String(n),540,480,150,n<=21);O.tape(s||'still riding',540,600,58,{hand:true,bg:W,fg:K,rot:.015});};
 if(t<T1){O.tape('60 men started',540,330,104,{rot:-.03});O.tape('the first tour de france',540,450,72,{bg:Y,fg:K,rot:.012});}
 else if(t<T2){O.tape('stage 1: 467 km, all night',540,330,74,{e:(t-T1)/.18});cnt(left);}
 else if(t<T3){O.tape('stages 2 to 6',540,330,84,{e:(t-T2)/.18});cnt(left);}
 else if(t<T4){O.tape('garin wins by 2h59',540,330,86,{e:(t-T3)/.18});const p=k.proj(R[0].p.clone().add(V(0,2.2,0)));O.tag(p[0],p[1],'maurice garin','',Y,1,.95);}
 else if(t<T5){const h=Math.round(cl((t-T4)/1.15)*65);O.tape('and last place?',540,330,86,{e:(t-T4)/.18});O.clock('+'+h+' hours',540,470,120,h>=65);if(t>T4+1.5){O.tape('last. but he finished.',540,800,56,{hand:true,bg:W,fg:K,rot:.015,e:(t-T4-1.5)/.18});const p=k.proj(R[59].p.clone().add(V(0,2.25,0)));O.tag(p[0],p[1],'arsène millocheau','21st','#FFD21F',cl((t-T4-1.4)/.2),.9);}}
 else{O.tape('would you have finished?',540,340,82,{rot:-.03,e:(t-T5)/.2});O.tape('yes or no. liars get dropped',540,460,62,{hand:true,bg:Y,fg:K,rot:.012,e:(t-T5-.2)/.2});}
});
