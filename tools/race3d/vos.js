import * as M from './world.js';import {Y,W,K} from './overlay.js';import {kit,RM} from './kit.js';import {person,bx,cylr,RB} from './people.js';
const {THREE,V,cl,ss,mix,rnd}=M;export const len=15.5;
// wasdag bij Marianne Vos: 15 regenboogtruien. 8 veldrijden, 3 weg, 2 baan, 2 gravel (UCI Gravel World Series 2026, Wikipedia)
const A=M.build({plain:true,fn:40,ff:240}),{sc}=A,k=kit(A);
const TI=[['2006','cx'],['2009','cx'],['2010','cx'],['2011','cx'],['2012','cx'],['2013','cx'],['2014','cx'],['2022','cx'],['2006','road'],['2012','road'],['2013','road'],['2008','track'],['2011','track'],['2024','gravel'],['2026','gravel']];
const DX=1.55,N=TI.length,xe=(N-1)*DX,LY=2.62;
sc.add(M.field(M.range(-40,70,2),M.range(-90,14,2),(x,z)=>-.02+M.noise(x*.2,z*.2)*.1+ss(-30,-80,z)*2.5,(x,z)=>{const h=M.hash(x,z);return z<-16&&z>-19?'#5C8FA0':h>.6?'#8DB457':h>.3?'#7FA94C':'#94BC5E';}));
{const S=[];for(let i=0;i<260;i++){const x=mix(-14,44,rnd()),z=mix(-15,3,rnd());S.push({x,z,y:.1,s:.05+rnd()*.04,c:['#F4F3EE','#FFD21F','#FF5FA2'][i%3]});}sc.add(M.instanced(new THREE.IcosahedronGeometry(1,0),S));}
// molen, boerderij, bomen
const mill=new THREE.Group();cylr(mill,'#8C5B34',1.5,2.5,7,0,3.5,0,8);cylr(mill,'#4B3A33',.6,1.7,1.7,0,7.8,0,8);bx(mill,'#F4F3EE',.9,1.5,.1,0,.9,2.35);const bl=new THREE.Group();for(let i=0;i<4;i++){const b=new THREE.Group();bx(b,'#6B4A33',.14,4.6,.1,0,2.3,0);bx(b,'#F4EFE2',.85,3.6,.05,.45,2.6,0);b.rotation.z=i*Math.PI/2;bl.add(b);}bl.position.set(0,7.4,2.0);mill.add(bl);mill.position.set(14,0,-27);sc.add(mill);
{const h=M.chalet(8,4.6,9,'#C46A45','#7A4B33');h.position.set(-1.5,0,-13);h.rotation.y=.3;sc.add(h);const h2=M.chalet(6,3.6,7,'#EAD9BC','#B5563A');h2.position.set(29,0,-14);h2.rotation.y=-.5;sc.add(h2);}
{const T=[],S=[];for(let i=0;i<90;i++){const x=mix(-34,60,rnd()),z=-22-rnd()*50;if(Math.abs(x-14)<6&&z>-34)continue;const s=.9+rnd()*.9;T.push({x,z,y:0,s,ry:rnd()*6,c:['#3C7A45','#4A8648','#5D9650'][i%3]});S.push({x,z,y:0,s,c:'#6B4A33'});}sc.add(M.instanced(M.treeGeo(),T),M.instanced(M.trunkGeo(),S));}
// waslijn
for(let x=-1;x<=xe+1.2;x+=DX*3+.0001){bx(sc,'#8C5B34',.11,LY+.15,.11,x-.0,(LY+.15)/2,-.08);bx(sc,'#8C5B34',.09,.09,.7,x,LY+.02,-.08);}
const rope=M.limb(sc,M.mat('#F4F3EE'),.014);M.put(rope,V(-1.4,LY,0),V(xe+2.2,LY,0));
function jersey(base='#FBF8F0',bands=RB,s=1){const g=new THREE.Group(),c=document.createElement('canvas');c.width=256;c.height=320;const x=c.getContext('2d');x.fillStyle=base;x.fillRect(0,0,256,320);if(bands)bands.forEach((b,i)=>{x.fillStyle=b;x.fillRect(0,96+i*21,256,21);});x.fillStyle='rgba(60,50,40,.55)';x.fillRect(126,0,4,320);x.beginPath();x.ellipse(128,0,46,20,0,0,7);x.fill();const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const geo=new THREE.PlaneGeometry(.86,1.12,5,6);geo.translate(0,-.56,0);const b=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({map:t,side:THREE.DoubleSide}));b.castShadow=true;g.add(b);const m=new THREE.MeshLambertMaterial({color:base,side:THREE.DoubleSide,flatShading:true});const sl=[-1,1].map(q=>{const w=new THREE.Group(),p=M.box(m,.36,.44,.03,q*.13,-.2,0);w.add(p);(bands||[]).slice(0,5).forEach((cc,i)=>w.add(M.box(M.mat(cc),.365,.032,.04,q*.13,-.27-i*.032,0)));w.position.set(q*.43,-.02,0);w.rotation.z=q*.32;g.add(w);return w;});
 for(const q of[-.27,.27])g.add(M.box(M.mat('#E9B36A'),.05,.16,.06,q,.03,0));g.scale.setScalar(s);g.wave=(t,p)=>{const a=geo.attributes.position;for(let i=0;i<a.count;i++){const y=-a.getY(i),xx=a.getX(i);a.setZ(i,Math.sin(t*5+p+xx*3-y*3)*.09*y+.18*y*(.6+.4*Math.sin(t*2.1+p)));}a.needsUpdate=true;geo.computeVertexNormals();sl.forEach((w,i)=>w.rotation.x=-.25-.2*Math.sin(t*3+p+i));};return g;}
const JS=TI.map((q,i)=>{const j=jersey();j.position.set(i*DX,LY-.03,0);sc.add(j);return j;});
const she=person({col:'#2C5FA8',skin:'#F0C5A0',top:'pony',hair:'#C99A4E',legs:'#3A4A55'});sc.add(she.g);
const basket=new THREE.Group();cylr(basket,'#C98A54',.42,.32,.4,0,.2,0,12);M.ball(basket,M.mat('#FBF8F0'),.3,V(0,.42,0),1.1,.5,1);basket.position.set(xe+.95,0,.45);sc.add(basket);
// de buurman (ik) met een trui
const MX=xe+8.2,me=person({col:'#FF5FA2',skin:'#E3A883',top:'helmet',belly:1.2});me.g.position.set(MX+.85,0,.35);me.g.rotation.y=-.75;sc.add(me.g);for(const x of[MX-1.1,MX+1.9])bx(sc,'#8C5B34',.11,2.75,.11,x,1.37,-.08);const r2=M.limb(sc,M.mat('#F4F3EE'),.014);M.put(r2,V(MX-1.1,LY,0),V(MX+1.9,LY,0));const mine=jersey('#FF5FA2',null,.52);mine.position.set(MX-.1,LY-.02,0);sc.add(mine);
for(let i=0;i<9;i++){bx(sc,'#F4F3EE',.14,1.05,.07,xe+3.6+i*.32,.52,-1.2);}bx(sc,'#F4F3EE',2.9,.1,.05,xe+4.9,.75,-1.24);
const cow=M.hidden(sc,V(xe-11.2,0,-9.5),1.0,1.0);
const T1=2.3,T2=9.1,T3=11.3,T4=13.3;
k.go(len,t=>{const{O}=k;bl.rotation.z=t*.9;cow.h.rotation.x=.5+Math.sin(t*3)*.12;JS.forEach((j,i)=>j.wave(t,i*1.3));mine.wave(t,2);let u=0;
 const last=JS[N-1];last.position.y=LY-.03;
 if(t<T1){const q=t/T1;k.look(V(mix(-.4,.9,q),mix(1.7,1.85,q),mix(4.3,3.9,q)),V(mix(2.6,2.3,q),mix(2.0,2.15,q),0),58);A.light(V(2,0,0),12,-.5,1,.9);she.g.visible=false;}
 else if(t<T2){u=(t-T1)/(T2-T1);const e=u*u*(3-2*u)*.55+u*.45,x=mix(.2,xe-.3,e);u=e;k.look(V(x+.35,1.75+Math.sin(t*3)*.03,3.75),V(x+.1,2.05,0),58);A.light(V(x,0,0),12,-.5,1,.9);she.g.visible=true;}
 else if(t<T3){const q=(t-T2)/(T3-T2);k.look(V(xe+mix(3.4,3.9,q),mix(1.9,2.1,q),mix(3.7,4.4,q)),V(xe-mix(2.0,2.7,q),mix(1.9,2.0,q),-1.0),62);A.light(V(xe-2,0,0),15,-.5,1,.9);she.g.visible=true;}
 else{const q=(t-T3)/(len-T3);k.look(V(MX+mix(-.1,.05,q),1.75,mix(4.6,4.2,q)),V(MX+.35,mix(1.95,2.0,q),0),56);A.light(V(MX,0,0),12,-.5,1,.9);she.g.visible=false;}
 const hx=xe+.62;she.g.position.set(hx,0,.42);she.g.rotation.y=-2.5+(t>T2+.9?ss(T2+.9,T2+1.3,t)*2.7:0);const wv=t>T2+1.2;she.pose(wv?{lh:V(-.3,.8,.1),rh:V(.42,1.95+Math.sin(t*12)*.05,.1),nod:-.05}:{lh:V(-.2,2.0,.3),rh:V(.22,2.0+Math.sin(t*8)*.03,.3),nod:-.3});
 me.pose({lh:V(-.32,1.05,.12),rh:V(.32,1.05,.12),nod:t>T4-1.0?.2:-.28,turn:t>T4-1.0?.45+Math.sin(t*7)*.28*(1-ss(T4,T4+.8,t)):-.35});
 k.render(t,{far:120});O.logo(70,196,K);
 if(t<T1){O.tape('laundry day',540,330,122,{rot:-.03});O.tape("at marianne vos's house",540,455,74,{bg:Y,rot:.012});}
 else if(t<T2){let n=0;JS.forEach((j,i)=>{const p=k.proj(V(i*DX,1.42,0));if(p[0]<600)n=i+1;if(p[0]>-150&&p[0]<1230)O.tape(TI[i][0]+' '+TI[i][1],p[0],p[1]+34,66,{hand:true,rot:(i%3-1)*.03,e:1});});n=Math.max(1,n);O.clock(String(n),540,400,190,n==N);O.tape(n==1?'rainbow jersey':'rainbow jerseys',540,545,66,{rot:.015});}
 else if(t<T3){O.tape('15 world titles',540,330,108,{rot:-.03,e:(t-T2)/.18});O.tape('the latest one: october 2026',540,455,64,{bg:Y,e:(t-T2-.3)/.18,rot:.012});}
 else if(t<T4){O.tape('meanwhile, me',540,330,104,{rot:-.03,e:(t-T3)/.18});O.tape('one. it shrunk.',540,455,78,{bg:'#FF5FA2',e:(t-T3-.6)/.18,rot:.015});}
 else{O.tape('greatest ever?',540,330,116,{rot:-.03,e:(t-T4)/.18});O.tape('if not her, name one',540,460,76,{bg:Y,e:(t-T4-.25)/.18,rot:.012});}
});
