"""第15号の写真を「紙の切り貼り」にする。build/venv/bin/python src/L15/prep.py。写真を探す言葉は want.json"""
import sys;sys.path.insert(0,'src/long')
from cutlib import *
A=Lib('L15')
if 'pick' in sys.argv:
    o=Image.new('RGB',(2000,1400),'#777')
    for i,(k,n) in enumerate((('fireT5',1),('fireT1',1),('tanker1',1),('alarm7',1),('rooster6',1),('curtain20',0),('curtain211',0),('bed5',1),('bed10',1),('bedroom7',0),('sunrise11',0),('sunrise6',0))):
        im=A.photo(k,'') if not n else A.cut(k,'');print(k,im.size);im=im.convert('RGBA');im.thumbnail((490,440));o.paste(im,(i%4*500,i//4*460),im)
    o.save('build/L15/pick.jpg');sys.exit()
a=A.cut('fireT1','消防車');d=ImageDraw.Draw(a);w,h=a.size
d.rectangle((452,76,592,106),fill=(226,58,72,255))      # 会社の名前を消す
save(border(rz(a,1000)),'fireR')
p=A.photo('curtain20','カーテン').crop((80,110,840,740));save(blur(rz(p,1400),.6),'curR')
p=A.photo('sunrise11','朝の空').crop((0,0,1024,420));save(blur(rz(p,1400),.8),'asaS')
save(border(rz(clean(A.cut('ladle3','おたま')),620)),'otama')
A.credits('第15号','''
## そのほか
地球：NASA Blue Marble　月：NASA's Scientific Visualization Studio　楽器の音：FluidR3 GM　声：VOICEVOX
太陽・水の玉・ふとん・まど・おふろ・木星・温度計・サングラスは自分で描いたもの。使い回し：目覚まし時計・ニワトリ・魚・海・アイス・町・動物など（作者は投稿文に入れる）。
''')
