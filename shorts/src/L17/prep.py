"""第17号の写真を「紙の切り貼り」にする。build/venv/bin/python src/L17/prep.py。写真を探す言葉は want.json"""
import sys;sys.path.insert(0,'src/long')
from cutlib import *
A=Lib('L17')
save(border(rz(A.cut('plane23','飛行機'),900)),'hikoki')
p=A.photo('cloudsT3','高い空から見た町');save(blur(rz(p,1500),.8),'machiH')
A.credits('第17号','''
## そのほか
地球：NASA Blue Marble　月：NASA's Scientific Visualization Studio　楽器の音：FluidR3 GM　声：VOICEVOX
階段・だんご・衛星・エレベーター・すすき・宇宙服などは自分で描いたもの。使い回し：やかん・雲・富士山・家・砂利・天の川など（作者は投稿文に入れる）。
''')
