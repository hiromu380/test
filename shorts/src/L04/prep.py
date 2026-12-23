"""第4号の写真を「紙の切り貼り」にする。build/venv/bin/python src/L04/prep.py。写真を探す言葉は want.json"""
import sys;sys.path.insert(0,'src/long')
from cutlib import *
A=Lib('L04')
q=A.photo('nightcity0','夜の町');save(grade(fit(q,2200,1180,centering=(.35,.6)),(1.05,.98,.9),(0,0,4),.95).convert('RGB'),'cityN')
q=A.photo('milky2','天の川');save(grade(fit(A.crop(q,(0,0,1,.93)),2400,1400),(.86,.98,1.28),(2,4,14),.95).convert('RGB'),'mway',88)
save(grade(fit(A.photo('milky17','星空'),2200,1180),(1.0,1.1,1.5),(0,0,6),.9).convert('RGB'),'starN',88)
save(blur(fit(A.photo('corridor3','暗いろうか'),2200,1180,centering=(.5,.6)),3),'corr')
save(border(rz(clean(A.cut('fridge7','冷蔵庫')),760)),'fridgeC')
save(fit(A.photo('fridge9','冷蔵庫の中'),1500,1180),'fridgeO')
for n,o in(('ice0','iceA'),('ice2','iceB'),('ice6','iceC'),('ice21','iceD'),('ice5','iceE')):save(border(rz(clean(A.cut(n,'アイス')),420)),o)
save(fit(A.photo('candle10','ろうそく'),700,940),'cndl');save(fit(A.photo('candle1','ろうそく'),1500,1000),'cndl3')
save(border(rz(A.cut('lamp7','電球'),520)),'bulb')
save(border(rz(clean(A.cut('flash3','懐中電灯')),700)),'flashl')
save(border(rz(clean(A.cut('cow5','牛')),1200)),'cowS');save(border(rz(clean(A.cut('cow0','牛の顔')),900)),'cowF');save(border(rz(clean(A.cut('cow16','牛の顔')),900)),'cowR')
save(blur(fit(A.photo('pasture8','牧場'),2200,1180,centering=(.5,.7)),2),'past')
save(border(rz(clean(A.cut('barn5','牛舎')),1100)),'barn')
save(border(rz(clean(A.cut('milk4','牛乳びん')),260)),'jar')
save(fit(A.photo('faucet0','流し台'),2200,1180,centering=(.5,.1)),'tap')
save(fit(A.crop(A.photo('dam0','ダム'),(0,0,1,.8)),2200,1180),'dam')
save(blur(fit(A.photo('plant0','発電所'),2200,1180),1),'plantP')
save(blur(fit(A.photo('pylon8','送電線'),2200,1180),1),'pylonP')
save(blur(fit(A.photo('apart2','マンション'),2200,1180,centering=(.5,.3)),1),'aptP')
q=A.cut('cooker0','炊飯器',(0,.2,1,1));save(border(rz(clean(q),760)),'cooker')
save(fit(A.crop(A.photo('roof3','屋上の床'),(0,.42,1,1)),2200,1180),'roofG')
save(fit(A.photo('switch2','部屋のスイッチ'),2200,1180),'wallS')
save(fit(A.photo('bed3','ふとん'),1600,1000),'futon')
A.credits('第4号','''
## そのほか
月：NASA's Scientific Visualization Studio　地球：NASA Blue Marble　楽器の音：FluidR3 GM　声：VOICEVOX
台所・部屋・ビルなど、前の号で使った写真の作者は `src/long/素材.md`・`src/L03/素材.md` にある。
''')
