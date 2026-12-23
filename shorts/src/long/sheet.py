"""写真の候補を一覧の画像にする。python src/long/sheet.py L04 cow:12 milky:12 … → build/<回>/find<n>.jpg（1行12枚。番号は左上）"""
import sys,json,os
from PIL import Image,ImageDraw
ep=sys.argv[1];n=1;tag=''
sel=json.load(open(f'build/mat/sel_{ep}.json'));ks=[a for a in sys.argv[2:]]
W,H,C=230,172,12
im=Image.new('RGB',(W*C,(H+4)*len(ks)),'#222');d=ImageDraw.Draw(im)
for r,k in enumerate(ks):
    k,_,o=k.partition(':');o=int(o or 0)
    for j,i in enumerate(sel[k][o:o+C]):
        try:q=Image.open(f'build/mat/oi/{i}.jpg').convert('RGB')
        except Exception:continue
        q.thumbnail((W-4,H));im.paste(q,(j*W,r*(H+4)));d.rectangle((j*W,r*(H+4),j*W+70,r*(H+4)+14),fill='black');d.text((j*W+2,r*(H+4)+1),f'{k}{o+j}',fill='#ff0')
os.makedirs(f'build/{ep}',exist_ok=True);im.save(f'build/{ep}/find.jpg',quality=82)
