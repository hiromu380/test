"""第19号の写真を「紙の切り貼り」にする。build/venv/bin/python src/L19/prep.py。写真を探す言葉は want.json"""
import sys;sys.path.insert(0,'src/long')
from cutlib import *
A=Lib('L19')
A.sel['pail']=['1c82b82a88c432cb'];A.sel['gcan']=['12b5bb7cf22d5b5c'];A.sel['cora']=['7a51c4e69f431f92']
save(border(rz(A.cut('clam2','アサリのかわりの 貝がら'),420)),'asari')
save(border(rz(A.cut('pail0','バケツ'),420)),'baketu')
save(border(rz(A.cut('fboat8','小さい船'),760)),'fune')
save(border(rz(A.cut('cship5','コンテナ船'),900)),'conS')
save(border(rz(A.cut('star5','ヒトデ'),300)),'hitode')
save(border(rz(A.cut('udon0','うどん'),520)),'udon')
p=A.photo('gcan0','谷');save(rz(p,1500),'canyA',88)
p=A.photo('cora0','サンゴ');save(rz(p,1500),'coraA',88)
A.credits('第19号','''
## そのほか
地球：NASA Blue Marble　月：NASA's Scientific Visualization Studio　楽器の音：FluidR3 GM　声：VOICEVOX
海の玉（海の写真を 丸く切って 水の光を 重ねたもの）・くま手・海底ケーブル・えんとつ・おわんなどは自分で描いたもの。アサリは 二枚貝の写真で 代用した。使い回し：空・海・砂・魚・動物・家・飛行機など（作者は投稿文に入れる）。
''')
