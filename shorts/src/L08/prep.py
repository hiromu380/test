"""第8号の写真を「紙の切り貼り」にする。build/venv/bin/python src/L08/prep.py。写真を探す言葉は want.json"""
import sys;sys.path.insert(0,'src/long')
from cutlib import *
A=Lib('L08')
q=grade(fit(A.photo('cryst3','雪の表面'),2200,1000),(1.02,1.05,1.12),(18,20,24),.6).convert('RGB');save(q,'yuki')
save(blur(fit(A.photo('juhyo10','白い木'),2200,1180),1.2),'juhy')
save(fit(A.photo('sfield6','雪の原'),2200,1180),'nanky')
save(fit(A.photo('sfield3','こおった湖'),2200,1180),'kori')
save(fit(A.photo('village8','雪の中の家'),1200,900),'mura')
save(fit(A.photo('rainw10','雨のまど'),1400,900),'amado')
save(grade(fit(A.photo('cryst10','まどの霜'),1920,1080),(.95,1.02,1.15),(0,0,0),.5).convert('RGB'),'shimo')
save(fit(A.crop(A.photo('cloth4','こたつぶとん'),(.02,.12,.62,.98)),1100,900),'quil')
save(border(rz(clean(A.cut('capy0','カピバラ')),900)),'capS')
save(border(rz(clean(A.cut('shiba4','犬')),520)),'inuS')
save(border(rz(clean(A.cut('shiba2','犬の顔')),620)),'inuF')
save(border(rz(clean(A.cut('peng4','ペンギン')),460)),'pengK')
save(border(rz(clean(A.cut('cat3','ネコ')),700)),'nekoB')
save(border(rz(clean(A.cut('kettle5','やかん')),700)),'yakan')
save(border(rz(clean(A.cut('tuna3','魚')),1000)),'maguro')
h=Image.open(O+'hillD.webp').convert('RGBA');q=grade(h,(1.25,1.3,1.4),(88,92,100),.12);save(q,'hillW')
A.credits('第8号','''
## そのほか
楽器の音：FluidR3 GM　声：VOICEVOX　こたつ・つまみ・温度計・雪だるま・お茶は自分で描いたもの。
使い回し：シロクマ・山・みかん・星空・木のつくえなど（作者は投稿文に入れる）。
''')
