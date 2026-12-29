const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
await p.goto('file:///home/claude/daily/breaking.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(900);
await p.screenshot({path:'/home/claude/daily/breaking.png'});
const s=await b.newPage({viewport:{width:1080,height:1920}});
await s.setContent(`<html><body style="margin:0;background:#111;display:flex;align-items:center;justify-content:center;height:1920px"><img src="file:///home/claude/daily/breaking.png" style="width:1080px"></body></html>`);await s.waitForTimeout(500);
await s.screenshot({path:'/home/claude/daily/breaking-story.png'});await b.close();})();
