const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file:///home/claude/rubriek/reel1.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
await p.evaluate(()=>document.getAnimations().forEach(a=>a.pause()));
const fps=30,dur=12.6;for(let i=0;i<Math.round(fps*dur);i++){const t=i*1000/fps;
await p.evaluate(t=>document.getAnimations().forEach(a=>{a.currentTime=t}),t);
await p.screenshot({path:`frames/f${String(i).padStart(4,'0')}.png`});}
await b.close();})();
