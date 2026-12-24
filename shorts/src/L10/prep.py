"""第10号の写真を「紙の切り貼り」にする。build/venv/bin/python src/L10/prep.py。写真を探す言葉は want.json"""
import sys;sys.path.insert(0,'src/long')
from cutlib import *
A=Lib('L10')
save(fit(A.photo('tree2','木の葉'),2200,1300),'leafG')
save(fit(A.photo('park6','公園'),2200,1180),'parkB')
save(fit(A.photo('aerial7','上から見た町'),2200,1300),'town1')
save(fit(A.photo('aerial11','真上から見た町'),1800,1400),'town2')
save(fit(A.photo('aerial210','上から見た畑'),2200,1180),'field2')
save(blur(fit(A.photo('cumulus1','雲の中'),2200,1300),2),'cumI')
save(fit(A.photo('balloon1','たくさんの風船'),2200,1300),'balP')
save(fit(A.photo('bedroom6','子ども部屋'),2200,1180),'roomK')
A.credits('第10号','''
## そのほか
地球：NASA Blue Marble　月：NASA's Scientific Visualization Studio　楽器の音：FluidR3 GM　声：VOICEVOX
風船・木・飛行機・ポテトチップスのふくろ・パラシュートは自分で描いたもの。使い回し：シロクマ・ニワトリ・カモメ・家・空など（作者は投稿文に入れる）。
''')
