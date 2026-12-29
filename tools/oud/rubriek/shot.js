const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
fs.mkdirSync('/home/claude/rubriek/png',{recursive:true});
for(const f of fs.readdirSync('/home/claude/rubriek/html').sort()){await p.goto('file:///home/claude/rubriek/html/'+f);await p.waitForTimeout(1200);await p.screenshot({path:'/home/claude/rubriek/png/'+f.replace('.html','.png')});}
await b.close();})();
