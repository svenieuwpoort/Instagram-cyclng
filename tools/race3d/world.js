// Cycl!ng 3D-wereld: berg met 21 haarspeldbochten, renners, publiek, dorp. Alles zelf gemodelleerd in code.
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
export {THREE};
let seed=5;export const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
export const cl=v=>Math.max(0,Math.min(1,v)),ss=(a,b,v)=>{const t=cl((v-a)/(b-a));return t*t*(3-2*t);},mix=(a,b,t)=>a+(b-a)*t;
export const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const hash=(i,j)=>{const s=Math.sin(i*127.1+j*311.7)*43758.5453;return s-Math.floor(s);};
const noise=(x,z)=>{const i=Math.floor(x),j=Math.floor(z),u=ss(0,1,x-i),v=ss(0,1,z-j);return mix(mix(hash(i,j),hash(i+1,j),u),mix(hash(i,j+1),hash(i+1,j+1),u),v)*2-1;};
export const mat=(c,o={})=>new THREE.MeshLambertMaterial({color:c,flatShading:true,...o});

// ---------- weg
export const LEGS=22,ZF=214,YT=120;
const pts=[V(0,0,-190),V(0,0,-120),V(0,0,-60),V(0,0,-22),V(-4,.1,-8)],RB=3.3;
for(let i=0;i<LEGS;i++){const s=i%2?1:-1,dz=190/LEGS,dy=YT/LEGS,w=k=>66-34*k/LEGS,z=i*dz,y=i*dy,x0=i?s*w(i):0,x1=-s*w(i+1),za=i?z+RB:0,zb=z+dz-RB,ya=i?y+dy*.1:.2,yb=y+dy*.9;
 for(const f of i?[.12,.36,.62,.88]:[.3,.62,.88])pts.push(V(mix(x0,x1,f),mix(ya,yb,f),mix(za,zb,f)));
 if(i<LEGS-1)for(let k=0;k<=4;k++){const a=k/4*Math.PI;pts.push(V(x1-s*RB*Math.sin(a),yb+dy*.2*k/4,z+dz-RB*Math.cos(a)));}}
pts.push(V(9,YT-.1,193),V(2.4,YT,199),V(0,YT,207),V(0,YT,222),V(0,YT,250));
export const curve=new THREE.CatmullRomCurve3(pts,false,'centripetal');curve.arcLengthDivisions=9000;
const NS=5000,S=curve.getSpacedPoints(NS),LEN=curve.getLength();
export const START=62; // meter vanaf begin van de curve
let iF=0;for(let i=0;i<=NS;i++)if(S[i].z>195&&S[i].z<ZF)iF=i;export const FIN=iF/NS*LEN,TOT=FIN-START;
export function road(d){const q=Math.max(0,Math.min(NS-.001,d/LEN*NS)),i=Math.floor(q),p=S[i].clone().lerp(S[i+1],q-i);const a=S[Math.max(0,i-3)],b=S[Math.min(NS,i+4)];return{p,t:b.clone().sub(a).normalize()};}
const cell=new Map(),key=(x,z)=>Math.floor(x/6)+','+Math.floor(z/6);S.forEach((p,i)=>{const k=key(p.x,p.z);(cell.get(k)||cell.set(k,[]).get(k)).push(i);});
export function near(x,z){let b=1e9,y=0;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const q of cell.get(key(x+i*6,z+j*6))||[]){const p=S[q],d=(p.x-x)**2+(p.z-z)**2;if(d<b){b=d;y=p.y;}}return[Math.sqrt(b),y];}

// ---------- terrein
function base(x,z){const ax=Math.abs(x),side=1-ss(78,190,ax)*.8;let h=z<0?0:z<190?z*YT/190:YT;h*=side;
 h+=noise(x*.06+9,z*.06)*2.2*ss(-160,20,z)+noise(x*.21,z*.21+4)*.8;
 if(z>225){const k=ss(225,262,z);h+=k*(100*Math.exp(-(((x-34)/62)**2)-(((z-318)/52)**2))+72*Math.exp(-(((x+66)/48)**2)-(((z-300)/50)**2))+(noise(x*.05,z*.05)*13+noise(x*.13,z*.13)*6));}
 if(z<-20)h+=ss(45,150,ax)*30*(.6+.4*noise(x*.03,z*.03));return h;}
export function ground(x,z){const[d,y]=near(x,z),k=ss(2.3,5.4,d);let h=base(x,z);if(z>196&&z<246&&Math.abs(x)<34)h=mix(YT,h,ss(26,34,Math.abs(x)));return d>7?h:mix(y-.1,h,k);}
const axis=(a)=>{const r=[];for(const[f,t,s]of a)for(let v=f;v<t-1e-6;v+=s)r.push(v);return r;};
function terrain(){const X=axis([[-330,-80,10],[-80,80,1.6],[80,331,10]]),Z=axis([[-260,-20,4],[-20,232,.95],[232,440,6]]);
 const g=new THREE.BufferGeometry(),pos=new Float32Array(X.length*Z.length*3),idx=[];let n=0;
 for(const z of Z)for(const x of X){const j=(Math.abs(x)<80&&z>-20&&z<232)?.0:2.4;const xx=x+(hash(x,z)-.5)*j,zz=z+(hash(z,x)-.5)*j;pos[n++]=xx;pos[n++]=ground(xx,zz);pos[n++]=zz;}
 const w=X.length;for(let j=0;j<Z.length-1;j++)for(let i=0;i<w-1;i++){const a=j*w+i;(i+j)%2?idx.push(a,a+w,a+1,a+1,a+w,a+w+1):idx.push(a,a+w,a+w+1,a,a+w+1,a+1);}
 g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setIndex(idx);const f=g.toNonIndexed();f.computeVertexNormals();
 const p=f.attributes.position,nn=f.attributes.normal,col=new Float32Array(p.count*3),c=new THREE.Color();
 const C=['#6E9A4C','#7FA955','#8FB05A','#B9AF5E','#9A917C','#837B6C','#F7F5EC'].map(q=>new THREE.Color(q));
 for(let i=0;i<p.count;i+=3){const x=(p.getX(i)+p.getX(i+1)+p.getX(i+2))/3,y=(p.getY(i)+p.getY(i+1)+p.getY(i+2))/3,z=(p.getZ(i)+p.getZ(i+1)+p.getZ(i+2))/3,h=hash(x*3.1,z*2.7),ny=nn.getY(i);
  if(y+h*9>172&&ny>.42)c.copy(C[6]);else if(ny<.36&&y>3||y+h*14>150)c.copy(C[h>.5?4:5]);else{const u=cl(y/125+(noise(x*.05,z*.05))*.22);c.copy(C[0]).lerp(C[2],cl(u*2)).lerp(C[3],cl(u*2-1)*.8);c.multiplyScalar(.93+h*.13);}
  for(let k=0;k<3;k++){col[(i+k)*3]=c.r;col[(i+k)*3+1]=c.g;col[(i+k)*3+2]=c.b;}}
 f.setAttribute('color',new THREE.BufferAttribute(col,3));const m=new THREE.Mesh(f,new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true}));m.receiveShadow=m.castShadow=true;return m;}
function ribbon(d0,d1,o0,o1,lift,m,step=.55){const n=Math.max(2,Math.ceil((d1-d0)/step)),pos=[],idx=[];for(let i=0;i<=n;i++){const{p,t}=road(d0+(d1-d0)*i/n),l=Math.hypot(t.x,t.z),nx=t.z/l,nz=-t.x/l;for(const o of[o0,o1])pos.push(p.x+nx*o,p.y+lift,p.z+nz*o);if(i<n){const a=i*2;idx.push(a,a+2,a+1,a+1,a+2,a+3);}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const r=new THREE.Mesh(g,m);m.side=THREE.DoubleSide;r.receiveShadow=true;return r;}
export function paint(text,d,o,len,wid,col='#F4F3EE'){const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d');x.scale(1,1.7);x.font='700 300px "Space Grotesk"';x.textAlign='center';x.textBaseline='middle';x.fillStyle=col;x.fillText(text,512,158,1000);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
 const m=new THREE.Mesh(new THREE.PlaneGeometry(wid,len),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,opacity:.9}));const r=road(d);m.rotation.order='YXZ';m.rotation.y=Math.atan2(r.t.x,r.t.z)+Math.PI;m.rotation.x=-Math.PI/2;m.position.copy(r.p).add(V(o,.16,0));return m;}

// ---------- mensen en renners
const cylG=new THREE.CylinderGeometry(1,1,1,7),UP=V(0,1,0);
function limb(g,m,r){const q=new THREE.Mesh(cylG,m);q.castShadow=true;q.r=r;g.add(q);return q;}
function put(q,a,b){const d=b.clone().sub(a),l=d.length();q.position.copy(a).addScaledVector(d,.5);q.scale.set(q.r,l,q.r);q.quaternion.setFromUnitVectors(UP,d.normalize());}
const ball=(g,m,r,p,sx=1,sy=1,sz=1)=>{const q=new THREE.Mesh(new THREE.SphereGeometry(r,10,8),m);q.scale.set(sx,sy,sz);q.position.copy(p);q.castShadow=true;g.add(q);return q;};
export function bike(col){const g=new THREE.Group(),K=mat('#181818'),F=mat(col),s=mat('#c9c6bd'),W=[];
 for(const z of[-.5,.5]){const w=new THREE.Group();const t=new THREE.Mesh(new THREE.TorusGeometry(.33,.032,6,22),K);t.rotation.y=Math.PI/2;t.castShadow=true;w.add(t);for(let i=0;i<4;i++){const a=i*Math.PI/4;const q=limb(w,s,.007);put(q,V(0,Math.sin(a)*.32,Math.cos(a)*.32),V(0,-Math.sin(a)*.32,-Math.cos(a)*.32));}w.position.set(0,.36,z);g.add(w);W.push(w);}
 const B=V(0,.29,-.06),ST=V(0,.87,-.25),HT=V(0,.88,.35),HL=V(0,.72,.4),R=V(0,.36,-.5),Fh=V(0,.36,.5);
 for(const[a,b,r]of[[B,ST,.026],[B,HL,.034],[ST,HT,.024],[ST,R,.015],[B,R,.018],[HL,Fh,.02],[HT,HL,.03]])put(limb(g,F,r),a,b);
 put(limb(g,K,.018),ST,V(0,.96,-.28));const sad=new THREE.Mesh(new THREE.BoxGeometry(.12,.05,.27),K);sad.position.set(0,.98,-.27);sad.castShadow=true;g.add(sad);
 put(limb(g,K,.018),HT,V(0,.94,.45));put(limb(g,K,.018),V(-.2,.95,.46),V(.2,.95,.46));for(const s of[-1,1]){put(limb(g,K,.018),V(s*.2,.95,.46),V(s*.2,.95,.56));put(limb(g,K,.018),V(s*.2,.95,.56),V(s*.2,.8,.54));}
 return{g,W,B};}
export function rider(col,{helmet='#F4F3EE',shorts='#1b1b1b',skin='#D9A177',frame='#222',belly=0,cap=null,tyre=false,tache=false}={}){const root=new THREE.Group(),lean=new THREE.Group();root.add(lean);const bk=bike(frame);lean.add(bk.g);const J=mat(col),Sk=mat(skin),Sh=mat(shorts),H=mat(helmet),K=mat('#181818'),So=mat('#F4F3EE');
 const body=new THREE.Group();lean.add(body);
 const L=[-1,1].map(s=>({s,th:limb(body,Sh,.082),sh:limb(body,Sk,.052),so:limb(body,So,.055),ft:ball(body,K,.06,V(0,0,0),.8,.7,1.9),cr:limb(lean,K,.018),ua:limb(body,J,.055),fa:limb(body,Sk,.042),kn:ball(body,Sh,.08,V(0,0,0)),hn:ball(body,Sk,.062,V(0,0,0),1,1.25,1)}));
 const tor=limb(body,J,.165),sho=ball(body,J,.17,V(0,0,0),1.15,.85,.85),hip=ball(body,Sh,.165,V(0,0,0),1.05,.9,.95),neck=limb(body,Sk,.055),head=ball(body,Sk,.125,V(0,0,0),.9,1.1,1),gz=(()=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(.2,.055,.05),mat('#181818'));b.position.set(0,.02,.105);const o=new THREE.Mesh(new THREE.BoxGeometry(.07,.02,.02),mat('#7A2F26'));o.position.set(0,-.07,.118);g.add(b,o);body.add(g);return g;})(),hel=ball(body,H,.155,V(0,0,0),.92,.72,1.28),ex=new THREE.Group(),bel=belly?ball(body,J,.2,V(0,0,0),1,.95,1.0):null;
 body.add(ex);if(cap){hel.visible=false;const c=mat(cap);const a=ball(ex,c,.165,V(0,.075,-.02),1,.5,1.12);const b=new THREE.Mesh(new THREE.BoxGeometry(.2,.03,.12),c);b.position.set(0,.05,.17);ex.add(b);}if(tache){const b=new THREE.Mesh(new THREE.BoxGeometry(.15,.035,.03),mat('#2a1d14'));b.position.set(0,-.035,.125);ex.add(b);}
 const ty=tyre?new THREE.Mesh(new THREE.TorusGeometry(.27,.028,5,18),mat('#3a332b')):null;if(ty)body.add(ty);
 // ph trapfase, st 0 zittend .. 1 staand, tired 0..1 hoofd omlaag
 return{root,lean,g:root,pose(ph,st=0,tired=0,up=0){const sw=Math.sin(ph)*st;lean.rotation.z=sw*.13;const hy=1.02+st*.2,hz=-.25+st*.2,HP=V(0,hy,hz),SP=V(0,1.39+st*.14,.17+st*.1);
  bk.W.forEach(w=>w.rotation.x=ph*2.2);put(tor,HP,SP);sho.position.copy(SP);hip.position.copy(HP);if(bel)bel.position.set(0,1.13,-.02);
  const hd=V(0,SP.y+.2-tired*.1,SP.z+.2+tired*.03);put(neck,SP,hd);head.position.copy(hd);head.rotation.x=tired*.5;gz.position.copy(hd);gz.rotation.x=tired*.5;hel.position.set(0,hd.y+.055,hd.z-.02);hel.rotation.x=.12+tired*.5;ex.position.copy(hd);ex.rotation.x=tired*.5;if(ty){ty.position.set(0,HP.y*.45+SP.y*.55,HP.z*.45+SP.z*.55);ty.rotation.set(.5,.5,0);}
  for(const l of L){const a=ph+(l.s>0?Math.PI:0),f=V(l.s*.12,bk.B.y+.17*Math.cos(a)+.04,bk.B.z+.17*Math.sin(a)),h=V(l.s*.1,hy-.02,hz+.02),d=f.clone().sub(h),D=Math.min(d.length(),.93+st*.02),q=.47+st*.06,u=d.normalize(),m=h.clone().addScaledVector(u,D/2),n=V(0,-u.z,u.y).multiplyScalar(-Math.sqrt(Math.max(0.0004,q*q-D*D/4)));if(n.z<0)n.multiplyScalar(-1);const kn=m.add(n);
   put(l.th,h,kn);l.kn.position.copy(kn);const an=kn.clone().lerp(f,.72);put(l.sh,kn,an);put(l.so,an,f);l.ft.position.copy(f).add(V(0,-.02,.05));put(l.cr,V(l.s*.07,bk.B.y,bk.B.z),V(l.s*.07,f.y-.04,f.z));
   const s0=V(l.s*.19,SP.y-.01,SP.z),ha=V(l.s*.2,.99,.55).lerp(s0.clone().add(V(l.s*.42,.62,-.02)),up),el=s0.clone().lerp(ha,.5).add(V(l.s*.07*(1+up),-.05,-.06));put(l.ua,s0,el);put(l.fa,el,ha);l.hn.position.copy(ha).add(V(0,.05*up,0));}},};}
export function sitter(col,{helmet='#F4F3EE',skin='#D9A177'}={}){const g=new THREE.Group(),J=mat(col),Sk=mat(skin),Sh=mat('#1b1b1b'),C=mat('#F4F3EE'),W=mat('#8C5B34');
 const box=(m,w,h,d,p,rx=0)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);q.position.copy(p);q.rotation.x=rx;q.castShadow=true;g.add(q);return q;};
 box(mat('#E8552D'),.62,.05,.95,V(0,.42,.05),-.12);box(mat('#E8552D'),.62,.05,1.0,V(0,.8,-.62),1.05);for(const s of[-1,1]){put(limb(g,W,.025),V(s*.33,0,.5),V(s*.33,.95,-.75));put(limb(g,W,.025),V(s*.33,0,-.65),V(s*.33,.6,.45));}
 put(limb(g,J,.17),V(0,.6,-.3),V(0,1.02,-.6));ball(g,J,.175,V(0,1.04,-.6),1.15,.85,.85);ball(g,Sh,.17,V(0,.58,-.26));
 for(const s of[-1,1]){put(limb(g,Sh,.085),V(s*.1,.58,-.24),V(s*.13,.66,.25));put(limb(g,Sk,.055),V(s*.13,.66,.25),V(s*.13,.2,.66));ball(g,mat('#181818'),.065,V(s*.13,.16,.72),.8,1.6,.9);put(limb(g,J,.058),V(s*.2,1.03,-.58),V(s*.31,.76,-.35));put(limb(g,Sk,.044),V(s*.31,.76,-.35),V(s*.12,.8,-.14));}
 const h=new THREE.Group();ball(h,Sk,.13,V(0,0,0),.9,1.1,1);ball(h,mat(helmet),.155,V(0,.055,-.03),.95,.72,1.2);const gl=new THREE.Mesh(new THREE.BoxGeometry(.21,.055,.05),mat('#181818'));gl.position.set(0,.015,.115);h.add(gl);h.position.set(0,1.27,-.64);g.add(h);return{g,head:h};}
export function crowd(list){const cap=new THREE.CapsuleGeometry(.24,.62,2,6);cap.translate(0,.62,0);const arm=(s)=>{const a=new THREE.CylinderGeometry(.07,.07,.62,5);a.rotateZ(-s*.45);a.translate(s*.34,1.28,0);return a;};
 const up=mergeGeometries([cap.toNonIndexed(),arm(1).toNonIndexed(),arm(-1).toNonIndexed()]),hd=new THREE.SphereGeometry(.17,7,6);hd.translate(0,1.36,0);const n=list.length,A=new THREE.InstancedMesh(up,mat('#fff'),n),B=new THREE.InstancedMesh(hd,mat('#fff'),n),c=new THREE.Color(),g=new THREE.Group();const sk=['#D9A177','#8C5B3C','#F0C5A0','#5C3A28'];
 list.forEach((p,i)=>{A.setColorAt(i,c.set(p.c));B.setColorAt(i,c.set(p.hat||sk[i%4]));});A.castShadow=B.castShadow=true;A.frustumCulled=B.frustumCulled=false;g.add(A,B);const m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler();
 return{g,upd(t,left=-1e9){list.forEach((p,i)=>{const go=p.leave&&left>p.leave?0.0001:1,j=Math.abs(Math.sin(t*7*p.v+p.ph))*.28*p.e;e.set(0,p.ry,Math.sin(t*5*p.v+p.ph)*.12*p.e);q.setFromEuler(e);m.compose(V(p.x,p.y+j,p.z),q,V(p.s*go,p.s*go,p.s*go));A.setMatrixAt(i,m);B.setMatrixAt(i,m);});A.instanceMatrix.needsUpdate=B.instanceMatrix.needsUpdate=true;}};}
export function cow(){const g=new THREE.Group(),W=mat('#F4F3EE'),K=mat('#2a2522'),P=mat('#E8A79A');const b=(m,w,h,d,x,y,z)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);q.position.set(x,y,z);q.castShadow=true;return q;};
 g.add(b(W,.75,.8,1.6,0,1.05,0),b(K,.77,.45,.5,0,1.2,.3),b(K,.77,.5,.35,0,1.0,-.55));for(const x of[-.26,.26])for(const z of[-.6,.6])g.add(b(W,.16,.7,.16,x,.35,z));g.add(b(P,.35,.18,.35,0,.6,-.35));
 const h=new THREE.Group();h.add(b(W,.42,.5,.5,0,0,.2),b(K,.2,.3,.3,-.15,.08,.2),b(P,.36,.24,.16,0,-.12,.5),b(K,.07,.07,.03,-.11,.1,.46),b(K,.07,.07,.03,.12,.1,.46),b(W,.24,.1,.1,-.31,.15,.08),b(W,.24,.1,.1,.31,.15,.08));const bell=b(mat('#FFD21F'),.16,.18,.16,0,-.42,.05);h.add(bell);h.position.set(0,1.6,.95);g.add(h);return{g,h};}
function box(m,w,h,d,x,y,z){const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;return q;}
export {box};
export function chalet(w,h,d,wall='#E9DFC8',roof='#7A4B33'){const g=new THREE.Group();g.add(box(mat(wall),w,h*.55,d,0,h*.275,0),box(mat('#9B6A43'),w*1.01,h*.45,d*1.01,0,h*.775,0));const s=new THREE.Shape();s.moveTo(-w*.68,0);s.lineTo(0,w*.42);s.lineTo(w*.68,0);const r=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:d*1.25,bevelEnabled:false}),mat(roof));r.position.set(0,h,-d*.625);r.castShadow=true;g.add(r);for(const x of[-.27,.27])for(const y of[.3,.78])g.add(box(mat('#3A4A55'),w*.17,h*.17,.05,x*w,y*h,d/2+.04));return g;}
export function sign(text,w,h,bg,fg,font='700 150px "Space Grotesk"'){const c=document.createElement('canvas');c.width=1024;c.height=Math.round(1024*h/w);const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,1024,c.height);x.font=font;x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.fillText(text,512,c.height*.54);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}));}
export function flag(cols,s=1){const g=new THREE.Group();put(limb(g,mat('#eee'),.03),V(0,0,0),V(0,2.7*s,0));const f=new THREE.Group();cols.forEach((c,i)=>{const q=new THREE.Mesh(new THREE.PlaneGeometry(1.3*s,.85*s/cols.length),new THREE.MeshLambertMaterial({color:c,side:THREE.DoubleSide}));q.position.set(.65*s,(2.65-.425/cols.length-i*.85/cols.length)*s,0);q.castShadow=true;f.add(q);});g.add(f);g.f=f;return g;}

export function drawnFlag(draw,s=1){const c=document.createElement('canvas');c.width=512;c.height=256;draw(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const g=new THREE.Group();put(limb(g,mat('#8C5B34'),.03),V(0,0,0),V(0,2.7*s,0));const geo=new THREE.PlaneGeometry(1.6*s,.8*s,6,1);const q=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({map:t,side:THREE.DoubleSide}));q.position.set(.8*s,2.25*s,0);q.castShadow=true;g.add(q);g.wave=(t,ph=0)=>{const p=geo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)/(1.6*s)+.5;p.setZ(i,Math.sin(t*9+ph-x*4)*.16*s*x);}p.needsUpdate=true;};return g;}
// koe om te verstoppen: in elke video staat er een
export function hidden(sc,p,ry=0,s=1){const c=cow();c.g.position.copy(p);c.g.rotation.y=ry;c.g.scale.setScalar(s);sc.add(c.g);return c;}

// ---------- scene
export function build({plain=false,top='#FFC90A',low='#FFF3BE',fog='#FFE98A',fn=170,ff=900}={}){const W=1080,H=1920;const r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFShadowMap;
 const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(50,W/H,.1,1600);sc.fog=new THREE.Fog(fog,fn,ff);
 const sky=new THREE.Mesh(new THREE.SphereGeometry(1200,24,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:new THREE.Color(top)},b:{value:new THREE.Color(low)}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;uniform vec3 a;uniform vec3 b;void main(){float h=p.y+.018*sin(p.x*9.+p.z*7.)+.01*sin(p.x*23.);float k=h<.10?0.:h<.24?.45:1.;gl_FragColor=vec4(mix(b,a,k),1.);\n#include <colorspace_fragment>\n}'}));sc.add(sky);
 const hemi=new THREE.HemisphereLight('#FFF6D8','#6b7a4a',1.7),sun=new THREE.DirectionalLight('#FFF0CF',2.6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;sc.add(hemi,sun,sun.target);
 if(!plain){sc.add(terrain());sc.add(ribbon(2,LEN-2,-1.75,1.75,.05,mat('#4B4A48',{flatShading:false})));const wl=()=>new THREE.MeshLambertMaterial({color:'#F4F3EE'});sc.add(ribbon(2,LEN-2,-1.6,-1.5,.09,wl()),ribbon(2,LEN-2,1.5,1.6,.09,wl()));
 for(let d=4;d<START+110;d+=6)sc.add(ribbon(d,d+2.4,-.05,.05,.09,wl(),.6));
 // bergen rondom
 for(let i=0;i<26;i++){const a=i/26*Math.PI*2+rnd()*.12,R=470+rnd()*170,h=110+rnd()*150,g=new THREE.ConeGeometry(90+rnd()*70,h,6,3),p=g.attributes.position;for(let k=0;k<p.count;k++){if(p.getY(k)<h/2-1){p.setX(k,p.getX(k)+(hash(k,i)-.5)*26);p.setZ(k,p.getZ(k)+(hash(i,k)-.5)*26);}}g.computeVertexNormals();const m=new THREE.Mesh(g,mat(i%2?'#B9A45C':'#A79A62'));m.position.set(Math.cos(a)*R,h/2-25,Math.sin(a)*R+60);sc.add(m);}
 const fl=new THREE.Mesh(new THREE.CircleGeometry(900,32),mat('#86A552'));fl.rotation.x=-Math.PI/2;fl.position.y=-3;sc.add(fl);
 // bomen
 {const c1=new THREE.ConeGeometry(1.15,2.6,6);c1.translate(0,2.0,0);const c2=new THREE.ConeGeometry(.82,2.1,6);c2.translate(0,3.4,0);const tr=new THREE.CylinderGeometry(.16,.2,1,5);tr.translate(0,.4,0);const T=[];let g=0;while(T.length<900&&g++<9000){const x=(rnd()-.5)*230,z=-190+rnd()*380,d=near(x,z)[0];if(d<3.9||(z<-10&&Math.abs(x)<13))continue;const y=ground(x,z);if(y>96||rnd()<y/130)continue;T.push([x,y-.15,z,.6+rnd()*.75]);}
  const A=new THREE.InstancedMesh(mergeGeometries([c1.toNonIndexed(),c2.toNonIndexed()]),mat('#fff'),T.length),B=new THREE.InstancedMesh(tr,mat('#6B4A33'),T.length),m=new THREE.Matrix4(),q=new THREE.Quaternion(),c=new THREE.Color();T.forEach((p,i)=>{q.setFromAxisAngle(UP,rnd()*6);m.compose(V(p[0],p[1],p[2]),q,V(p[3],p[3]*(.9+rnd()*.35),p[3]));A.setMatrixAt(i,m);B.setMatrixAt(i,m);A.setColorAt(i,c.set(['#2F6B3F','#3C7A45','#4A8648'][i%3]));});A.castShadow=B.castShadow=A.receiveShadow=true;A.frustumCulled=B.frustumCulled=false;sc.add(A,B);}}
 const light=(f,s,dx=-.55,dy=1,dz=-.6)=>{sun.target.position.copy(f);sun.position.copy(f).add(V(dx,dy,dz).normalize().multiplyScalar(260));const k=sun.shadow.camera;k.left=k.bottom=-s;k.right=k.top=s;k.near=10;k.far=620;k.updateProjectionMatrix();};
 const paint=inker(r,sc);return{r,sc,cam,sun,hemi,sky,light,paint};}

// ---------- losse bouwstenen voor vlakke scènes
export function instanced(geo,list,m=mat('#fff')){const I=new THREE.InstancedMesh(geo,m,list.length),M=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),c=new THREE.Color();list.forEach((p,i)=>{e.set(p.rx||0,p.ry||0,p.rz||0);q.setFromEuler(e);M.compose(V(p.x,p.y,p.z),q,V(p.sx||p.s||1,p.sy||p.s||1,p.sz||p.s||1));I.setMatrixAt(i,M);I.setColorAt(i,c.set(p.c||'#fff'));});I.castShadow=I.receiveShadow=true;I.frustumCulled=false;return I;}
export const treeGeo=()=>{const a=new THREE.ConeGeometry(1.15,2.6,6);a.translate(0,2,0);const b=new THREE.ConeGeometry(.82,2.1,6);b.translate(0,3.4,0);return mergeGeometries([a.toNonIndexed(),b.toNonIndexed()]);};
export const trunkGeo=()=>{const a=new THREE.CylinderGeometry(.16,.2,1,5);a.translate(0,.4,0);return a;};
export function strip(m,pts,w,lift=.05){const pos=[],idx=[];pts.forEach((p,i)=>{pos.push(p[0]-w/2,p[1]+lift,p[2],p[0]+w/2,p[1]+lift,p[2]);if(i){const a=i*2-2;idx.push(a,a+2,a+1,a+1,a+2,a+3);}});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();m.side=THREE.DoubleSide;const q=new THREE.Mesh(g,m);q.receiveShadow=true;return q;}
export function field(X,Z,yf,cf){const pos=[],col=[],c=new THREE.Color();const P=(i,j)=>{const x=X[i],z=Z[j];return[x,yf(x,z),z];};for(let j=0;j<Z.length-1;j++)for(let i=0;i<X.length-1;i++){const q=[[P(i,j),P(i,j+1),P(i+1,j)],[P(i+1,j),P(i,j+1),P(i+1,j+1)]];for(const t of q){const mx=(t[0][0]+t[1][0]+t[2][0])/3,mz=(t[0][2]+t[1][2]+t[2][2])/3;c.set(cf(mx,mz));c.multiplyScalar(.94+hash(mx*3,mz*2)*.12);for(const p of t){pos.push(...p);col.push(c.r,c.g,c.b);}}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true}));m.receiveShadow=true;return m;}
export const range=(a,b,s)=>{const r=[];for(let v=a;v<=b+1e-6;v+=s)r.push(v);return r;};
export {noise,hash,limb,put,ball};
export const stick=(g,m,r,a,b)=>{const q=limb(g,m,r);put(q,a,b);return q;};

// ---------- tekenstijl: elk beeld wordt een tekening. Inktlijnen (dubbel, wiebelend), stiftkleur die naast de lijn valt, papier.
export const FPS=12; // zoals tekenfilm 'op tweeën'
function inker(r,sc){const W=1080,H=1920,mk=(h)=>{const c=new THREE.WebGLRenderTarget(W,h,{samples:4,type:THREE.HalfFloatType}),n=new THREE.WebGLRenderTarget(W,h,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter});n.depthTexture=new THREE.DepthTexture(W,h,THREE.UnsignedIntType);return{c,n};},RT={};
 const nm=new THREE.MeshNormalMaterial({flatShading:true,side:THREE.DoubleSide}),q=new THREE.Scene(),oc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
 const U={tC:{value:null},tN:{value:null},tD:{value:null},res:{value:new THREE.Vector2()},nf:{value:new THREE.Vector2()},far:{value:160},s:{value:0},off:{value:0},fill:{value:1}};
 const m=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:U,vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`
uniform sampler2D tC,tN,tD;uniform vec2 res,nf;uniform float far,s,off,fill;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float dz(vec2 p){float z=texture2D(tD,p/res).x*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x));}
vec3 N(vec2 p){return texture2D(tN,p/res).xyz*2.-1.;}
vec3 S(vec2 p){return pow(clamp(texture2D(tC,p/res).rgb,0.,1.),vec3(.4545));}
float edge(vec2 p,float w){vec2 a=vec2(w,w),b=vec2(w,-w);float c=dz(p),d1=dz(p+a),d2=dz(p-a),d3=dz(p+b),d4=dz(p-b);
 float e=max(abs(d1+d2-2.*c),abs(d3+d4-2.*c))/c;float mn=min(c,min(min(d1,d2),min(d3,d4)));
 float k=min(dot(N(p+a),N(p-a)),dot(N(p+b),N(p-b)));
 float cd=max(length(S(p+a)-S(p-a)),length(S(p+b)-S(p-b)));
 float v=max(max(smoothstep(.02,.055,e),smoothstep(.35,.0,k)*step(mn,far*.35)),smoothstep(.34,.55,cd));
 return v*(1.-.9*smoothstep(far*.45,far,mn));}
void main(){vec2 g=gl_FragCoord.xy,p=g-vec2(0.,off);vec2 w=(vec2(n(g*.011+s*7.3),n(g*.011+s*3.1+40.))-.5)*9.+(vec2(n(g*.06+s*5.),n(g*.06+s*9.+9.))-.5)*2.6;
 vec2 w2=(vec2(n(g*.009+s*4.1+80.),n(g*.009+s*6.7+120.))-.5)*13.;
 float pr=mix(1.1,2.3,n(g*.013+20.));
 vec3 c=S(p+w*.55+vec2(4.,-3.));
 float st=n(vec2(dot(g,vec2(.94,.34))*.0045,dot(g,vec2(-.34,.94))*.085)+floor(s)*3.),st2=n(vec2(dot(g,vec2(.94,.34))*.012,dot(g,vec2(-.34,.94))*.33)+7.);
 float L=dot(c,vec3(.3,.59,.11));
 c=mix(vec3(L),c,1.06);c*=.93+.10*st+.045*st2;                       // stiftstreken
 float hl=abs(fract((g.x*.8+g.y*.6+w.x*1.6)/15.)-.5)*2.;float hm=smoothstep(.52,.18,L);c*=1.-.13*hm*smoothstep(.45,.75,hl+.25*(st2-.5));  // arcering in schaduw
 float pa=n(g*.55)*.5+n(g*1.3+9.)*.3+n(vec2(g.x*.09,g.y*.8))*.2;c*=.95+.09*pa;
 float miss=smoothstep(.70,.80,n(g*.30+s*2.)*.62+st*.42);c=mix(c,vec3(.965,.95,.90),miss*.34); // plekken waar de stift het papier mist
 float ink=max(edge(p+w,pr),.6*edge(p+w2*.8,pr*.7));ink*=.80+.28*n(g*.4+s);
 float dg=(g.x*.94+(1920.-g.y)*.34)/1670.,fr=smoothstep(dg-.02,dg+.05,fill*1.25-.06+(st-.5)*.34+(st2-.5)*.10);vec3 pap=vec3(.957,.941,.898)*(.95+.09*pa);c=mix(pap,c,fr);
 c=mix(c,vec3(.09,.08,.07),clamp(ink,0.,1.));gl_FragColor=vec4(c,1.);}`});
 const qm=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m);qm.frustumCulled=false;q.add(qm);r.shadowMap.autoUpdate=false;
 return(cam,{t=0,y=0,h=H,far=160,len=window.SC&&window.SC.len||99}={})=>{U.fill.value=Math.min(ss(-.06,.62,t),1-ss(len-.34,len-.02,t));const R=RT[h]||(RT[h]=mk(h));const clear=[];sc.traverse(o=>{if(o.isMesh&&o.visible&&(o.material.transparent||o.userData.noInk))clear.push(o);});r.shadowMap.needsUpdate=true;
  r.setRenderTarget(R.c);r.clear();r.render(sc,cam);clear.forEach(o=>o.visible=false);sc.overrideMaterial=nm;const f=sc.fog;sc.fog=null;r.setRenderTarget(R.n);r.clear();r.render(sc,cam);sc.overrideMaterial=null;sc.fog=f;clear.forEach(o=>o.visible=true);
  U.tC.value=R.c.texture;U.tN.value=R.n.texture;U.tD.value=R.n.depthTexture;U.res.value.set(W,h);U.nf.value.set(cam.near,cam.far);U.far.value=far;U.s.value=Math.floor(t*8+.001)%64+.5;U.off.value=H-y-h;
  r.setRenderTarget(null);r.setViewport(0,H-y-h,W,h);r.setScissor(0,H-y-h,W,h);r.setScissorTest(true);const ac=r.autoClear;r.autoClear=false;U.res.value.set(W,h);r.render(q,oc);r.autoClear=ac;r.setScissorTest(false);r.setViewport(0,0,W,H);};}
