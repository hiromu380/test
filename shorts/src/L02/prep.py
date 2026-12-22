"""第2号の写真を「紙の切り貼り」にする。python3 src/L02/prep.py → src/long/mat と src/L02/素材.md。切り抜きは build/cut2.py（rembg isnet）"""
import json,os,html
import numpy as np
from PIL import Image,ImageFilter,ImageChops,ImageDraw,ImageEnhance
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..');M=R+'/build/mat/';O=R+'/src/long/mat/'
sel=json.load(open(M+'sel_L02.json'));info=json.load(open(M+'info.json'));used={};rng=np.random.default_rng(8);L=Image.LANCZOS
def pid(n):k=n.rstrip('0123456789');return sel[k][int(n[len(k):])]
def photo(n,why):used[n]=why;return Image.open(f'{M}oi/{pid(n)}.jpg').convert('RGB')
def grade(im,m,lift=(0,0,0),sat=.72):
    a=im.convert('RGBA');x=np.asarray(a).astype(float);g=x[...,:3].mean(-1,keepdims=True);x[...,:3]=np.clip((x[...,:3]*sat+g*(1-sat))*np.array(m)+np.array(lift),0,255);return Image.fromarray(x.astype('uint8'))
def border(im,b=9):
    w,h=im.size;c=Image.new('RGBA',(w+b*4,h+b*4));c.paste(im,(b*2,b*2),im);a=c.split()[3].filter(ImageFilter.GaussianBlur(b*.8)).point(lambda v:255 if v>26 else 0).filter(ImageFilter.GaussianBlur(1));q=Image.new('RGBA',c.size,(250,247,238,255));q.putalpha(a);q.alpha_composite(c);return q
def save(im,n):im.save(f'{O}{n}.webp',quality=86,method=4)
def noise1(n,oct=(3,9,27,80,240)):
    x=np.zeros(n)
    for i,k in enumerate(oct):x+=np.interp(np.linspace(0,k,n),np.arange(k+1),rng.uniform(-1,1,k+1))/(i+1)**1.15
    return x
def torn(tex,n,amp=20,rim=13,loop=0):   # loop: 左右がつながる
    w,h=tex.size;q=noise1(w+400);k=np.linspace(0,1,400);e=q[:w].copy();e[:400]=q[:400]*k+q[w:]*(1-k);top=26+amp+(e if loop else q[:w])*amp*.6;r=rim+noise1(w,(20,90,300))*rim*.5;y=np.arange(h)[:,None];x=np.asarray(tex.convert('RGB')).astype(float);p=y<top+np.maximum(2,r);x[p]=np.array([243,238,226])+rng.normal(0,5,(p.sum(),1));save(Image.fromarray(np.dstack([np.clip(x,0,255),np.clip((y-top)*255,0,255)]).astype('uint8')),n)
def wide(im,w,h):
    im=im.resize((round(im.width*h/im.height),h),L);c=Image.new('RGB',(w,h));x=0;f=False
    while x<w:c.paste(im.transpose(Image.FLIP_LEFT_RIGHT) if f else im,(x,0));x+=im.width;f=not f
    return c
def clean(im):   # 切り抜きの細かいくずを消す
    A=im.split()[3];q=A.filter(ImageFilter.MinFilter(9)).filter(ImageFilter.MaxFilter(13));im.putalpha(ImageChops.multiply(A,q.point(lambda v:255 if v>20 else 0)));return im.crop(im.getbbox())
for n,o,w,why in [('train5','trainF',900,'新幹線'),('bike12','bike',620,'自転車'),('camel1','camel',640,'ラクダ'),('camel3','camelF',620,'ラクダ'),('owl12','owl',430,'フクロウ'),('hen13','hen',460,'ニワトリ'),('bear11','bear',560,'シロクマ'),('clock20','clock',300,'目覚まし時計'),('fan5','fan',400,'扇風機'),('tangerine13','mikan',330,'みかん'),('food0','ramen',420,'ラーメン'),('food2','burger',330,'ハンバーガー'),('food5','dish',420,'料理'),('cactus14','cactus',300,'サボテン')]:
    photo(n,why);im=Image.open(f'{M}cut/{n}.png').convert('RGBA');im=im if o in('bike','fan') else clean(im);save(border(im.resize((w,round(im.height*w/im.width)),L)),o)
# 新幹線の横顔。柵より上を切り出し、会社のマークと番号は消す
t=photo('train18','新幹線');a=np.asarray(t).copy()
for x0,y0,x1,y1,sy in((646,274,714,300,-30),(460,333,520,347,8),(484,230,508,246,-20),(540,230,553,246,-20)):a[y0:y1,x0:x1]=a[y0+sy:y1+sy,x0:x1] if abs(sy)>=y1-y0 else np.repeat(a[y1+1:y1+2,x0:x1],y1-y0,0)
t=Image.fromarray(a).convert('RGBA');m=Image.new('L',(t.width*2,t.height*2),0);ImageDraw.Draw(m).polygon([(x*2,y*2) for x,y in[(0,193),(300,197),(470,202),(560,207),(620,214),(680,231),(730,253),(770,279),(820,303),(870,324),(905,341),(921,354),(0,357)]],fill=255);t.putalpha(m.resize(t.size,L));t=t.crop((0,190,924,358)).resize((1848,336),L);t.save(M+'trainS.png')
bd=border(t,9);bd.crop((18,0,bd.width,bd.height)).save(O+'trainS.webp',quality=88)
mid=t.crop((90,0,1040,336));bm=border(mid,9);bm.crop((18,0,18+950,bm.height)).save(O+'trainM.webp',quality=88)
# 富士山
f=photo('fuji19','富士山').convert('RGBA');k=f.width/307;P=[(0,139),(30,136),(62,116),(100,90),(117,83),(142,83),(162,90),(192,107),(226,123),(240,121),(270,138),(307,150),(307,190),(0,190)];m=Image.new('L',f.size,0);ImageDraw.Draw(m).polygon([(x*k,y*k) for x,y in P],fill=255);f.putalpha(m.filter(ImageFilter.GaussianBlur(1)));save(border(f.crop(f.getbbox()).resize((1100,round(1100*(f.getbbox()[3]-f.getbbox()[1])/f.width)),L)),'fuji')
# 空
s=photo('sunset3','昼の空');grade(s.crop((0,0,s.width,int(s.height*.72))).resize((2200,1090),L),(1.02,1.12,1.1),(26,26,20),.9).convert('RGB').save(O+'skyd.webp',quality=84)
s=photo('sunset20','夕焼けの空').resize((2200,1480),L).crop((0,250,2200,1430));x=np.asarray(s).astype(float);g=(np.arange(1180)/1180)[:,None,None];x=x*.62+(1-g)*np.array([92,54,120])*.55+g*np.array([255,150,60])*.62;Image.fromarray(np.clip(x,0,255).astype('uint8')).save(O+'skye.webp',quality=84)
s=photo('forest2','夜の空');grade(s.resize((2100,round(2100*s.height/s.width)),L).crop((0,120,2100,1300)),(1.5,1.6,2.0),(8,12,30),.9).convert('RGB').save(O+'skyn.webp',quality=84)
d=photo('desert3','砂漠');d.resize((2100,round(2100*d.height/d.width)),L).crop((0,120,2100,1300)).save(O+'dune.webp',quality=84)
# ちぎり絵の地面。昼色と夕焼け色
E=(1.02,.72,.58)
q=photo('grass1','田んぼ');q=q.crop((0,300,q.width,q.height));q=wide(q,round(q.width*420/q.height)*2,420);torn(grade(q,(1.16,1.0,.78),(16,10,6),.3),'riceD',18);torn(grade(q,E,(10,0,14)),'riceE',18,loop=1)
q=photo('grass7','里の山');q=q.crop((0,40,q.width,440));q=wide(q,round(q.width*460/q.height)*2,460);torn(grade(q,(1.1,1.0,.86),(14,8,2),.45),'hillD',46,12);torn(grade(q,(.72,.5,.62),(18,4,34)),'hillE',46,12,loop=1)
q=photo('snowf1','雪の原');q=wide(q.crop((0,90,q.width,q.height)),2300,560);torn(q,'snowD',26);torn(grade(q,(.42,.52,.9),(8,12,34)),'snowN',26);torn(grade(q,(1.0,.74,.70),(14,0,16)),'snowE',26)
for i in range(4):   # 夕焼け色の海（第1号の海の紙を使う）
    a=Image.open(f'{O}sea{i}.webp').convert('RGBA');x=np.asarray(a).astype(float);l=x[...,:3].mean(-1,keepdims=True);w=l>200;y=l*np.array([1.5,.92,1.02])+np.array([20,4,26]);x[...,:3]=np.where(w,x[...,:3]*np.array([1,.94,.86]),np.clip(y,0,255));save(Image.fromarray(x.astype('uint8')),f'seaE{i}')
# 北極の真上から見た地球（回すと本物と同じ向きにまわる）
def sphere(tex,D,lon0,lat0,light=(-.35,.35,.87),amb=.25,hard=1.0):
    T=np.asarray(tex.convert('RGB')).astype(float);H,W=T.shape[:2];g=(np.arange(D)+.5)/D*2-1;X,Y=np.meshgrid(g,-g);r2=X*X+Y*Y;Z=np.sqrt(np.clip(1-r2,0,1));a=np.radians(lat0);y=Y*np.cos(a)+Z*np.sin(a);z=Z*np.cos(a)-Y*np.sin(a)
    u=((np.degrees(np.arctan2(X,z))+lon0+180)%360)/360*(W-1);v=(90-np.degrees(np.arcsin(np.clip(y,-1,1))))/180*(H-1);u0=u.astype(int);v0=v.astype(int);fu=(u-u0)[...,None];fv=(v-v0)[...,None];u1=(u0+1)%W;v1=np.minimum(v0+1,H-1)
    c=(T[v0,u0]*(1-fu)+T[v0,u1]*fu)*(1-fv)+(T[v1,u0]*(1-fu)+T[v1,u1]*fu)*fv;L=np.array(light)/np.linalg.norm(light);s=np.clip(X*L[0]+Y*L[1]+Z*L[2],0,1)**hard;c*=(amb+(1-amb)*s)[...,None]*1.18
    al=np.clip((1-np.sqrt(r2))*D/2,0,1)*255;return Image.fromarray(np.dstack([np.clip(c,0,255),al]).astype('uint8'))
e=ImageEnhance.Brightness(Image.open(R+'/build/npm/node_modules/three-globe/example/img/earth-blue-marble.jpg').convert('RGB')).enhance(1.6);save(border(sphere(e,760,140,72,(0,.1,1),.7),10),'earthN')
with open(R+'/src/L02/素材.md','w') as f:
    f.write('# 第2号の素材\n\n## 写真（Flickr の公開写真。Google の Open Images Dataset 経由。表記は CC BY 2.0）\n切り抜き・色の変更・ふち付け・車両のマークの消去あり。公開前に、元ページでライセンスが今も同じか確認する。\n\n| 使った場所 | 作品名 | 作者 | 元ページ |\n|---|---|---|---|\n')
    for n,why in used.items():s,a,t,u,l=info[pid(n)];assert 'licenses/by/2.0' in l;f.write(f'| {why} | {html.unescape(t).strip()} | {html.unescape(a).strip()} | {u} |\n')
