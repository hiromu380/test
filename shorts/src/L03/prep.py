"""第3号の写真を「紙の切り貼り」にする。build/venv/bin/python src/L03/prep.py → src/long/mat と src/L03/素材.md。写真を探す言葉は want.json"""
import json,os,html
import numpy as np
from PIL import Image,ImageFilter,ImageChops,ImageDraw,ImageEnhance,ImageOps
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..');M=R+'/build/mat/';O=R+'/src/long/mat/';L=Image.LANCZOS
sel={**json.load(open(M+'sel_L03.json')),**json.load(open(M+'sel_L03b.json')),**json.load(open(M+'sel_L03c.json'))};info=json.load(open(M+'info.json'));used={};rng=np.random.default_rng(3);se=None
def pid(n):k=n.rstrip('0123456789');return sel[k][int(n[len(k):])]
def photo(n,why):used[n]=why;return Image.open(f'{M}oi/{pid(n)}.jpg').convert('RGB')
def cut(n,why,box=None):
    global se
    im=photo(n,why);f=f'{M}cut/L03_{n}.png'
    if box:im=im.crop([round(v*(im.width if i%2==0 else im.height)) for i,v in enumerate(box)])
    if not os.path.exists(f):
        from rembg import remove,new_session
        se=se or new_session('isnet-general-use');o=remove(im,session=se,post_process_mask=True);o.crop(o.getbbox()).save(f)
    return Image.open(f).convert('RGBA')
def grade(im,m,lift=(0,0,0),sat=.72):
    a=im.convert('RGBA');x=np.asarray(a).astype(float);g=x[...,:3].mean(-1,keepdims=True);x[...,:3]=np.clip((x[...,:3]*sat+g*(1-sat))*np.array(m)+np.array(lift),0,255);return Image.fromarray(x.astype('uint8'))
def border(im,b=9):
    w,h=im.size;c=Image.new('RGBA',(w+b*4,h+b*4));c.paste(im,(b*2,b*2),im);a=c.split()[3].filter(ImageFilter.GaussianBlur(b*.8)).point(lambda v:255 if v>26 else 0).filter(ImageFilter.GaussianBlur(1));q=Image.new('RGBA',c.size,(250,247,238,255));q.putalpha(a);q.alpha_composite(c);return q
def save(im,n):im.save(f'{O}{n}.webp',quality=86,method=4)
def rz(im,w):return im.resize((w,round(im.height*w/im.width)),L)
def fit(im,w,h,**k):return ImageOps.fit(im,(w,h),L,**k)
def clean(im):   # 切り抜きの細かいくずを消す
    from scipy import ndimage as nd
    a=np.asarray(im).copy();l,n=nd.label(a[...,3]>40);z=nd.sum(a[...,3]>40,l,range(1,n+1));a[...,3]*=nd.binary_dilation(l==1+int(np.argmax(z)),iterations=2);im=Image.fromarray(a);return im.crop(im.getbbox())
def wob(P,k=7,n=26):   # はさみで切ったような、すこし曲がった線
    out=[]
    for (a,b),(c,d) in zip(P,P[1:]+P[:1]):
        for i in range(n):out.append((a+(c-a)*i/n+rng.normal(0,k*.35),b+(d-b)*i/n+rng.normal(0,k*.35)))
    return out
def poly(im,P):m=Image.new('L',(im.width*2,im.height*2),0);ImageDraw.Draw(m).polygon([(x*2,y*2) for x,y in P],fill=255);im=im.convert('RGBA');im.putalpha(m.resize(im.size,L));return im
# はじめのケーキ
ck=photo('cake20','ショートケーキ');ck=grade(ck,(1.0,1.06,1.12),(4,4,4),.95).convert('RGB');fit(ck,2100,1180,centering=(.5,.35)).save(O+'cakeP.webp',quality=86);q=poly(ck,[(246,290),(322,236),(312,215),(330,165),(365,128),(430,118),(470,88),(488,92),(500,70),(550,54),(600,75),(610,100),(640,112),(668,98),(667,60),(700,27),(745,21),(790,48),(803,95),(785,132),(828,150),(845,190),(870,200),(866,240),(848,300),(845,340),(830,420),(690,740),(560,682),(430,627),(330,577),(296,545),(290,500),(268,420),(270,380),(250,330)]);save(border(rz(q.crop(q.getbbox()),1000),10),'cake')
# 最後のひとくち: スポンジ・クリーム・いちごの写真を重ねる。幅1500、底が下
sp=photo('cakeb22','スポンジの断面');sp=grade(fit(sp.crop((int(sp.width*.12),int(sp.height*.05),int(sp.width*.97),int(sp.height*.9))),1500,1000),(1.10,1.02,.80),(6,2,0),1.0).convert('RGB')
cr=grade(fit(photo('cream19','クリーム').crop((430,60,900,560)),1500,900),(1.08,1.06,1.02),(8,8,8),.6).convert('RGB')
HB=1560;B=Image.new('RGBA',(1300,HB))
def fill(t):return fit(t,1300,HB)
SP=fill(sp)
CR=ImageEnhance.Brightness(ImageEnhance.Contrast(fill(cr.crop((500,150,1100,600)))).enhance(.55)).enhance(1.16)
def lay(tex,P,sh=0):
    q=poly(tex,wob(P,6))
    if sh:q=Image.merge('RGBA',(*ImageEnhance.Brightness(q.convert('RGB')).enhance(1-sh).split(),q.split()[3]))
    B.alpha_composite(q)
X0,X1,X2=170,830,1130   # 前の面と横の面。ひとくち＝幅3cm・高さ5cm
def band(tex,y0,y1,k=0):lay(tex,[(X0,y0),(X1,y0+70),(X1,y1+70),(X0,y1)],k);lay(tex,[(X1,y0+70),(X2,y0-50),(X2,y1-50),(X1,y1+70)],k+.2)
y=1440
for h,t,k in((250,SP,0),(75,CR,.03),(250,SP,0),(75,CR,.03),(250,SP,0),(110,CR,.02)):band(t,y-h-4,y+4,k);y-=h
lay(CR,[(X0,y),(X0+300,y-110),(X2,y-50),(X1,y+74)])
be=cut('berry17','いちご',(.3,.22,.84,.98));b0=rz(be,540).rotate(8,expand=True,resample=Image.BICUBIC);wc=cut('cream9','クリームのつの',(.3,.05,1,1))
B.alpha_composite(b0,(390,y+20-b0.height+0));q=B.crop(B.getbbox());save(border(q,10),'bite');print('bite',q.size,'cake px',1440+70-y)
save(border(rz(be,520)),'berry');save(border(rz(clean(wc),420)),'whip')
sp.resize((2100,1400),L).crop((0,100,2100,1280)).save(O+'sponge.webp',quality=84);fit(cr,2100,1180).save(O+'creamP.webp',quality=84)
q=photo('berry22','いちごの寄り');q.crop((0,int(q.height*.12),q.width,q.height)).resize((2100,1300),L).crop((0,60,2100,1240)).save(O+'berryP.webp',quality=84)
# アリ
for n,o,w in(('ant7','antA',1400),('ant10','antB',900),('ant17','antC',1100)):save(border(rz(clean(cut(n,'アリ')),w),8),o)
save(border(rz(cut('fork8','フォーク'),1500),8),'fork')
# 背景
k=photo('kitchen10','台所');fit(k,2200,1180,centering=(.7,.4)).filter(ImageFilter.GaussianBlur(7)).save(O+'kitchen.webp',quality=82)
g=photo('garden0','庭');g=g.crop((0,0,int(g.width*.44),int(g.height*.62)));fit(g,2200,1180).filter(ImageFilter.GaussianBlur(5)).save(O+'garden.webp',quality=82)
grade(fit(photo('wood23','木のつくえ'),2200,1180),(1.02,.96,.86),(4,0,0),.8).convert('RGB').save(O+'wood.webp',quality=82)
grade(fit(photo('soil4','土'),2200,1180),(.62,.50,.42),(6,2,0),.7).convert('RGB').save(O+'soil.webp',quality=82)
grade(fit(photo('soil14','庭の土'),2200,1180),(1.0,.95,.85),(0,0,0),.8).convert('RGB').save(O+'soilD.webp',quality=82)
save(border(rz(cut('dish0','皿'),1200)),'plate')
save(border(rz(clean(cut('dog16','犬')),620)),'dog');save(border(rz(clean(cut('dog6','犬の顔')),900)),'dogF');save(border(rz(clean(cut('mug1','マグカップ')),640)),'mug')
fit(photo('floor20','居間'),2200,1180,centering=(.5,.35)).filter(ImageFilter.GaussianBlur(9)).save(O+'living.webp',quality=82)
fit(photo('floor10','出口のある部屋'),2200,1180,centering=(.5,.3)).filter(ImageFilter.GaussianBlur(7)).save(O+'hall.webp',quality=82)
grade(fit(photo('floor1','床板'),2200,1180),(1.0,.9,.82),(0,0,0),.85).convert('RGB').save(O+'floorW.webp',quality=82)
fit(photo('blade18','草'),2200,1180).save(O+'lawn.webp',quality=80)
with open(R+'/src/L03/素材.md','w') as f:
    f.write('# 第3号の素材\n\n## 写真（Flickr の公開写真。Google の Open Images Dataset 経由。表記は CC BY 2.0）\n切り抜き・合成・色の変更・ふち付け・ぼかしあり。公開前に、元ページでライセンスが今も同じか確認する。\n\n| 使った場所 | 作品名 | 作者 | 元ページ |\n|---|---|---|---|\n')
    for n,why in used.items():s,a,t,u,l=info[pid(n)];assert 'licenses/by/2.0' in l;f.write(f'| {why} | {html.unescape(t).strip()} | {html.unescape(a).strip()} | {u} |\n')
