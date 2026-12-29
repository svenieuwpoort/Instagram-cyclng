const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});await p.goto('file:///home/claude/rubriek/html_w/h2h-anim.html');await p.waitForTimeout(1500);
const fs=require('fs');fs.mkdirSync('/home/claude/rubriek/fr_h2h',{recursive:true});const N=30*9;
for(let i=0;i<N;i++){await p.evaluate(t=>setT(t),i/30);await p.screenshot({path:`/home/claude/rubriek/fr_h2h/${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:88});}
await b.close();})();
