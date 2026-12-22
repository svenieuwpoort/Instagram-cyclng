import * as M from './world.js';import {Y,W,K} from './overlay.js';import {kit,RM} from './kit.js';
const {THREE,V,cl,ss,mix,rnd}=M;
// twee klimmen naast elkaar, allebei 12 km/h. 1 km = U eenheden
const U=14,SL=.12,KA=13.8,KV=21.5,XA=-2.35,XV=2.35,BARE=15.3;export const len=16;
const A=M.build({plain:true,fn:60,ff:420}),{sc}=A,k=kit(A);
const top=KV*U,yz=z=>z<0?z*.02:z<top?z*SL:top*SL;
const flat=(x,z)=>{const y=yz(z),a=Math.abs(x);let h=y-.03;if(a>5)h+=ss(5,26,a)*(6+5*M.noise(x*.08,z*.05))+M.noise(x*.3,z*.3)*.5*ss(5,8,a);if(z>KA*U+6&&x<.2)h=mix(h,y-.03+ss(4.2,20,-x)*3,1);return h;};
sc.add(M.field(M.range(-60,60,2.4).concat(),M.range(-40,top+90,2.4),flat,(x,z)=>{const km=z/U,b=ss(BARE-.5,BARE+.7,km+M.noise(x*.2,z*.2)*.4);const h=M.hash(x,z);if(b>.5)return h>.6?'#F4EFE2':h>.25?'#EAE2D0':'#DCD2BD';return x<0?(h>.5?'#8DB457':'#7FA94C'):(h>.5?'#5F9148':'#54853F');}));
const line=(x,z0,z1)=>M.range(z0,z1,1.2).map(z=>[x,yz(z),z]);const asf=()=>M.mat('#4B4A48',{flatShading:false}),wl=()=>new THREE.MeshLambertMaterial({color:'#F4F3EE'});
sc.add(M.strip(asf(),line(XA,-30,KA*U+5),3.2),M.strip(asf(),line(XV,-30,top+14),3.2));
for(const[x,z1]of[[XA,KA*U+5],[XV,top+14]])for(const o of[-1.48,1.48])sc.add(M.strip(wl(),line(x+o,-30,z1),.1,.09));
for(let z=-24;z<top;z+=6)for(const x of[XA,XV])if(x>0||z<KA*U)sc.add(M.strip(wl(),line(x,z,z+2.4),.09,.09));
// bomen: links los, rechts dicht bos
{const T=[],S=[];const add=(x,z,s)=>{const y=flat(x,z)-.1;T.push({x,y,z,s,sy:s*(.9+rnd()*.4),ry:rnd()*6,c:['#2F6B3F','#3C7A45','#2A5F38'][Math.floor(rnd()*3)]});S.push({x,y,z,s,c:'#6B4A33'});};
 for(let i=0;i<620;i++){const z=rnd()*(BARE*U+14)-14;add(5.1+rnd()**1.4*26,z,.85+rnd()*.8);}for(let i=0;i<110;i++){const z=rnd()*KA*U*.95-14;add(-8.5-rnd()*26,z,.7+rnd()*.7);}
 for(let i=0;i<14;i++)add(5+rnd()*18,(BARE+rnd()*1.6)*U,.4+rnd()*.35);sc.add(M.instanced(M.treeGeo(),T),M.instanced(M.trunkGeo(),S));}
{const R=[];for(let i=0;i<520;i++){const z=(BARE+.4+rnd()*8)*U,s=rnd()<.5?1:-1,x=XV+s*(2.1+rnd()**1.8*24);const q=.1+rnd()**3*.8;R.push({x,z,y:flat(x,z)+q*.2,sx:q*1.3,sy:q,sz:q,ry:rnd()*6,rx:rnd()*3,c:rnd()<.5?'#F4EFE2':'#CFC4AE'});}sc.add(M.instanced(new THREE.IcosahedronGeometry(1,0),R));}
// bochtborden 21..1 en publiek op de alpe
for(let n=21;n>=1;n--){const z=(21.6-n)/21.6*KA*U,g=new THREE.Group();g.add(M.box(M.mat('#3a3a3a'),.08,1.5,.08,0,.75,0));const s=M.sign(String(n),1.05,.8,'#1F5FA8','#fff','700 620px "Space Grotesk"');s.rotation.y=Math.PI;s.position.set(0,1.75,-.05);g.add(s,M.box(M.mat('#1F5FA8'),1.05,.8,.06,0,1.75,0));g.position.set(XA-2.35,flat(XA-2.35,z),z);sc.add(g);}
const ppl=[];for(let i=0;i<270;i++){const z=i<170?mix(7.6,9.9,rnd())*U:rnd()*KA*U,x=XA-2.3-rnd()**1.4*4.2;if(z>KA*U-2)continue;ppl.push({x,z,y:flat(x,z),c:z>7.4*U&&z<10*U?['#FF7A00','#FF8A1F','#FF6A00','#F4F3EE'][i%4]:['#E8552D','#3FA7F5','#F4F3EE','#FFD21F','#3C7A45'][i%5],s:.92+rnd()*.25,ph:rnd()*6,v:.8+rnd()*.6,e:1,ry:rnd()*6});}
for(let i=0;i<34;i++){const x=XA-1.9-rnd()*4,z=KA*U+rnd()*7;ppl.push({x,z,y:yz(z),c:['#E8552D','#3FA7F5','#F4F3EE','#FFD21F'][i%4],s:1,ph:rnd()*6,v:1,e:1,ry:0});}
const CR=M.crowd(ppl);sc.add(CR.g);
function arch(txt,x,z,w){const g=new THREE.Group(),y=M.mat('#FFD21F');g.add(M.box(y,.4,4.6,.5,-w/2,2.3,0),M.box(y,.4,4.6,.5,w/2,2.3,0),M.box(y,w+.4,1.0,.52,0,4.7,0));const s=M.sign(txt,w-.1,.82,'#FFD21F','#141414','700 150px "Space Grotesk"');s.rotation.y=Math.PI;s.position.set(0,4.7,-.28);g.add(s);const s2=M.sign(txt,w-.1,.82,'#FFD21F','#141414','700 150px "Space Grotesk"');s2.position.set(0,4.7,.28);g.add(s2);g.position.set(x,yz(z),z);sc.add(g);}
arch("ALPE D'HUEZ",XA,KA*U,3.9);
// observatorium op de ventoux
{const g=new THREE.Group(),w=M.mat('#F7F4EA'),rd=M.mat('#D8432F'),cyl=(m,a,b,h,y,n=10)=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(a,b,h,n),m);q.position.y=y;q.castShadow=true;g.add(q);};g.add(M.box(w,9,3,6,0,1.5,0),M.box(M.mat('#3A4A55'),9.05,.7,6.05,0,2,0));cyl(w,1.6,2.1,7,6);cyl(w,2.3,2.3,1.4,9.6);for(let i=0;i<8;i++)cyl(i%2?w:rd,.55-i*.05,.6-i*.05,1.35,11+i*1.35,8);g.scale.setScalar(1.25);g.position.set(XV+1.2,yz(top),top+17);sc.add(g);}
{const P=[];for(let q=BARE+.5;q<KV;q+=.55)for(const s of[-1,1])for(let j=0;j<4;j++)P.push({x:XV+s*2.05,z:q*U,y:yz(q*U)+.3+j*.5,c:j%2?'#141414':'#FFD21F'});sc.add(M.instanced(new THREE.CylinderGeometry(.06,.06,.5,6),P));}
{const F=M.sign('SOMMET 1910 m',3.4,.8,'#F4F3EE','#141414','700 130px "Space Grotesk"');F.rotation.y=Math.PI;F.position.set(XV,yz(top)+3.3,top+5);sc.add(F,M.box(M.mat('#8C5B34'),.14,3.6,.14,XV-1.75,yz(top)+1.8,top+5.1),M.box(M.mat('#8C5B34'),.14,3.6,.14,XV+1.75,yz(top)+1.8,top+5.1));}
// verre bergen
for(let i=0;i<18;i++){const a=i/18*Math.PI-.0,R=300+rnd()*80,h=70+rnd()*60,q=new THREE.Mesh(new THREE.ConeGeometry(60+rnd()*40,h,6),M.mat(i%2?'#B9A45C':'#A79A62'));q.position.set(Math.cos(a)*R,h/2-10,Math.sin(a)*R+80);sc.add(q);}
const a=M.rider('#FF6B35',{helmet:'#222',frame:'#FF6B35'}),v=M.rider('#3FA7F5',{helmet:'#fff',frame:'#eee',belly:1});sc.add(a.root,v.root);
const sit=M.sitter('#FF6B35',{helmet:'#222'});sit.g.position.set(XA+.3,yz(KA*U+3.4)+.05,KA*U+3.4);sit.g.rotation.y=.25;{const g=new THREE.Group(),a=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,.06,14),M.mat('#F4F3EE')),b=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.7,6),M.mat('#444')),c=new THREE.Mesh(new THREE.CylinderGeometry(.1,.07,.16,10),M.mat('#E8552D'));a.position.y=.72;b.position.y=.36;c.position.set(0,.84,.1);a.castShadow=c.castShadow=true;g.add(a,b,c);g.position.set(XA+1.35,yz(KA*U+3.7),KA*U+3.7);sc.add(g);const pb=M.bike('#FF6B35');pb.g.position.set(XA-.95,yz(KA*U+2.6)+.05,KA*U+2.6);pb.g.rotation.set(0,.4,.14);pb.g.visible=false;sc.add(pb.g);sit.bk=pb.g;}sc.add(sit.g);
M.hidden(sc,V(XV-7.2,flat(XV-7.2,(KV-1.9)*U)-.1,(KV-1.9)*U),2.5,1.15); // verstopte koe tussen de stenen
// ---------- tijdlijn: km als functie van t
const T1=2.1,T2=6.3,T3=8.3,T4=12.2,T5=13.8;
const km=t=>t<T1?.1+t*.16:t<T2?mix(.6,KA,cl((t-T1)/(T2-T1))**1.12):t<T3?KA-.03+(t-T2)*.2:mix(KA+.64,KV,ss(T3-.6,T4+.3,t));
const wind=[];for(let i=0;i<46;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(2.6+rnd()*3,.035),new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.75,side:THREE.DoubleSide}));sc.add(m);wind.push({m,x:rnd(),y:rnd(),z:rnd(),v:.7+rnd()*.7});}
const hm=q=>{const m=q*5;return Math.floor(m/60)+'h'+String(Math.floor(m%60+.001)).padStart(2,'0');};
k.go(len,t=>{const{O}=k,q=km(t),pa=Math.min(q,KA+.09),za=pa*U,zv=Math.min(q,KV)*U,stopA=t>=T2+.05,end=q>=KV-.002;
 const ph=t*(t<T1?9:14);a.pose(stopA?1.2:ph,.35*(stopA?0:1));const w=ss(BARE-.3,BARE+1.2,q),fall=ss(T4+.45,T4+.95,t);v.pose(end?1.2:t<T3?ph:t*7.5,end?0:.5+.4*w,.3+w*.7);
 RM(a,V(XA,yz(za)+.05,za),0,Math.atan(SL));RM(v,V(XV+Math.sin(t*4)*.12*w*(1-fall),yz(zv)+.05,zv),0,end?0:Math.atan(SL));v.root.rotation.z=-w*.16*(1-fall)*(end?0:1)+Math.sin(t*5)*.03*w*(1-fall)-fall*1.42;
 a.root.visible=t<T2;sit.g.visible=sit.bk.visible=t>=T2;CR.upd(t);sit.head.rotation.z=Math.sin(t*2)*.08;
 const zc=t<T3?mix(zv,za,.5*0+(t>T2?ss(T2,T2+.4,t)*0:0)):zv;
 if(t>=T2&&t<T3){const z=KA*U,q=(t-T2)/(T3-T2);k.look(V(.75,yz(z)+mix(2.5,2.3,q),z+mix(12.6,11.8,q)),V(-.25,yz(z)+2.75,z),55);A.light(V(0,yz(z),z),40,.55,1,.7);A.sc.fog.near=60;}
 else if(t<T3){const s=ss(T2-.2,T2+.8,t),z=Math.min(zc,KA*U+ (t>T2?(t-T2)*4.4:0));k.look(V(mix(0,.5,s),yz(z)+mix(t<T1?2.5:3.3,3.1,s),z-mix(t<T1?9.2:10.6,9.8,s)),V(0,yz(z)+mix(3.6,3.3,s),z+12),60);A.light(V(0,yz(z),z+22),46,.55,1,-.7);A.sc.fog.near=60;}
 else{const f=ss(T4,T4+.6,t),r=ss(T3,T4,t);k.look(V(XV+mix(-1.7,1.9,r),yz(zv)+mix(1.5,2.5,r),zv-mix(5.2,7.6,r)-f*.6),V(XV-.1,yz(zv)+mix(2.5,3.9,r),zv+7),mix(62,60,r),Math.sin(t*9)*.006*w*(1-f));A.light(V(XV,yz(zv),zv+16),34,.55,1,-.7);}
 wind.forEach(o=>{o.m.visible=t>=T3&&w>.15&&!(fall>.4);const u=((o.x+t*o.v*1.5)%1);o.m.position.set(XV-7+u*14,yz(zv)+.3+o.y*5,zv-3+o.z*17);o.m.material.opacity=.8*w*Math.sin(u*Math.PI);});
 k.render(t,{far:t<T3?170:150});O.logo(70,196,K);
 const pa3=k.proj(V(XA,yz(za)+2.15,za)),pv=k.proj(v.root.position.clone().add(V(0,2.15,0)));
 if(t<T1){O.tape("ventoux vs alpe d'huez",540,330,82,{rot:-.03});O.tape('same speed: 12 km/h',540,445,72,{bg:Y,fg:K,rot:.012});const e=cl((t-.35)/.2);O.tag(pa3[0],pa3[1],'alpe','13.8 km','#FF6B35',e);O.tag(pv[0],pv[1],'ventoux','21.5 km','#3FA7F5',e);}
 else if(t<T2){O.clock(hm(q),540,330,130);O.tag(pa3[0],pa3[1],'alpe',(KA-Math.min(q,KA)).toFixed(1)+' km','#FF6B35');O.tag(pv[0],pv[1],'ventoux',(KV-q).toFixed(1)+' km','#3FA7F5');}
 else if(t<T3){O.clock('1h09',540,330,150,true);O.tape("alpe d'huez: done. coffee.",540,470,66,{bg:K,e:(t-T2)/.18+.4});if(t>T2+.7)O.tape('ventoux: 7.7 km to go',540,575,66,{bg:'#3FA7F5',fg:K,rot:.015,e:(t-T2-.7)/.18});}
 else if(t<T5){O.clock(hm(Math.min(q,KV)),540,330,end?150:120,end);if(!end)O.tape(w>.4?'no trees. just wind.':'and then...',540,475,74,{e:w>.4?1:(t-T3)/.18});else O.tape('38 minutes later',540,480,70,{bg:W,fg:K,hand:true,e:cl((t-T4-.3)/.2),rot:.015});if(!fall)O.tag(pv[0],pv[1],'ventoux',(KV-Math.min(q,KV)).toFixed(1)+' km','#3FA7F5');else if(t>T4+1){O.tape('ow',pv[0],pv[1]-10,70,{hand:true,bg:W,fg:K,rot:-.08,e:(t-T4-1)/.15});}}
 else{O.tape('which one hurts more?',540,350,88,{rot:-.03,e:(t-T5)/.2});O.tape('comment A for alpe, V for ventoux',540,475,58,{hand:true,bg:Y,fg:K,rot:.012,e:(t-T5-.2)/.2});O.tape("alpe 8.1%, ventoux about 7.5% from bédoin",540,560,25,{rot:0,e:(t-T5-.3)/.3});}
});
