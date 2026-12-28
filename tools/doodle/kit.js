// go(len, (t,D,C)=>{...}) tekent beeld op tijd t. on(t,a,d) = 0..1 voortgang vanaf a seconden, duur d
window.on=(t,a,d=.4)=>Math.max(0,Math.min(1,(t-a)/d));window.mix=(a,b,t)=>a+(b-a)*t;window.ease=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v);};
window.go=(len,f)=>{const cv=document.createElement('canvas');const D=Pen(cv),C=Cast(D);Object.assign(C,Props(D,C));
 // niveau 4: eerst de hele video droog nalopen (niets tekenen), dan weten we per deel waar de grond en de titels zitten. Een deel = alles met dezelfde eerste tekst. WERELD=0 zet het uit
 let DEEL=null,deel=null;const droog=t=>{const m=D.meet={};D.wereldAan=0;try{f(t,D,C);}catch(e){}D.meet=null;D.x.setTransform(1,0,0,1,0,0);return m;},telt=m=>m.y!=null&&(!m.vol||m.o.toch)&&m.papier=='#FFD21F'&&m.o.land!==0;
 D.wereld=t=>{if(deel){D.wereldAan=1;C.wereld(t,deel);}};
 window.SC={len,tekst:t=>{D.log=[];SC.fr(t);const l=D.log;D.log=null;return l;},fr:t=>{if(D.NV>3&&D.vorm&&window.WERELD!==0){if(!DEEL){DEEL={};let n=0;for(let i=0;i<len*6;i++){const m=droog(i/6);if(!telt(m))continue;const d=DEEL[m.k]??={n:n++,y:m.y,o:m.o,v:0,T:[]};d.v=Math.max(d.v,m.v,m.o.v||0);d.T.push(...m.T);}}const m=droog(t);deel=telt(m)?DEEL[m.k]||null:null;}D.wereldAan=0;f(t,D,C);D.eindlicht();C.partner(D.ink||D.K);return window.ALFA?cv.toDataURL('image/png'):cv.toDataURL('image/jpeg',.93);}};};

// gat in het papier: daar komt een echte video onder te liggen (clip.sh)
window.gat=(D,x0,y0,x1,y1,t)=>{const x=D.x,j=i=>D.vn(Math.floor(t*6)%4+i*3.1,i)*3;x.save();x.globalAlpha=1;x.fillStyle='#000';x.globalCompositeOperation='destination-out';x.beginPath();x.moveTo(x0+j(1),y0+j(2));x.lineTo((x0+x1)/2,y0+j(3)-4);x.lineTo(x1+j(4),y0+j(5));x.lineTo(x1+j(6),y1+j(7));x.lineTo((x0+x1)/2,y1+j(8)+4);x.lineTo(x0+j(9),y1+j(10));x.closePath();x.fill();x.restore();D.shape([[x0,y0],[(x0+x1)/2,y0-4],[x1,y0],[x1,y1],[(x0+x1)/2,y1+4],[x0,y1]],{w:18,s:900,c:false,am:3});};
