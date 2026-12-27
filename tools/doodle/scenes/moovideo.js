// The Weekly Moo als video. De krant leeft: elk vak speelt zijn grap af zodra de camera er is. Slot loopt door naar het begin.
// V = [onderdeel, van, tot, midden x en y op de pagina, breedte in beeld, scheef]
window.MV=[['heel',1.15,3.35,750,1060,1640,0],['p',3.35,6.75,850,1190,1170,-.01],['a',6.75,8.95,268,1790,520,.02],['b',8.95,11.2,746,1790,520,-.02],['w',11.2,13.3,1231,1668,520,.018],['v',13.3,14.9,1231,1892,520,-.018],['z',14.9,17.1,750,1060,1640,0]];
if(window.MOO&&MOO.fx)MV[1][3]=MOO.fx; // editie kan de camera op de foto naar links of rechts zetten
go(20.8,(t,D,C)=>{const x=D.x,K=D.K,W=D.WH,Q=window.MOO,V=window.MV,E=V[V.length-1][2],M=D.moo||(D.moo=MOOTEKEN(D,C)),R=M.R,A={};D.begin(t);
 for(const[k,a,b]of V)A[k]=Math.max(0,Math.min(t,b)-a);if(t>=V[V.length-1][1])A.p=1; // koe weer op de foto, anders klopt het aantal niet
 const leg=(px,py,s,rot,sx=540,sy=870)=>{x.save();x.translate(sx,sy);x.rotate(rot);x.scale(s,s);x.translate(-px,-py);x.fillStyle='rgba(60,35,0,.28)';x.fillRect(22,26,1500,2120);KRANT(D,C,t,A);x.restore();},
 // kleine krant die door de lucht vliegt: een keer getekend
 mini=(px,py,s,rot)=>{if(!window.MINI){const c=document.createElement('canvas'),d=Pen(c),k=Cast(d);Object.assign(k,Props(d,k));c.width=750;c.height=1060;d.x.scale(.5,.5);KRANT(d,k,0,{});window.MINI=c;}x.save();x.translate(px,py);x.rotate(rot);x.scale(s,s);x.drawImage(window.MINI,-750,-1060,1500,2120);x.strokeStyle=K;x.lineWidth=8/Math.max(s,.12);x.strokeRect(-750,-1060,1500,2120);x.restore();},
 rol=(px,py,s,rot)=>{x.save();x.translate(px,py);x.rotate(rot);D.limb([[-s,0],[0,2],[s,0]],s*.62,W,{lw:7,s:20});D.line([[-s*.1,-s*.3],[-s*.1,s*.3]],{w:s*.3,col:M.B,s:21,am:1});x.restore();},
 ster=(px,py,r)=>{for(let j=0;j<9;j++){const a=j*.698+.2;D.line([[px+Math.cos(a)*r*.6,py+Math.sin(a)*r*.6],[px+Math.cos(a)*r,py+Math.sin(a)*r]],{w:12,col:j%2?R:K,s:30+j,am:1});}},
 straat=()=>{C.ground(1500);C.speed(1562,900,t,{n:3});};
 if(t<V[0][1]){// de koe gooit de krant naar je hoofd
  C.logo(62,196,44);M.F('extra! extra!',540,410,150,{max:930,ol:28,col:W,k:.24,s:3});D.text(Q.hook||Q.head.join(' '),540,530,80,{col:R,s:4});straat();const g=Math.min(1,Math.max(0,(t-.12)/.3));M.bezorger(mix(250,620,t/1.15),1500,112,t,{gooi:ease(g)});
  const q=(t-.38)/.77;if(q<=0)rol(mix(250,620,t/1.15)+mix(40,215,ease(g)),mix(840,900,ease(g)),62,-.5+g);else{const e=Math.pow(q,1.7);mini(mix(760,540,q),mix(860,870,q)-Math.sin(q*3.14)*130,mix(.05,1080/1640,e),(1-q)*-12.6);}return;}
 if(t<E){const i=V.findIndex(v=>t>=v[1]&&t<v[2]),b=V[i],a=V[Math.max(0,i-1)],d=t-b[1],e=i?ease(d/.36):1,k=[3,4,6].map(n=>mix(a[n],b[n],e)),w=mix(a[5],b[5],e)*(i?1+Math.sin(Math.PI*Math.min(1,d/.36))*.22:1),duw=1+d*.014,st=!i&&d<.3?(1-d/.3)*Math.sin(d*70):0;leg(k[0],k[1],1080/w*duw*(1+st*.03),k[2]+st*.02);if(!i&&d<.25)ster(540,870,760);
  // vergrootglas zoekt de koeien
  if(b[0]=='z'&&d>.25){const s=1080/w*duw,r=205,H=[[1500,1900],...(Q.zoek||(Q.hide||[]).slice(1,4)).map(h=>[h[0],h[1]-h[2]*1.6]),[1500,1700]],q=Math.min(H.length-1.001,(d-.25)/1.95*(H.length-1)),j=Math.floor(q),f=ease((q-j)*1.5),X=mix(H[j][0],H[j+1][0],f),Y=mix(H[j][1],H[j+1][1],f),gx=540+(X-750)*s,gy=870+(Y-1060)*s;D.line([[gx+r*.72,gy+r*.72],[gx+r*1.55,gy+r*1.55]],{w:52,s:90,am:1});D.line([[gx+r*.95,gy+r*.95],[gx+r*1.5,gy+r*1.5]],{w:30,col:M.P,s:90,am:1});x.save();x.beginPath();x.arc(gx,gy,r,0,7);x.clip();leg(X,Y,s*3.1,0,gx,gy);x.restore();D.circ(gx,gy,r,{w:26,s:91});D.circ(gx,gy,r,{w:9,col:W,s:91});}return;}
 // slot: rustig de krant lezen, tot de volgende editie komt
 const u=t-E,au=u-2.62;C.logo(62,196,44);D.text(Q.ask[0],540,380,120,{p:on(u,-.1,.3)});D.text(Q.ask[1],540,520,120,{col:R,p:on(u,.15,.3)});C.ground(1500);const y=1500;
 C.chair(800,y,126);C.guy(800,y,126,{sit:true,col:M.P,helmet:W,belly:1,s:100,flip:true,mouth:au>0?'open':'smile',nod:au>0?.35*Math.max(0,1-au*1.2):.06,rh:[1.5,-2.5],lh:[1.2,-2.0]});
 const val=Math.max(0,au);mini(570-val*60,1130+val*val*900,.2,-.06-val*1.2);D.line([[960,1290],[1090,1286]],{w:13,s:50});D.line([[1022,1290],[1024,1500]],{w:13,s:51});C.cup(1010,1282,60,{s:52});
 const kx=mix(-330,560,(u-1.0)/2.7);if(u>1.0){const g=ease((u-2.0)/.3);M.bezorger(kx,1610,98,t,{gooi:u>1.7?g:0});const q=(u-2.24)/.38;if(q<=0)rol(kx+mix(32,190,g),1610-mix(552,530,g),54,-.5+g);else if(q<1)rol(mix(kx+200,790,q),mix(1070,905,q)-Math.sin(q*3.14)*110,54,q*9);else rol(790+au*330,895-760*au+1650*au*au,54,9+au*9);}
 if(au>0&&au<.45)ster(790,900,190);if(au>.1)M.F('bonk',640,770,130,{ol:24,col:W,k:.25,rot:-.08,s:5});
});
