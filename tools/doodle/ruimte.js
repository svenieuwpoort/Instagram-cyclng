// ruimte.js  proef 28-12-2026 (Sven: "Wel 3D? Mag wat mij betreft maar in kleine stapjes en het moet niet AI achtig lijken").
// Onder de tekening zit een echte 3D-wereld (x = rijrichting, y = omhoog, z = naar de kijker toe), maar elke lijn en elk vlak wordt nog door de gewone stift getrokken: D.line, D.shape, D.limb.
// Geen glans, geen verloop, geen verlichting uit de computer. Eenheid = straal van een wiel. th 0 = gewoon van opzij (het oude beeld), 90 = van achteren, -90 = van voren.
window.Ruimte=(D,C)=>{const x=D.x,K=D.K,W=D.WH,cl=D.cl,NEAR=.8;let e=[0,0,0],R=[1,0,0],U=[0,1,0],F=[0,0,-1],f=1500,CX=540,CY=1120;const MK={};
 const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nm=a=>{const l=Math.hypot(...a);return a.map(v=>v/l);},mix3=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
 const q=P=>{const a=sub(P,e);return[dot(a,R),dot(a,U),dot(a,F)];},pr=a=>[CX+f*a[0]/a[2],CY-f*a[1]/a[2]],hx=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-k)+parseInt(b.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join('');
 const Z=P=>q(P)[2],p=P=>pr(q(P)),sc=P=>f/Math.max(NEAR,Z(P)),lw=P=>Math.max(4,Math.min(24,sc(P)*.11));
 const runs=Ps=>{const A=Ps.map(q),r=[];let c=[];for(let i=0;i<A.length;i++){const a=A[i],b=A[i+1];if(a[2]>NEAR)c.push(a);if(b&&(a[2]>NEAR)!=(b[2]>NEAR)){const k=(NEAR-a[2])/(b[2]-a[2]),m=mix3(a,b,k);m[2]=NEAR+1e-4;c.push(m);if(a[2]>NEAR){r.push(c);c=[];}}}if(c.length>1)r.push(c);return r;};
 const poly=Ps=>{const A=Ps.map(q),r=[];for(let i=0;i<A.length;i++){const a=A[i],b=A[(i+1)%A.length];if(a[2]>NEAR)r.push(a);if((a[2]>NEAR)!=(b[2]>NEAR)){const k=(NEAR-a[2])/(b[2]-a[2]),m=mix3(a,b,k);m[2]=NEAR+1e-4;r.push(m);}}return r;};
 // afsnijden op de rand van het beeld (met wat ruimte), zodat vlakken en lijnen vlak bij de camera recht blijven
 const RX=[-160,1240],RY=[380,2080],snij=(P,dicht)=>{for(const[i,g,k]of[[0,RX[0],1],[0,RX[1],-1],[1,RY[0],1],[1,RY[1],-1]]){const r=[],n=P.length,in_=a=>(a[i]-g)*k>=0;for(let j=0;j<n;j++){const a=P[j],b=P[(j+1)%n];if(in_(a))r.push(a);if((dicht||j<n-1)&&in_(a)!=in_(b)){const u=(g-a[i])/(b[i]-a[i]);r.push([a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u]);}}P=r;if(!P.length)break;}return P;};
 const hull=P=>{P=P.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const h=[],g=(L)=>{const s=h.length;for(const v of L){while(h.length>=s+2){const a=h[h.length-2],b=h[h.length-1];if((b[0]-a[0])*(v[1]-a[1])-(b[1]-a[1])*(v[0]-a[0])<=0)h.pop();else break;}h.push(v);}h.pop();};g(P);g(P.slice().reverse());return h;};
 const ziet=(P,n)=>dot(n,nm(sub(e,P)));
 const T={
  camera(o){const a=o.th*Math.PI/180,L=o.look;e=[L[0]-o.d*Math.sin(a),o.h,L[2]+o.d*Math.cos(a)];F=nm(sub(L,e));R=nm(cr(F,[0,1,0]));U=cr(R,F);f=o.f;CX=o.cx??540;CY=o.cy??1120;},
  p,Z,sc,lw,ziet,hull,hx,get e(){return e;},
  horizon(){const g=nm([F[0],0,F[2]]);return CY-f*dot(g,U)/dot(g,F);},
  // lijn in de ruimte; dikte loopt mee met de afstand
  lijn(Ps,o={}){for(const r of runs(Ps)){const m=r.reduce((s,a)=>s+a[2],0)/r.length;const P=snij(r.map(pr),0);if(P.length>1)D.line(P,{am:1.2,c:false,...o,w:Math.max(o.min||3.5,Math.min(o.dik||30,(o.w||.11)*f/m))});}},
  // lange rechte lijn naar de verte: in stukken, elk stuk zo dik als het ver weg is
  verlijn(A,B,o={}){const n=o.n||7;for(let i=0;i<n;i++){const k=j=>Math.pow(j/n,2.2);T.lijn([mix3(A,B,k(i)),mix3(A,B,Math.min(1,k(i+1)*1.02))],{...o,s:(o.s||0)+i});}},
  vlak(Ps,fill,o={}){const r=poly(Ps);if(r.length<3)return;const P=snij(r.map(pr),1);if(P.length>2)D.shape(P,{fill,solid:true,c:false,am:1.2,w:0,sh:0,...o});},
  // romp: strak vel om een paar bollen heen, [[punt,straal],..]
  romp(B,fill,o={}){const P=[];for(const[c,r]of B){const a=p(c),s=sc(c)*r;for(let i=0;i<18;i++)P.push([a[0]+Math.cos(i*Math.PI/9)*s,a[1]+Math.sin(i*Math.PI/9)*s]);}D.shape(hull(P),{fill,c:false,am:1.8,w:lw(B[0][0]),...o});},
  arm(Ps,w,col,o={}){if(Ps.some(P=>Z(P)<NEAR))return;const s=sc(Ps[Ps.length>>1]);D.limb(Ps.map(p),w*s,col,{lw:Math.max(4,s*.11),...o});},
  schaduw(P,a,b,s=1){const r=[];for(let i=0;i<20;i++)r.push([P[0]+a*Math.cos(i*Math.PI/10),.02,P[2]+b*Math.sin(i*Math.PI/10)]);T.vlak(r,'rgba(20,10,45,.24)',{s});},
  // renner als echt poppetje met gewrichten; zelfde maten als C.rider, dus van opzij is het de oude tekening
  renner(O,o={}){const Q=o.s||200,ph=o.ph||0,st=o.stand||0,moe=o.tired||0,bob=Math.sin(ph*2)*.045*(1+moe*1.5),le=o.leun||0,sk=C.SK,col=o.col||'#ff5fa2',b=o.belly||0;
   const vo=F[0]<-.5,broek=vo?'#4a4350':'#2b2622';const V=(u,y,z=0)=>{const c=Math.cos(le),s=Math.sin(le);return[O[0]+u,O[1]+y*c-z*s,O[2]+z*c+y*s];};
   const HP=[-.5+st*.35,3+st*.45-bob],SH=[.45+st*.3,4.35+st*.15-bob*.6],HD=[.98+st*.25+moe*.1,5.2+st*.1-moe*.45-bob*.6],mid=V(0,3),L=lw(mid),s0=sc(mid),zij=Math.abs(F[2]),D_=[];const add=(P,k,g)=>D_.push([Z(P)+k,g]);
   T.schaduw([O[0],0,O[2]],2.5,.5,Q+70);
   for(const[i,u]of[[0,-1.45],[1,1.45]])add(V(u,1),0,()=>{const r=[];for(let j=0;j<24;j++)r.push(V(u+.98*Math.cos(j*Math.PI/12),1+.98*Math.sin(j*Math.PI/12)));D.shape(r.map(p),{w:Math.max(L*1.25,s0*.15)*(vo?.78:1),s:Q+30+i,c:false,am:1.4});if(!(vo&&!i))for(let k=0;k<3;k++){const a=-ph*1.7+k*Math.PI/3;T.lijn([V(u+.9*Math.cos(a),1+.9*Math.sin(a)),V(u-.9*Math.cos(a),1-.9*Math.sin(a))],{w:.042,s:Q+34+k,am:.8});}});
   const A=V(-1.45,1),B=V(-.12,1.02),S=V(-.62,2.5),N=V(.95,2.4),fr={w:vo?.09:.15,am:1};
   add(V(-.3,1.8),0,()=>{if(!vo)for(const z of[-.1,.1]){T.lijn([V(-1.45,1,z),V(-.12,1.02,z*.5)],{...fr,w:.12,s:Q+39});T.lijn([V(-1.45,1,z),V(-.62,2.5,z*.4)],{...fr,w:.12,s:Q+40});}T.lijn([B,S,V(-.68,2.78)],{...fr,s:Q+41});T.lijn([B,N],{...fr,s:Q+42});T.lijn([S,V(.92,2.55)],{...fr,s:Q+43});});
   add(V(-.7,2.85),-.05,()=>T.romp([[V(-.92,2.84,.15),.1],[V(-.92,2.84,-.15),.1],[V(-.35,2.82),.08]],K,{solid:true,w:L*.7,s:Q+45,sh:0}));
   add(V(1.3,1.9),0,()=>{for(const z of[-.12,.12])T.lijn([V(1.45,1,z),V(1.05,2.25,z*.6)],{...fr,w:vo?.08:.13,s:Q+44});T.lijn([V(1.02,2.2),V(.9,2.95)],{...fr,s:Q+46});});
   add(V(1.2,2.8),-.1,()=>T.lijn([V(1.2,2.42,-.42),V(1.5,2.62,-.42),V(1.36,2.94,-.42),V(.95,2.95,-.32),V(.95,2.95,.32),V(1.36,2.94,.42),V(1.5,2.62,.42),V(1.2,2.42,.42)],{w:.12,s:Q+47,am:1,c:true}));
   for(const z of[-1,1]){const a=ph+(z<0?Math.PI:0),FT=[-.12+.5*Math.cos(a),1.02-.5*Math.sin(a)],k=C.ik([HP[0],-HP[1]],[FT[0],-FT[1]],1.32,1.32,1),kn=[k[0],-k[1]],zz=z*.24;add(V((HP[0]+FT[0])/2,2,zz*1.3),.7*(1-zij),()=>{T.arm([V(...HP,zz),V(...kn,z*.33)],.36,broek,{s:Q+20+z});T.arm([V(...kn,z*.33),V(FT[0],FT[1]+.05,z*.27)],.2,sk,{s:Q+22+z});T.romp([[V(FT[0]-.16,FT[1]-.06,z*.27),.13],[V(FT[0]+.3,FT[1]-.09,z*.3),.11]],K,{solid:true,w:L*.5,s:Q+24+z,sh:0});});}
   // romp met buikje, rugzakken en 'me' op de rug
   add(V((HP[0]+SH[0])/2,3.7),-.02,()=>{T.romp([[V(HP[0]-.02,HP[1]+.2,.2),.34],[V(HP[0]-.02,HP[1]+.2,-.2),.34],[V(SH[0]-.08,SH[1]-.12,.36),.28],[V(SH[0]-.08,SH[1]-.12,-.36),.28],[V(HP[0]+.42+b*.28,HP[1]+.62-b*.1),.3+b*.14]],col,{s:Q+1,w:L});
    const d=nm([SH[0]-HP[0],SH[1]-HP[1],0]),n=[-d[1],d[0],0],zi=ziet(V(0,3.7),n);if(zi>.35){const G=(k,z)=>V(HP[0]+d[0]*k+n[0]*.34,HP[1]+.1+d[1]*k+n[1]*.34,z);T.lijn([G(.62,-.34),G(.62,.34)],{w:.06,s:Q+60,col:'#c2417f'});for(const z of[-.12,.12])T.lijn([G(.62,z),G(.2,z)],{w:.05,s:Q+61+z,col:'#c2417f'});const m=p(G(1.0,0));D.text('me',m[0],m[1]+s0*.2,s0*.42,{s:Q+63});}});
   for(const z of[-1,1]){const S1=V(SH[0]-.02,SH[1]-.12,z*.44),H=V(1.36,3.0,z*.42),E=V((SH[0]+1.36)/2-.12,(SH[1]+3)/2-.38,z*.92),M=mix3(S1,E,.62);add(mix3(E,H,.3),z*.02*F[2],()=>{T.arm([M,E,H],.17,sk,{s:Q+7+z});T.arm([S1,M],.3,col,{s:Q+10+z});T.romp([[H,.13]],o.hands||sk,{solid:true,w:L*.7,s:Q+13+z,sh:0});});}
   // hoofd: bol met helm, ogen en mond liggen op de bol en verdwijnen dus vanzelf achter de rand
   const ti=moe*.5+(o.nek||0),dr=o.draai||0,hc=V(HD[0],HD[1]),HV=v=>{let[a,b,c]=v;const x1=a*Math.cos(ti)+b*Math.sin(ti),y1=-a*Math.sin(ti)+b*Math.cos(ti);return[x1*Math.cos(dr)-c*Math.sin(dr),y1,x1*Math.sin(dr)+c*Math.cos(dr)];},H=(a,b,r)=>{const v=HV([r*Math.cos(b)*Math.cos(a),r*Math.sin(b),r*Math.cos(b)*Math.sin(a)]);return[hc[0]+v[0],hc[1]+v[1],hc[2]+v[2]];},vis=(a,b,m=.12)=>{const P=H(a,b,.62);return ziet(P,nm(sub(P,hc)))>m;};
   const kc=sub(e,hc),ko=Math.atan2(-kc[0]*Math.sin(dr)+kc[2]*Math.cos(dr),kc[0]*Math.cos(dr)+kc[2]*Math.sin(dr)),mee=Math.max(-.46,Math.min(.46,ko*.3));
   add(mix3(V(...SH),hc,.5),-.05,()=>T.arm([V(SH[0]+.02,SH[1]-.1),V(HD[0]-.12,HD[1]-.3)],.3,sk,{s:Q+18}));
   add(hc,-.3,()=>{const s=sc(hc);D.circ(...p(hc),s*.62,{fill:sk,solid:true,w:L,s:Q+8,am:2});
    for(const z of[-1,1])if(vis(z*1.05,-.3)&&moe>.45){const m=p(H(z*1.05,-.3,.6));D.circ(...m,s*.12,{fill:'#f0806a',solid:true,w:0,s:Q+48+z,am:.8});}
    // mond: het deel dat je kunt zien
    const hap=o.mond=='o',a0=hap?.3:o.mond=='lach'?.62:.5,bo=hap?-.4:-.3,be=hap?-.78:-.74,rij=[];for(let a=-a0;a<=a0+.01;a+=a0/6)if(vis(a+mee,-.5,.04))rij.push(a+mee);if(rij.length>2&&o.mond=='lach')D.line(rij.map(a=>p(H(a,-.68+.3*Math.pow((a-mee)/a0,2),.62))),{w:L*.75,s:Q+50,am:.8});else if(rij.length>2){const P=[...rij.map(a=>H(a,bo,.62)),...rij.slice().reverse().map(a=>H(a,be,.62))].map(p);D.shape(P,{fill:hap?K:W,solid:true,w:L*.42,s:Q+50,c:hap,am:.8,sh:0});if(!hap){D.line(rij.map(a=>p(H(a,-.52,.62))),{w:L*.26,s:Q+51,am:.4});for(let a=-.4+mee;a<.5+mee;a+=.2)if(a>rij[0]&&a<rij[rij.length-1])D.line([p(H(a,bo,.62)),p(H(a,be,.62))],{w:L*.24,s:Q+52+a-mee,am:.4});}}
    for(const z of[-1,1]){const oa=o.schrik?.58:.72,ob=o.schrik?.04:-.1;if(!vis(z*oa+mee,ob))continue;const m=p(H(z*oa+mee,ob,.62));if(o.schrik){D.circ(...m,s*.2,{fill:W,solid:true,w:L*.7,s:Q+54+z,am:.6,sh:0});D.dot(m[0]+s*.02*z,m[1]+s*.03,L*.5);}else D.dot(...m,L*.66);}
    if(vis(0,-.05,-.75)){const n0=H(0,-.02,.56),n1=H(0,-.12,.82);D.limb([p(n0),p(n1)],s*.17,sk,{lw:L*.8,s:Q+56});}
    const hp=[];for(let a=0;a<24;a++)for(const b of[0,.35,.75,1.2,1.57]){const A=a*Math.PI/12,v=HV([.8*Math.cos(b)*Math.cos(A)-.05,.2+.1*Math.cos(b)*Math.cos(A)+.66*Math.sin(b),0.64*Math.cos(b)*Math.sin(A)]);hp.push(p([hc[0]+v[0],hc[1]+v[1],hc[2]+v[2]]));}D.shape(hull(hp),{fill:o.helmet||W,solid:true,w:L,s:Q+57,c:false,am:1.8});
    for(const z of[-.92,-.46,0,.46,.92]){let r=[];const pt=a=>{const c=Math.sqrt(1-z*z*.75),l=[.8*c*Math.cos(a),.66*c*Math.sin(a),.64*z],v=HV([l[0]-.05,l[1]+.2+.1*c*Math.cos(a),l[2]]),P=[hc[0]+v[0],hc[1]+v[1],hc[2]+v[2]],n=HV([l[0]/.64,l[1]/.44,l[2]/.41]);return[P,ziet(P,nm(n))>.4];};for(let a=.7;a<2.5;a+=.15){const[P,g]=pt(a);if(g)r.push(p(P));}if(r.length>3)D.line(r,{w:L*.8,s:Q+58+z,am:.8});}});
   D_.sort((a,b)=>b[0]-a[0]).forEach(a=>a[1]());},
  // koe in de ruimte; de kop is altijd de kop uit het logo
  koe(O,k,o={}){const Q=o.s||90,V=(u,y,z=0)=>[O[0]+u*k,O[1]+y*k,O[2]+z*k],m=V(0,1.8),L=lw(m),g=o.gal||0,D_=[];if(Z(m)<NEAR+2*k)return;const add=(P,j,h)=>D_.push([Z(P)+j,h]);T.schaduw([O[0],0,O[2]],1.9*k,.7*k,Q+70);
   for(const u of[-1.05,1])for(const z of[-.38,.38])add(V(u,.7,z),.3*k,()=>{const w=Math.sin(g+(u>0?1.2:0)+z)*.55;T.arm([V(u,1.4,z),V(u+w*.5,.75,z),V(u+w,.1+Math.max(0,Math.cos(g+(u>0?1.2:0)+z))*.3,z)],.2*k,W,{s:Q+u+z});});
   add(V(-1.7,1.9),0,()=>T.lijn([V(-1.7,2.2),V(-2.05,1.7+.2*Math.sin(g)),V(-2.0,1.0)],{w:.1*k,s:Q+3,c:true}));
   add(m,0,()=>{T.romp([[V(-.35,1.2),.26*k]],'#ff9cc4',{solid:true,w:L*.7,s:Q+15,sh:0});T.romp([[V(-1.1,1.8,.2),.6*k],[V(-1.1,1.8,-.2),.6*k],[V(1.0,1.85,.2),.58*k],[V(1.0,1.85,-.2),.58*k]],W,{solid:true,s:Q+4,w:L});
    for(const z of[-1,1])if(ziet(m,[0,0,z])>.3)for(const[u,y,r]of[[-.9,2.0,.34],[.15,1.65,.28],[.75,2.15,.24]])D.shape([...Array(12).keys()].map(i=>p(V(u+r*1.2*Math.cos(i*Math.PI/6),y+r*Math.sin(i*Math.PI/6),z*.72))),{fill:K,solid:true,w:0,s:Q+5+u,sh:0});});
   add(V(1.7,2.7),-.9*k,()=>{const h=V(1.55,2.75),s=sc(h)*k,a=p(h),z=Math.round(s/12)*12+12,key='k'+z;if(!MK[key]){const c=document.createElement('canvas');const I=Ink(c,Math.ceil(3.1*z),Math.ceil(3.3*z),2);I.x.translate(1.5*z,1.55*z);I.x.scale(z*.0031,z*.0031);vaart(I,{los:1,w:28,tong:o.tong||0,stuur:1});MK[key]=c;}x.save();x.translate(...a);x.rotate((o.nod||0)-.05);x.drawImage(MK[key],-1.5*s,-1.55*s,3.1*s,3.3*s);x.restore();});
   D_.sort((a,b)=>b[0]-a[0]).forEach(a=>a[1]());},
  // bergen op een grote ring om ons heen: ver weg, dus ze schuiven bijna niet
  berg(az,r,y0,S,c,o={}){const a=az*Math.PI/180,P=[r*Math.cos(a),y0,r*Math.sin(a)];if(Z(P)<20)return;const m=p(P),s=S*sc(P);if(m[0]<-s*1.4||m[0]>1080+s*1.4)return;const[X,Y]=m,w=o.w||6,q=o.s||az,ln=o.lijn||'#4b4675';D.shape([[X-s*1.1,Y],[X-s*.45,Y-s*.95],[X,Y-s*1.5],[X+s*.5,Y-s*.8],[X+s*1.15,Y]],{fill:c,solid:true,w,col:ln,s:q,am:2,sh:Math.min(70,s*.22)});if(o.sn!==0)D.shape([[X-s*.3,Y-s*1.12],[X,Y-s*1.5],[X+s*.28,Y-s*1.1],[X+s*.08,Y-s*1.2],[X-s*.08,Y-s*1.02]],{fill:W,solid:true,w:w-1,col:ln,s:q+1,c:false,am:1.5});},
  wolk(az,r,y,S,q){const a=az*Math.PI/180,P=[r*Math.cos(a),y,r*Math.sin(a)];if(Z(P)<20)return;const m=p(P);if(m[0]>-300&&m[0]<1380)C.cloud(m[0],m[1],S*sc(P),{s:q});}};return T;};
