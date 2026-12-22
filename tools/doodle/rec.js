// node rec.js <scene> [t1 t2 ..]   proefbeelden (chk0..); zonder tijden alle beelden, 12 per seconde, in 4 processen
const{chromium}=require('playwright'),fs=require('fs'),cp=require('child_process');const[n,...q]=process.argv.slice(2),o='/tmp/r/d-'+n;fs.mkdirSync(o,{recursive:true});
(async()=>{if(!q.length){const s=Date.now();await Promise.all([0,1,2,3].map(i=>new Promise((r,j)=>cp.spawn(process.execPath,[__filename,n,'part',i],{stdio:'inherit'}).on('exit',c=>c?j(c):r()))));return console.log('klaar',(Date.now()-s)/1000|0,'s');}
 const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.log('ERR',e.message);process.exitCode=1;});await p.setContent('<body></body>');for(const f of['pen','cast','kit','scenes/'+n])await p.addScriptTag({path:`${__dirname}/${f}.js`});
 const N=Math.round(await p.evaluate(()=>SC.len)*12),part=q[0]=='part',ts=part?[...Array(N).keys()].filter(i=>i%4==+q[1]):q.map(t=>+t*12);
 for(let j=0;j<ts.length;j++){const d=await p.evaluate(t=>SC.fr(t),ts[j]/12);fs.writeFileSync(`${o}/${part?'f'+String(ts[j]).padStart(4,'0'):'chk'+j}.jpg`,Buffer.from(d.split(',')[1],'base64'));}await b.close();})();
