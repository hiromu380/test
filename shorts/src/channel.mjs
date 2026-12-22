// NODE_PATH=$(npm root -g) node src/channel.mjs → channel/*.png
import {createRequire} from 'node:module';import path from 'node:path';import {fileURLToPath,pathToFileURL} from 'node:url';
const {chromium}=createRequire(import.meta.url)('playwright'),root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.error(e);process.exitCode=1});await p.goto(pathToFileURL(path.join(root,'src/channel.html')).href);
for(const[k,f,w,h]of[['icon','icon',800,800],['banner','banner',2560,1440],['t1','thumbnail-001',1080,1920],['t2','thumbnail-002',1080,1920],['t3','thumbnail-003',1080,1920],['t4','thumbnail-004',1080,1920],['t5','thumbnail-005',1080,1920],['t6','thumbnail-006',1080,1920],['t7','thumbnail-007',1080,1920],['t8','thumbnail-008',1080,1920],['t9','thumbnail-009',1080,1920],['t10','thumbnail-010',1080,1920],['t11','thumbnail-011',1080,1920],['t12','thumbnail-012',1080,1920]]){
 await p.setViewportSize({width:w,height:h});await p.evaluate(k=>show(k),k);await p.screenshot({path:path.join(root,`channel/${f}.png`)})}
await b.close();
