// node rec3.js <scene> [t1 t2 ..]        proefbeelden; zonder tijden alle frames in 4 processen
const {chromium}=require('playwright');const fs=require('fs'),cp=require('child_process');const[n,...q]=process.argv.slice(2);
(async()=>{const o='/tmp/r/'+n;fs.mkdirSync(o,{recursive:true});
 if(!q.length){const t0=Date.now();await Promise.all([0,1,2,3].map(i=>new Promise((r,j)=>cp.spawn(process.execPath,[__filename,n,'part',i],{stdio:'inherit'}).on('exit',c=>c?j(c):r()))));console.log('klaar',(Date.now()-t0)/1000|0,'s');return;}
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()=='error'&&console.log(m.text()));
 fs.writeFileSync(`${o}.html`,`<html><head><style>@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Caveat:wght@700&display=swap');body{margin:0}</style></head><body><span style="font-family:'Space Grotesk';font-weight:700">ačéÉ!</span><span style="font-family:'Space Grotesk';font-weight:500">ač</span><span style="font-family:Caveat;font-weight:700">ač</span></body></html>`);
 await p.goto('file://'+o+'.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);await p.addScriptTag({path:`/tmp/r/${n}.bundle.js`});await p.waitForFunction('window.READY',{timeout:120000});
 const len=await p.evaluate(()=>SC.len),N=Math.round(len*30);let ts,nm;if(q[0]=='part'){const k=+q[1];ts=[...Array(N).keys()].filter(i=>i%4==k);nm=i=>'f'+String(i).padStart(4,'0');}else{ts=q.map(t=>+t*30);nm=(i,j)=>'chk'+j;}
 for(let j=0;j<ts.length;j++){const s=Date.now(),d=await p.evaluate(t=>SC.fr(t),ts[j]/30);fs.writeFileSync(`${o}/${nm(ts[j],j)}.jpg`,Buffer.from(d.split(',')[1],'base64'));if(q[0]!='part')console.log(ts[j]/30,Date.now()-s,'ms');}
 if(q[0]!='part')console.log(JSON.stringify(await p.evaluate(()=>SC.info())));await b.close();})();
