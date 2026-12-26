"""python3 src/long/text.py L03 → out/L03/{youtube.md,shorts.md,script.md}。文面のもとは src/L03/post.py、目次の時刻は timing.json、写真の一覧は credits.py"""
import importlib.util,json,re,subprocess,sys
EP=sys.argv[1];N=int(EP[1:]);load=lambda f:(lambda sp:(lambda m:(sp.loader.exec_module(m),m)[1])(importlib.util.module_from_spec(sp)))(importlib.util.spec_from_file_location('x',f))
P=load(f'src/{EP}/post.py');Z=load(f'src/{EP}/script.py');t=json.load(open(f'build/{EP}/timing.json'))
_r=subprocess.run([sys.executable,'src/long/credits.py',EP],capture_output=True,text=True)
if _r.returncode:sys.exit(_r.stderr)
cr=_r.stdout.strip()
tm=lambda k:(lambda x:f'{int(x//60)}:{int(x%60):02d}')(t['S'][t['id'][k]])
CAST='もしも：苦情を言う人（VOICEVOX:四国めたん）\n黒井：相談室の係（VOICEVOX:青山龍星）\nサテ：現場の係（VOICEVOX:白上虎太郎）'+('\n'+P.TOWN+('' if 'VOICEVOX' in P.TOWN.split('\n')[-1] else '（VOICEVOX:玄野武宏）') if P.TOWN else '')
ch=[]      # YouTube の目次は 1つ10秒以上。短い所は あとの見出しを 省く
for k,l in P.CH:
    x=t['S'][t['id'][k]]
    if ch and int(x)-int(t['S'][t['id'][ch[-1][0]]])<10:print('目次を省いた',l);continue
    ch.append((k,l))
TAIL='、もしも,もしもシリーズ,アニメ 解説,VOICEVOX,青山龍星,四国めたん,物理法則お客様相談室'[1:]
def tags(x):
    a=[q for q in dict.fromkeys((x+','+TAIL).split(','))];b=[q for q in a if len(q.replace(' ',''))<2]
    if b:raise SystemExit(f'2文字より短いタグ {b}')
    n=sum(len(q)+(2 if ' ' in q else 0) for q in a)+len(a)-1
    if n>500:raise SystemExit(f'タグが長すぎる {n}')
    return ','.join(a)
ex=getattr(P,'EXTRA','')
ph=f'▼写真（CC BY 2.0。切り抜き・色の変更などをしています）\n{cr}\nhttps://creativecommons.org/licenses/by/2.0/\n{ex}楽器の音：FluidR3 GM　声：VOICEVOX https://voicevox.hiroshiba.jp/'
def desc(ph):return f"{P.DESC.strip()}\n\nあなたの苦情も、コメント欄の窓口で受付中です。\n\n▼目次\n"+'\n'.join(f'{tm(k)} {l}' for k,l in ch)+f"\n\n▼登場人物\n{CAST}\n\n▼計算の条件\n{P.COND.strip()}\n\n{ph}\n\n{P.HASH}"
d=desc(ph);pin=''
if len(d.encode())>4950:   # 入りきらない時: 用途を省く → 作者名だけにして、元ページは最初のコメントへ（Zapier が公開後に自動で書く）
    c2='\n'.join(l.split('：',1)[-1] for l in cr.split('\n'));d=desc(ph.replace(cr,c2))
if len(d.encode())>4950:
    names='、'.join(dict.fromkeys(l.split('：',1)[-1].rsplit(' ',1)[0] for l in cr.split('\n')));d=desc(ph.replace(cr,names+'（元ページは、コメント欄に書いています）'));pin=f'\n## 最初のコメントに入る写真の元ページ（公開後に自動で書かれる。貼り付け不要）\n▼写真の元ページ（CC BY 2.0。切り抜き・色の変更などをしています）\n{cr}\nhttps://creativecommons.org/licenses/by/2.0/\n'
for x in(P.TITLE,*[s[1] for s in P.SHORTS]):
    if len(x)>100:raise SystemExit('題名が長い '+x)
if len(d.encode())>5000:print('説明欄が長い（5000バイトまで）',len(d.encode()),file=sys.stderr)
open(f'out/{EP}/youtube.md','w').write(f'# YouTube 投稿用テキスト（ロング 第{N}号）\n\n## タイトル\n{P.TITLE}\n\n## 説明欄\n{d}\n\n## タグ（Studio の「タグ」欄にそのまま貼り付け）\n{tags(P.TAGS)}\n{pin}')
o=f'# 「{P.NAME}」から作ったショート3本 投稿用テキスト\n\nどれも、YouTube Studio の「関連動画」に本編（ロング第{N}号）を設定してください。説明欄のリンクは、ショートでは押せません。\n'
for i,(id,ti,de,co,ta) in enumerate(P.SHORTS):o+=f'\n---\n# {i+1}_{id}（short-{id}.mp4）\n\n## タイトル\n{ti} #Shorts\n\n## 説明欄\n{de.strip()}\n\n続きは本編「{P.NAME}」で（関連動画から）。\n\n▼計算の条件\n{co.strip()}\n\n{ph}\n\n{P.HASH}\n\n## タグ\n{tags(ta)}\n'
open(f'out/{EP}/shorts.md','w').write(o)
nm={'client':'もしも','clerk':'黒井','field':'サテ',**getattr(P,'WHO',{})};o=f'# ロング第{N}号「{P.NAME}」のセリフ一覧\n\n| 時刻 | だれ | 字幕 |\n|---|---|---|\n'
for who,sub,vo,a,b,*k in Z.LINES:
    if vo:o+=f"| {tm(k[0]) if k else ''} | {nm.get(who,who)} | {' ／ '.join(sub if isinstance(sub,list) else [sub]).replace('[','').replace(']','')} |\n"
open(f'out/{EP}/script.md','w').write(o);print('ok',len(d.encode()),'byte')
