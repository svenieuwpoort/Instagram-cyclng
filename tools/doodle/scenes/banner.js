// banners: SIZE=2560x1440 node rec.js banner 0 (YouTube, veilig vak 1546x423 in het midden) en SIZE=1640x624 (Facebook)
go(1,(t,D,C)=>{D.begin(0);const K=D.K,WH=D.WH,yt=D.W>2000,cx=D.W/2,sw=yt?1500:1110,G=yt?905:500,s=yt?43:33,L=cx-sw/2;
 D.line(yt?[[-20,G-150],[120,G-290],[260,G-180],[L-120,G-300],[L-50,G-250]]:[[-20,G-170],[90,G-215],[L-40,G-120]],{w:yt?9:7,s:900});if(!yt)D.line([[cx+40,G-150],[cx+180,G-290],[cx+300,G-215],[cx+470,G-340],[cx+640,G-200],[cx+840,G-250]],{w:7,s:901});if(yt){D.line([[1390,G-150],[1560,G-430],[1700,G-250],[1900,G-520],[2140,G-260],[2360,G-400],[2600,G-180]],{w:9,s:901});D.line([[1840,G-446],[1870,G-430],[1900,G-458],[1935,G-425],[1962,G-452]],{w:8,s:902});C.sun(2230,250,70);C.cloud(420,300,120);C.cloud(1250,210,90);D.line([[-20,G+90],[1300,G+84],[2600,G+92]],{w:8,s:903});for(let i=0;i<7;i++)D.line([[120+i*370,G+260+i%2*60],[330+i*370,G+256+i%2*60]],{w:12,s:910+i});C.tree(180,G+20,110,{s:920});C.tree(330,G+10,80,{s:921});C.tree(2420,G+15,120,{s:922});}
 D.line([[-20,G+4],[cx*.6,G-4],[cx*1.3,G+3],[D.W+20,G-3]],{w:yt?14:11,s:904});
 C.logo(L,G-(yt?190:175),yt?130:92);D.text('pro cycling, badly drawn',L,G-(yt?70:78),yt?58:42,{al:'l',col:'#d5202a',s:41,max:yt?715:545});
 const r=[[.945,{col:WH,helmet:WH}],[.83,{col:'#2f7fe0',helmet:K,skin:'#6b3f28'}],[.72,{col:'#2FA84F',helmet:'#e8552d',top:null}],[.58,{col:'#ff5fa2',helmet:WH,belly:1,tired:.8,mouth:'open'}]];
 r.forEach(([u,o],i)=>C.rider(L+sw*u,G-2,s,{...o,ph:1+i*1.7,mouth:o.mouth||'smile',s:100+i*70}));if(yt)C.cow(L-150,G-2,46,{s:88});else C.cow(D.W-120,G-2,34,{s:88,flip:true});
});
