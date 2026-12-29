const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [name,w,h,sw,sh] of [['youtube-banner',2560,1440,1546,423],['facebook-cover',1640,624,1100,330]]){
 const p=await b.newPage({viewport:{width:w,height:h}});
 await p.goto('file://'+__dirname+'/banner.html');
 await p.addStyleTag({content:`body{--w:${w}px;--h:${h}px;--sw:${sw}px;--sh:${sh}px}`});
 await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
 await p.screenshot({path:name+'.png'});await p.close();}
await b.close();})();
