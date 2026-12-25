# 使い方: python3 src/long/mise.py L22
# 持ち主が見つけた「見落とし」と同じ種類の あやしい所を、コードと台本から書き出す（auto/見落とし帳.md とセットで使う）。
# 出たもの全部が間違いではない。1つずつ、大きい絵で見て決める。
import sys,re,os
ep=sys.argv[1];R=os.path.dirname(os.path.abspath(__file__))+'/../'+ep
code=''.join(open(f'{R}/{f}').read()+'\n' for f in('scene2.js','scene.js') if os.path.exists(f'{R}/{f}'))
print('■1 手だけを別に描いている所（人形の手とあわせて4本になっていないか・離れていないか）')
cur=''
for l in code.split('\n'):
    m=re.match(r'\s?(\w+)\(t\)\{|(?:function |const )(\w+)',l)
    if m:cur=m[1] or m[2]
    if cur in('hand','ude','udeH','kid') or 'const hand=' in l:continue
    n=len(re.findall(r'(?<![\w.])hand\(',l))
    if n:print(f'  {cur}: {n}か所','（noA あり）' if 'noA' in l else '★ 人形の腕を消していない')
print('■2 アイキャッチの札（この言葉だけを見て、日本語として自然か。「いま 1mm」はだめ、「身長 1mm」はよい）')
for m in re.finditer(r"holdCard\([^\[]*\[n-1\],\[([^\]]*)\]",code):print('  ',m[1])
for m in re.finditer(r"'いま [^']{0,12}'",code):print('  ★',m[0])
print('■3 もしも・サテの短いセリフ（前の文なしで読んで、意味がわかるか。たとえは「◯◯みたいに」まで言う）')
sys.path.insert(0,R);import script
for l in script.LINES:
    if l[0] in('client','field') and l[1]:
        s=' '.join(l[1]).replace('[','').replace(']','')
        if len(s.replace('…','').replace(' ',''))<=12:print('  ',l[5],s)
print('■4 家具・道具・乗り物を自分で描いた関数（字幕なしの大きい絵で、名前を知らない人が見て何かわかるか）')
print('  ',' '.join(sorted(set(re.findall(r'(?:function |const )(\w+)=?\(?(?:\(?[xyut],)',code)))))
print('■5 穴・ドア・窓・傷・口を描く所：付いている物の面の中にあるか、床や机にはみ出していないか → 大きい絵で見る')
# 字幕の長さ：29文字ぶんをこえると画面の外に出る（12/25 第21号で見つけた）
def _w():
    import re as _r,unicodedata as _u,importlib.util as _i,sys as _s
    R_=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','..');p=_i.spec_from_file_location('s_',f'{R_}/src/{_s.argv[1]}/script.py');Z_=_i.module_from_spec(p);p.loader.exec_module(Z_)
    W=lambda s:sum(1 if _u.east_asian_width(c) in 'WFA' else .6 for c in _r.sub(r'[\[\]]','',s) if c!=' ')+.3*s.count(' ')
    x=[s for l in Z_.LINES for s in l[1] if W(s)>29];print('■字幕が長すぎる行（画面の外に出る）：',x or 'なし')
_w()
