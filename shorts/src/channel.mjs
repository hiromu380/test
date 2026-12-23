// NODE_PATH=$(npm root -g) node src/channel.mjs → channel/*.png
import {createRequire} from 'node:module';import path from 'node:path';import {fileURLToPath,pathToFileURL} from 'node:url';
const {chromium}=createRequire(import.meta.url)('playwright'),root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.error(e);process.exitCode=1});await p.goto(pathToFileURL(path.join(root,'src/channel.html')).href);
// 引数なしは全部、あり（t42 e04 icon …）はそれだけ。t42 → thumbnail-042、e04 → thumbnail-E04
const all=await p.evaluate(()=>['icon','banner',...Object.keys(TH),...Object.keys(ES)]),size={icon:[800,800],banner:[2560,1440]};
for(const k of process.argv[2]?process.argv.slice(2):all){if(!all.includes(k))throw Error('channel.html にない: '+k);const f=size[k]?k:'thumbnail-'+(k[0]=='e'?k.toUpperCase():k.slice(1).padStart(3,'0')),[w,h]=size[k]||[1080,1920];
 await p.setViewportSize({width:w,height:h});await p.evaluate(k=>show(k),k);await p.screenshot({path:path.join(root,`channel/${f}.png`)})}
await b.close();
