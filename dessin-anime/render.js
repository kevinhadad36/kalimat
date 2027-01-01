// node render.js stills t1 t2 ...   |   node render.js film [f0 f1]
const {chromium}=require('playwright'),fs=require('fs'),{spawn,execFileSync}=require('child_process');const voice=JSON.parse(fs.readFileSync(__dirname+'/voice.json'));
async function open(){const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>console.log(m.text()));await p.goto('file://'+__dirname+'/page.html');const T=await p.evaluate(v=>boot(v),voice);return{b,p,T}}
(async()=>{const[mode,...a]=process.argv.slice(2);
 if(mode==='stills'){const{b,p}=await open();for(const s of a){const t=+s;fs.writeFileSync(`st_${s}.jpg`,Buffer.from(await p.evaluate(f=>shot(f),Math.round(t*24)),'base64'))}await b.close();return}
 const N=4,total=Math.round(require('./script.js').timeline(voice.durs).total*24);const step=48;let next=0;const segs=[];fs.rmSync(__dirname+'/seg',{recursive:true,force:true});fs.mkdirSync(__dirname+'/seg');const t0=Date.now();
 // chaque page traite un quart continu du film
 await Promise.all([...Array(N)].map(async(_,i)=>{const{b,p}=await open();const f0=Math.floor(total*i/N),f1=Math.floor(total*(i+1)/N);const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r','24','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-threads','1',`${__dirname}/seg/${i}.mp4`],{stdio:['pipe','inherit','inherit']});
  for(let f=f0;f<f1;f++){const d=Buffer.from(await p.evaluate(f=>shot(f),f),'base64');if(!ff.stdin.write(d))await new Promise(r=>ff.stdin.once('drain',r));if((f-f0)%240===0)console.log(i,f-f0,'/',f1-f0,((Date.now()-t0)/1000|0)+'s')}
  ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close()}));
 fs.writeFileSync('seg/l.txt',[...Array(N)].map((_,i)=>`file '${i}.mp4'`).join('\n'));execFileSync('ffmpeg',['-v','error','-y','-f','concat','-i','seg/l.txt','-c','copy','video.mp4']);console.log('ok',(Date.now()-t0)/1000)})();
