"""第11号の写真を「紙の切り貼り」にする。build/venv/bin/python src/L11/prep.py。写真を探す言葉は want.json"""
import sys;sys.path.insert(0,'src/long')
from cutlib import *
A=Lib('L11')
save(fit(A.photo('imo0','さつまいもの皮'),1400,1050),'skinI')
save(border(rz(A.cut('exting0','消火器'),560)),'exS')
save(border(rz(A.cut('cat1','とぶネコ'),900)),'nekoJ')
save(blur(fit(A.photo('milky0','天の川'),2200,1300),1.2),'spcA')
save(blur(fit(A.photo('milky3','天の川のある夜空'),2200,1300),1.2),'spcB')
save(fit(A.photo('metal1','船の かべの金属'),1800,1200),'hullT')
save(fit(A.photo('panel2','船の計器'),2200,1300),'panL')
A.credits('第11号','''
## そのほか
楽器の音：FluidR3 GM　声：VOICEVOX　おならの音は、計算で作ったもの。
船・くつ・いも・懐中電灯・うちゅう服は自分で描いたもの。使い回し：シロクマ・ネコ・星空など（作者は投稿文に入れる）。
''')
