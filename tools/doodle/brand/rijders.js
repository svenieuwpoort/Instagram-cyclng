// renner op fiets, kijkt naar rechts. (x,y) = grond tussen de wielen. o: trui, helm, huid, gezicht, koe, rot, buik
window.fiets=(I,x,y,s,o={})=>{const K='#17130f',W='#fffdf6',c=I.x,q=o.s||1,trui=o.trui||'#ff4f98';c.save();c.translate(x,y);c.rotate(o.rot||0);c.scale(s*(o.flip?-1:1),s);
 const lim=(P,w,col,z)=>{I.brush(P,w,{col:K,nib:1,s:z,am:1});I.brush(P,w-13,{col,nib:1,s:z,am:1});};
 for(const e of[-70,70]){I.fill(I.oval(e,-46,41,41),W,{s:q});I.stroke(I.oval(e,-46,42,42),10,{closed:true,s:q+e});for(let k=0;k<2;k++){const a=.5+k*1.57+q;I.stroke([[e+Math.cos(a)*40,-46+Math.sin(a)*40],[e-Math.cos(a)*40,-46-Math.sin(a)*40]],3.4,{s:q+k,taper:0,am:0});}}
 // achterste been
 lim([[-26,-134],[-2,-96],[-22,-54]],22,o.huid||'#f3c39b',q+9);
 const fr=o.fiets||'#e8305f';for(const P of[[[-70,-46],[-30,-112],[46,-112],[-8,-46],[-70,-46]],[[-34,-126],[-8,-46]],[[42,-128],[50,-100],[70,-46]]])I.stroke(P.map(p=>[...p,1]),11,{col:fr,s:q+11,taper:0,am:.6});
 I.stroke([[-52,-130],[-16,-128]],12,{s:q+12});I.stroke([[42,-130],[64,-134],[70,-118],[60,-110]],8,{s:q+13,taper:0});
 // lijf, been, arm
 lim([[-30,-146],[-6,-182],[26,-196]],o.buik?66:54,trui,q+14);if(o.buik)lim([[-8,-150],[4,-160]],50,trui,q+15);if(o.nr){I.fill([[-30,-176],[-6,-192],[8,-172],[-16,-156]].map(p=>[...p,1]),W,{s:q+16,am:.5});}
 lim([[-28,-138],[16,-104],[-4,-44]],25,o.huid||'#f3c39b',q+17);lim([[-28,-138],[2,-116]],30,K,q+18);I.stroke([[-10,-38],[18,-38]],13,{s:q+19});
 const koffie=()=>{const h=o.huid||'#f3c39b';lim([[14,-176],[84,-150],[158,-176]],21,h,q+20);I.shape([[146,-226,1],[186,-228,1],[180,-176,1],[152,-176,1]],W,7,{s:q+21});I.fill([[150,-212],[184,-213],[182,-194],[152,-193]].map(p=>[...p,1]),'#ff4f98',{s:q+22,am:.5});I.stroke([[156,-238],[164,-250],[157,-262]],4.5,{s:q+23});I.stroke([[172,-240],[180,-252],[173,-264]],4.5,{s:q+24});};
 if(o.koffie){if(!o.koe)koffie();}
 else lim([[24,-188],[34,-150],[62,-132]],21,o.huid||'#f3c39b',q+20);
 if(o.koe){c.translate(48,-246);c.rotate(.02);c.scale(.25,.25);c.save();vaart(I,{w:31,los:1,stuur:1});c.restore();c.scale(4,4);c.rotate(-.02);c.translate(-48,246);if(o.koffie)koffie();c.restore();return;}
 // hoofd
 c.translate(52,-228);c.rotate(o.kop||0);I.shape(I.oval(0,0,27,30),o.huid||'#f3c39b',7.5,{s:q+30});const g=o.gezicht;
 if(g=='dood'){for(const e of[2,18]){I.stroke([[e-5,-7],[e+5,3]],4,{s:q+e});I.stroke([[e+5,-7],[e-5,3]],4,{s:q+e+1});}}else{I.fill(I.oval(3,-3,3.6,4.6),K,{s:q+31,am:.3});I.fill(I.oval(18,-3,3.6,4.6),K,{s:q+32,am:.3});}
 if(g=='blij')I.stroke([[-2,11],[10,17],[22,9]],4.6,{s:q+33,am:.4});else{I.shape([[4,8],[20,8],[21,17],[4,17]],K,3,{s:q+34,am:.4});I.shape([[8,13],[18,13],[19,29],[12,34],[7,27]],'#e8305f',4,{s:q+35,am:.4});}
 I.shape([[-34,-6,1],[-30,-30],[-4,-44],[24,-34],[34,-8,1],[0,-13]],o.helm||W,7.5,{s:q+36});for(const e of[-14,2,18])I.stroke([[e-3,-32],[e+1,-20]],5,{s:q+37+e,am:.3});
 if(g!='blij')for(const[a,b]of[[-44,-34],[-52,-14],[46,-36]])I.shape([[a,b-7],[a+5,b+2],[a,b+7],[a-5,b+2]],'#7fd0ff',3,{s:q+40+a,am:.3});
 c.restore();};
