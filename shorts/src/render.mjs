// node src/render.mjs            → out/short.mp4 と out/thumbnail.png（4並列）
// node src/render.mjs --sheet    → build/sheet.jpg（確認用の一覧）
import {createRequire} from 'node:module';import {spawn,execFileSync} from 'node:child_process';
import {readFileSync,writeFileSync,mkdirSync,rmSync} from 'node:fs';import path from 'node:path';import {fileURLToPath,pathToFileURL} from 'node:url';
const {chromium}=createRequire(import.meta.url)('playwright'); // NODE_PATH=$(npm root -g)
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),J=f=>JSON.parse(readFileSync(path.join(root,f)));
const script=J('src/script.json'),tm=J('build/timing.json'),FPS=30,N=Math.floor(tm.total*FPS),b=p=>path.join(root,'build',p),ff=a=>execFileSync('ffmpeg',['-y','-loglevel','error',...a],{stdio:'inherit'});
const br=await chromium.launch();
const open=async()=>{const p=await br.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>{console.error(e);process.exit(1)});await p.goto(pathToFileURL(path.join(root,'src/video.html')).href);await p.evaluate(([s,t])=>setup(s,t),[script,tm]);return p};
const shot=async(p,t)=>Buffer.from(await p.evaluate(t=>{render(t);return document.getElementById('c').toDataURL('image/jpeg',.94).slice(23)},t),'base64');
if(process.argv.includes('--sheet')){const p=await open(),{S,E,impact:I}=tm;rmSync(b('sheet'),{recursive:true,force:true});mkdirSync(b('sheet'),{recursive:true});
 const ts=[0,E[1]-.2,S[2]+1,S[3]+1.4,S[4]+1.3,I-.4,I+.4,E[6]-.4,E[7]-.4,E[8]-.3,E[9]-.4,E[10]-.3,tm.total-.15];
 for(const[i,t]of ts.entries())writeFileSync(b(`sheet/${String(i).padStart(2,0)}.jpg`),await shot(p,t));
 await p.evaluate(()=>thumb());await p.screenshot({path:b('sheet/13.jpg'),type:'jpeg'});ff(['-i',b('sheet/%02d.jpg'),'-vf','scale=300:-1,tile=7x2',b('sheet.jpg')]);
}else{const K=4;mkdirSync(path.join(root,'out'),{recursive:true});
 await Promise.all([...Array(K).keys()].map(async k=>{const p=await open(),a=Math.floor(N*k/K),z=Math.floor(N*(k+1)/K);
  const f=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',FPS,'-c:v','mjpeg','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-threads','1','-preset','veryfast','-crf','17','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',b(`seg${k}.mp4`)],{stdio:['pipe','inherit','inherit']});
  for(let i=a;i<z;i++)if(!f.stdin.write(await shot(p,i/FPS)))await new Promise(r=>f.stdin.once('drain',r));
  f.stdin.end();const code=await new Promise(r=>f.on('close',r));if(code)throw Error('ffmpeg '+code)}));
 writeFileSync(b('list.txt'),[...Array(K).keys()].map(k=>`file 'seg${k}.mp4'`).join('\n'));
 ff(['-f','concat','-safe','0','-i',b('list.txt'),'-i',b('audio.wav'),'-map','0:v','-map','1:a','-c:v','copy','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar','48000','-ac','2','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',path.join(root,'out/short.mp4')]);
 const p=await open();await p.evaluate(()=>thumb());await p.screenshot({path:path.join(root,'out/thumbnail.png')})}
await br.close();
