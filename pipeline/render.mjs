import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path'; import {spawn} from 'child_process';
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8'};
const root=process.cwd();
const srv=http.createServer((q,r)=>{let f=path.join(root,decodeURIComponent(q.url.split('?')[0]));f=fs.realpathSync.native?(fs.existsSync(f)?fs.realpathSync(f):f):f;fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});r.end(d);});}).listen(8125);
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage(); await p.setViewport({width:1080,height:1920});
p.on('pageerror',e=>console.log('ERR',e.message)); p.on('console',m=>{const t=m.text();if(!/GPU stall|PCFSoft|404/.test(t))console.log(t);});
await p.goto('http://localhost:8125/'+(process.env.PAGE||'video.html')); await p.waitForFunction('window.ready',{timeout:180000});
const mode=process.argv[2];
if(mode==='stills'){fs.mkdirSync('stills',{recursive:true});
 for(const t of process.argv.slice(3)){const d=await p.evaluate(t=>window.renderFrame(t),+t);fs.writeFileSync(`stills/t${String(t).padStart(6,'0')}.jpg`,Buffer.from(d.split(',')[1],'base64'));}}
else{const sc=await p.evaluate(()=>window.scenes);fs.mkdirSync('parts',{recursive:true});const only=process.argv[3]?process.argv[3].split(',').map(Number):null;
 for(let i=0;i<sc.length;i++){if(only&&!only.includes(i))continue;const f0=Math.round(sc[i][0]*30),f1=Math.round(sc[i][1]*30);const t0=Date.now();
  const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p','-r','30',`parts/s${String(i).padStart(2,'0')}.tmp.mp4`]);
  for(let f=f0;f<f1;f++){const d=await p.evaluate(t=>window.renderFrame(t),f/30);if(!ff.stdin.write(Buffer.from(d.split(',')[1],'base64')))await new Promise(r=>ff.stdin.once('drain',r));}
  ff.stdin.end();const code=await new Promise(r=>ff.on('close',r));if(code===0)fs.renameSync(`parts/s${String(i).padStart(2,'0')}.tmp.mp4`,`parts/s${String(i).padStart(2,'0')}.mp4`);
  console.log('shot',i,f1-f0,'frames',((Date.now()-t0)/1000).toFixed(0)+'s');}}
await b.close(); srv.close();
