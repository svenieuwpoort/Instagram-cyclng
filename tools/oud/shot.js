const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
for(const f of ['post1','post2','post3']){await p.goto('file:///home/claude/render/'+f+'.html');await p.waitForTimeout(1500);await p.screenshot({path:'/mnt/project-files/cyclng/'+f+'.png'});}
await p.setViewportSize({width:1080,height:1080});await p.goto('file:///home/claude/render/avatar.html');await p.screenshot({path:'/mnt/project-files/cyclng/profielfoto.png'});await b.close();})();
