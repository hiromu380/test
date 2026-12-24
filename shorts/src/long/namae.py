# 使い方: python3 src/long/namae.py L22 → build/L22/sheetN0.jpg… 名前当て用の、字幕なしの大きい絵（場面ごとに1〜2枚）
import json,sys,subprocess,shutil
e=sys.argv[1];T=json.load(open(f'build/{e}/timing.json'));S,E=T['S'],T['E'];ts=[]
for i in range(len(S)):
    d=E[i]-S[i]
    if d<.8:continue
    ts+=[S[i]+d*.75] if d<3 else [S[i]+d*.35,S[i]+d*.85]
s=open('src/long/render.mjs').read().replace("await p.evaluate(([t,s])=>setup(t,s),[tm,src]);","await p.evaluate(([t,s])=>{window.NOSUB=1;return setup(t,s)},[tm,src]);")
open('src/long/_ns.mjs','w').write(s);n=0
for k in range(0,len(ts),35):
    subprocess.run(['node','src/long/_ns.mjs',e,'--sheet',','.join('%.2f'%t for t in ts[k:k+35]),'500','5',f'N{n}'],stdout=subprocess.DEVNULL);print(n,k,['%d:%02d'%divmod(int(t),60) for t in ts[k:k+35:5]]);n+=1
import os;os.remove('src/long/_ns.mjs')
