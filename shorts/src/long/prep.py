"""写真素材を「紙の切り貼り」に加工する。python src/long/prep.py
入力: build/mat（find.py で集めた写真、NASA の月と地球の地図）→ 出力: src/long/mat と 素材.md
切り抜きは rembg（isnet）で作った build/mat/cut/*.png を使う"""
import json,os,html
import numpy as np
from PIL import Image,ImageFilter,ImageChops,ImageEnhance
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..');M=R+'/build/mat/';O=R+'/src/long/mat/'
sel=json.load(open(M+'sel.json'));info=json.load(open(M+'info.json'));used={}
def pid(n):k=n.rstrip('0123456789');return sel[k][int(n[len(k):])]
def photo(n,why):used[n]=why;return Image.open(f'{M}oi/{pid(n)}.jpg').convert('RGB')
rng=np.random.default_rng(5)
def grade(im,m=(.42,.52,.86),lift=(6,10,30)):   # 昼の写真を夜の色にする
    a=im.convert('RGBA');x=np.asarray(a).astype(float);g=x[...,:3].mean(-1,keepdims=True);y=(x[...,:3]*.72+g*.28)*np.array(m)+np.array(lift);x[...,:3]=np.clip(y,0,255);return Image.fromarray(x.astype('uint8'))
def border(im,b=9):      # はさみで切った白いふち
    w,h=im.size;c=Image.new('RGBA',(w+b*4,h+b*4));c.paste(im,(b*2,b*2),im);a=c.split()[3].filter(ImageFilter.GaussianBlur(b*.8)).point(lambda v:255 if v>26 else 0).filter(ImageFilter.GaussianBlur(1))
    base=Image.new('RGBA',c.size,(250,247,238,255));base.putalpha(a);base.alpha_composite(c);return base
def save(im,n):im.save(f'{O}{n}.webp',quality=86,method=5)
for n,o,w,why in [('boat14','boatA',620,'取り残された船'),('boat11','boatB',520,'取り残された船'),('boat5','boatC',560,'浮かぶ小舟'),('light2','light',330,'灯台'),('gull15','gull',420,'カモメ'),('crab23','crab',460,'カニ'),('phone8','phone',560,'相談室の電話'),('rice20','rice',760,'ごはん'),('rope9','ropeP',420,'ロープ')]:
    photo(n,why);im=Image.open(f'{M}cut/{n}.png').convert('RGBA');im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
    if o in('phone','rice','ropeP'):save(border(im),o)
    else:save(border(grade(im,(.62,.7,.95),(8,12,30))),o)
def noise1(n,oct=(3,9,27,80,240)):
    x=np.zeros(n)
    for i,k in enumerate(oct):x+=np.interp(np.linspace(0,k,n),np.arange(k+1),rng.uniform(-1,1,k+1))/(i+1)**1.15
    return x
def torn(tex,n,amp=20,rim=13):   # 上の辺を手でちぎった紙。白い断面が見える
    w,h=tex.size;top=26+amp+noise1(w)*amp*.6;r=rim+noise1(w,(20,90,300))*rim*.5;y=np.arange(h)[:,None];x=np.asarray(tex.convert('RGB')).astype(float)
    pap=y<top+np.maximum(2,r);x[pap]=np.array([243,238,226])+rng.normal(0,5,(pap.sum(),1));a=np.clip((y-top)*255,0,255);save(Image.fromarray(np.dstack([np.clip(x,0,255),a]).astype('uint8')),n)
s=photo('wave17','海の紙');lo=s.crop((0,470,1024,711));up=s.crop((0,20,1024,220))
def wide(im,w,h):   # 左右を鏡でつないで広げる
    k=h/im.height;im=im.resize((round(im.width*k),h),Image.LANCZOS);c=Image.new('RGB',(w,h));x=0;f=False
    while x<w:c.paste(im.transpose(Image.FLIP_LEFT_RIGHT) if f else im,(x,0));x+=im.width;f=not f
    return c
torn(grade(wide(up,2300,300),(.20,.30,.52),(6,12,34)).convert('RGB'),'sea0',9,7)
torn(grade(wide(up,2300,380),(.27,.40,.62),(5,14,34)).convert('RGB'),'sea1',14,9)
torn(grade(wide(lo,2300,460),(.36,.55,.74),(6,16,34)).convert('RGB'),'sea2',20,12)
torn(grade(wide(lo.transpose(Image.FLIP_LEFT_RIGHT),2300,560),(.46,.70,.86),(8,20,36)).convert('RGB'),'sea3',26,14)
d=photo('low11','潮が引いた砂地');torn(grade(wide(d.crop((0,170,d.width,768)),2300,640),(.50,.54,.74),(8,10,26)).convert('RGB'),'sand',6,5)
k=photo('nightsea18','星空');k.crop((0,0,1024,520)).filter(ImageFilter.GaussianBlur(.4)).resize((2100,1066),Image.LANCZOS).save(O+'sky.webp',quality=84)
def craft(w,h,col,sp=7,fib=900):   # 色画用紙: ざらつきと繊維
    a=np.ones((h,w,3))*np.array(col)+rng.normal(0,sp,(h,w,1));b=np.asarray(Image.fromarray((rng.uniform(0,1,(h//40+2,w//40+2))*255).astype('uint8')).resize((w,h),Image.BICUBIC)).astype(float)/255-.5;a+=b[...,None]*sp*.9
    im=Image.fromarray(np.clip(a,0,255).astype('uint8'));from PIL import ImageDraw;q=ImageDraw.Draw(im,'RGBA')
    for _ in range(fib):x,y=rng.uniform(0,w),rng.uniform(0,h);t=rng.uniform(0,6.3);l=rng.uniform(4,16);q.line((x,y,x+np.cos(t)*l,y+np.sin(t)*l),fill=(255,255,255,30) if rng.random()<.5 else (0,0,0,26))
    return im
torn(craft(2300,520,(38,62,52)),'hill',26,12);torn(craft(2300,420,(27,46,44)),'hill2',34,12)
torn(craft(2300,460,(126,82,48)),'desk',5,8);craft(1920,1080,(203,172,128),8,2600).save(O+'kraft.webp',quality=84);craft(1920,1080,(24,30,58),7,2200).save(O+'navy.webp',quality=84);craft(1920,1080,(240,232,212),6,2600).save(O+'cream.webp',quality=84)
save(photo('wave2','戻ってくる波').crop((0,40,1024,414)).resize((2048,748),Image.LANCZOS),'wavephoto')
w=Image.open(O+'wavephoto.webp').convert('RGB');torn(grade(w,(.5,.66,.98),(6,14,36)).convert('RGB'),'wave',60,22)
save(photo('moon8','スマホで撮った月'),'snap')
r=photo('rope12','ロープの柄');r=r.crop((300,84,900,126));save(r.resize((1400,98),Image.LANCZOS),'rope')
def sphere(tex,D,lon0,lat0,light=(-.35,.35,.87),amb=.25,hard=1.0):
    T=np.asarray(tex.convert('RGB')).astype(float);H,W=T.shape[:2];g=(np.arange(D)+.5)/D*2-1;X,Y=np.meshgrid(g,-g);r2=X*X+Y*Y;Z=np.sqrt(np.clip(1-r2,0,1));a=np.radians(lat0);y=Y*np.cos(a)+Z*np.sin(a);z=Z*np.cos(a)-Y*np.sin(a)
    u=((np.degrees(np.arctan2(X,z))+lon0+180)%360)/360*(W-1);v=(90-np.degrees(np.arcsin(np.clip(y,-1,1))))/180*(H-1);u0=u.astype(int);v0=v.astype(int);fu=(u-u0)[...,None];fv=(v-v0)[...,None];u1=(u0+1)%W;v1=np.minimum(v0+1,H-1)
    c=(T[v0,u0]*(1-fu)+T[v0,u1]*fu)*(1-fv)+(T[v1,u0]*(1-fu)+T[v1,u1]*fu)*fv;L=np.array(light)/np.linalg.norm(light);s=np.clip(X*L[0]+Y*L[1]+Z*L[2],0,1)**hard;c*=(amb+(1-amb)*s)[...,None]*1.18
    al=np.clip((1-np.sqrt(r2))*D/2,0,1)*255;return Image.fromarray(np.dstack([np.clip(c,0,255),al]).astype('uint8'))
mo=ImageEnhance.Contrast(Image.open(M+'lroc_lroc_color_poles_4k.png').convert('RGB')).enhance(1.55);a=np.asarray(mo).astype(float)*np.array([1.16,1.12,1.0]);mo=Image.fromarray(np.clip(a+12,0,255).astype('uint8'));m=sphere(mo,1000,0,0,(-.15,.2,.96),.72,.5).filter(ImageFilter.UnsharpMask(2,70,2));save(border(m,10),'moon');mL=sphere(mo,2000,0,0,(-.15,.2,.96),.72,.5).filter(ImageFilter.UnsharpMask(2,60,2));mL.save(O+'moonL.webp',quality=80)
e=Image.open(R+'/build/npm/node_modules/three-globe/example/img/earth-blue-marble.jpg').convert('RGB');E=np.asarray(ImageEnhance.Brightness(e).enhance(1.45)).astype(float);H,W=E.shape[:2];C=np.zeros((H,W))
for q,g in((6,1),(14,.8),(34,.55),(80,.35),(190,.2)):C+=g*np.asarray(Image.fromarray((rng.uniform(0,1,(q,q*3))*255).astype('uint8')).resize((W,H),Image.BICUBIC)).astype(float)/255
k=np.clip((C/C.max()-.60)*4.2,0,.82)[...,None]
save(border(sphere(Image.fromarray(np.clip(E*(1-k)+255*k,0,255).astype('uint8')),760,138,26,(-.4,.35,.85),.35),10),'earth')
for n,o,w,why,g in [('capy1','capyA',620,'カピバラ',0),('capy6','capyB',640,'カピバラ',0),('peng16','pengA',360,'ペンギン',0),('peng6','pengB',380,'ペンギン',0),('house12','house',420,'家',1),('fish15','shark',620,'サメ',2),('fish8','sunfish',380,'マンボウ',2),('whale3','tail',460,'クジラの尾',1)]:
    photo(n,why);im=Image.open(f'{M}cut/{n}.png').convert('RGBA');A=im.split()[3];bb=A.filter(ImageFilter.MinFilter(9)).filter(ImageFilter.MaxFilter(9));im.putalpha(ImageChops.multiply(A,bb.point(lambda v:255 if v>20 else 0)));im=im.crop(im.getbbox());im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
    save(border(im if g==0 else grade(im,(.66,.74,.95),(8,12,28)) if g==1 else grade(im,(.55,.78,.95),(4,18,34))),o)
cy=photo('city14','街のビル');from PIL import ImageDraw
for o,P in {'bldA':[(206,212),(214,204),(322,206),(326,300),(324,470),(206,470)],'bldB':[(434,222),(438,216),(545,214),(548,300),(545,452),(434,456)],'bldC':[(586,205),(690,188),(692,170),(800,166),(804,300),(800,412),(586,412)],'bldD':[(838,264),(948,260),(950,420),(838,424)]}.items():
    a=Image.new('L',cy.size,0);ImageDraw.Draw(a).polygon(P,fill=255);q=cy.convert('RGBA');q.putalpha(a);q=q.crop(q.getbbox());k=300/q.width;save(border(grade(q.resize((300,round(q.height*k)),Image.LANCZOS),(.60,.68,.92),(8,12,30))),o)
photo('dawn4','朝の空').resize((2100,1575),Image.LANCZOS).crop((0,250,2100,1330)).save(O+'dawn.webp',quality=84);d6=photo('dawn6','夜の雲');grade(d6.resize((2100,1575),Image.LANCZOS).crop((0,300,2100,1380)),(.34,.42,.70),(8,12,34)).convert('RGB').save(O+'cloudn.webp',quality=82)
grade(photo('under16','海の底').crop((0,150,1024,768)).resize((2300,1388),Image.LANCZOS),(.32,.62,.82),(2,20,44)).convert('RGB').save(O+'seabed.webp',quality=82);photo('ice1','南極の氷').resize((1500,1125),Image.LANCZOS).save(O+'ice.webp',quality=82)
with open(R+'/src/long/素材.md','w') as f:
    f.write('# ロング動画の素材\n\n## 写真（Flickr の公開写真。Google の Open Images Dataset 経由。表記は CC BY 2.0）\n切り抜き・色の変更・ふち付けの加工あり。投稿時は説明欄に作者名を書く。公開前に、元ページでライセンスが今も同じか確認する。\n\n| 使った場所 | 作品名 | 作者 | 元ページ |\n|---|---|---|---|\n')
    for n,why in used.items():
        s,a,t,u,l=info[pid(n)];assert 'licenses/by/2.0' in l;f.write(f'| {why} | {html.unescape(t).strip()} | {html.unescape(a).strip()} | {u} |\n')
    f.write('\nライセンス: https://creativecommons.org/licenses/by/2.0/\n\n## そのほか\n- 月: NASA’s Scientific Visualization Studio, CGI Moon Kit（LRO / LROC、https://svs.gsfc.nasa.gov/4720 、パブリックドメイン）\n- 地球: NASA Blue Marble（パブリックドメイン。three-globe の配布物から）。雲は自作\n- 楽器の音: FluidR3 GM（MIT ライセンス）。曲は自作\n- 声: VOICEVOX:青山龍星 / VOICEVOX:四国めたん / VOICEVOX:白上虎太郎 / VOICEVOX:玄野武宏\n- 手書き文字: Yomogi（SIL Open Font License）\n')
