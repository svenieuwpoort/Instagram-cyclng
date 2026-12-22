// go(len, (t,D,C)=>{...}) tekent beeld op tijd t. on(t,a,d) = 0..1 voortgang vanaf a seconden, duur d
window.on=(t,a,d=.4)=>Math.max(0,Math.min(1,(t-a)/d));window.mix=(a,b,t)=>a+(b-a)*t;window.ease=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v);};
window.go=(len,f)=>{const cv=document.createElement('canvas');const D=Pen(cv),C=Cast(D);Object.assign(C,Props(D,C));window.SC={len,fr:t=>{f(t,D,C);C.partner(D.ink||D.K);return cv.toDataURL('image/jpeg',.93);}};};
