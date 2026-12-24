// voorbeeldeditie: kopieer dit bestand naar editions/<datum>.js en vul nieuw nieuws in
window.MOO={date:'sunday 27 december 2026',
 teasers:[['headwind again','both ways, somehow'],['indoor season','man looks at wall for 4 hours'],['one hour queue','for a slice of banana bread']],
 head:['police stop','pogačar'],sub:'first the record. then the blue lights',
 caption:"the cow (right) saw everything but won't talk",
 photo(D,C,t){const W=D.WH,N='#2b3f8c',b=Math.floor(t*6)%2?'#2f7fe0':'#d5202a';C.sun(80,82,40);C.hills(312,{h:1.2});D.shape([[-20,472],[460,464],[980,474],[980,560],[-20,560]],{fill:'#cdbf9d',solid:true,c:false,w:10,s:20});C.palm(40,476,74);
  C.car(765,468,66,W,{flip:true});D.line([[620,414],[910,412]],{w:13,col:'#2f7fe0',s:730});D.shape([[732,328],[736,302],[786,302],[790,328]],{fill:b,solid:true,w:7,s:731,c:false});for(let j=0;j<5;j++){const a=-2.6+j*.52;D.line([[760+Math.cos(a)*48,312+Math.sin(a)*48],[760+Math.cos(a)*78,312+Math.sin(a)*78]],{w:8,col:b,s:732+j});}
  C.rider(260,474,65,{col:W,helmet:W,ph:.4,mouth:'open',s:280});const s=64,z=(u,v)=>[545-u*s,480+v*s];C.guy(545,480,s,{col:N,top:'none',shades:true,flip:true,s:700,mouth:'open',rh:[1.95,-3.75]});D.shape([z(-.62,-4.72),z(-.72,-5.2),z(-.1,-5.5),z(.72,-5.28),z(.7,-4.78)],{fill:W,solid:true,w:8,s:720,am:2});D.line([z(-.6,-4.74),z(.72,-4.8),z(1.12,-4.62)],{w:14,col:N,s:721,am:1});
  C.cow(865,526,54,{s:88,flip:true});C.bub('hold on',705,58,46,560,130,{s:55});},
 story1:{l:['"it was','on sale"'],sub:'rider (51) lies about price at home'},
 story2:{l:['dave was the','only one there'],sub:'"8 am means 8 am"'},
 small:{l:['man (43) rides 12 km','and eats 3 slices of cake']},
 weather:['out: headwind','back: headwind'],
 ad:['for sale','road bike, used once','reason: hill','call me, not my wife'],
 ask:["what's your headline",'this week?']};
