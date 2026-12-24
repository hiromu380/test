"""第24号の写真を「紙の切り貼り」にする。build/venv/bin/python src/L24/prep.py"""
import sys;sys.path.insert(0,'src/long')
from cutlib import *
A=Lib('L24')
bd=lambda im,b=8:border(im,b)
save(bd(rz(clean(A.cut('steak10','お肉')),700)),'nikuA')
save(fit(A.photo('straw3','わら'),1100,740),'wara',84)
save(fit(A.photo('suburb21','庭'),2200,1180),'niwaS',84)
A.credits('第24号','''
## そのほか
楽器の音：FluidR3 GM　声：VOICEVOX
恐竜・たまご・ボタン・ふくろ・骨などは自分で描いたもの。使い回し：ニワトリ・イヌ・ネコ・カピバラ・公園・部屋・家・ケーキなど（作者は投稿文に入れる）。
''')
