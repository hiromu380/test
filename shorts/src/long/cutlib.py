"""写真を「紙の切り貼り」にする共通部品（第4号から）。使い方: from cutlib import *; lib=Lib('L04', ['L04']); lib.cut('cow5','牛') …; lib.credits(題, 追記)"""
import json,os,html
import numpy as np
from PIL import Image,ImageFilter,ImageDraw,ImageEnhance,ImageOps
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..');M=R+'/build/mat/';O=R+'/src/long/mat/';L=Image.LANCZOS
def grade(im,m,lift=(0,0,0),sat=.72):
    a=im.convert('RGBA');x=np.asarray(a).astype(float);g=x[...,:3].mean(-1,keepdims=True);x[...,:3]=np.clip((x[...,:3]*sat+g*(1-sat))*np.array(m)+np.array(lift),0,255);return Image.fromarray(x.astype('uint8'))
def border(im,b=9):
    w,h=im.size;c=Image.new('RGBA',(w+b*4,h+b*4));c.paste(im,(b*2,b*2),im);a=c.split()[3].filter(ImageFilter.GaussianBlur(b*.8)).point(lambda v:255 if v>26 else 0).filter(ImageFilter.GaussianBlur(1));q=Image.new('RGBA',c.size,(250,247,238,255));q.putalpha(a);q.alpha_composite(c);return q
def save(im,n,q=86):im.save(f'{O}{n}.webp',quality=q,method=4);print(n,im.size)
def rz(im,w):return im.resize((w,round(im.height*w/im.width)),L)
def fit(im,w=2200,h=1180,**k):return ImageOps.fit(im,(w,h),L,**k)
def clean(im):
    from scipy import ndimage as nd
    a=np.asarray(im).copy();l,n=nd.label(a[...,3]>40);z=nd.sum(a[...,3]>40,l,range(1,n+1));a[...,3]*=nd.binary_dilation(l==1+int(np.argmax(z)),iterations=2);im=Image.fromarray(a);return im.crop(im.getbbox())
def blur(im,r):return im.filter(ImageFilter.GaussianBlur(r))
class Lib:
    def __init__(s,ep,sels=None):s.ep=ep;s.sel={};s.used={};s.se=None;s.info=json.load(open(M+'info.json'));[s.sel.update(json.load(open(f'{M}sel_{e}.json'))) for e in sels or [ep]]
    def pid(s,n):
        for k in sorted(s.sel,key=len,reverse=True):
            if n.startswith(k) and n[len(k):].isdigit():return s.sel[k][int(n[len(k):])]
        raise KeyError(n)
    def photo(s,n,why):s.used[n]=why;return Image.open(f'{M}oi/{s.pid(n)}.jpg').convert('RGB')
    def crop(s,im,b):return im.crop([round(v*(im.width if i%2==0 else im.height)) for i,v in enumerate(b)])
    def cut(s,n,why,box=None,model='isnet-general-use'):
        im=s.photo(n,why);f=f'{M}cut/{s.ep}_{n}.png'
        if box:im=s.crop(im,box)
        if not os.path.exists(f):
            from rembg import remove,new_session
            s.se=s.se or new_session(model);o=remove(im,session=s.se,post_process_mask=True);o.crop(o.getbbox()).save(f)
        return Image.open(f).convert('RGBA')
    def credits(s,title,tail):
        o=[f'# {title}の素材\n\n## 写真（Flickr の公開写真。Google の Open Images Dataset 経由。表記は CC BY 2.0）\n切り抜き・合成・色の変更・ふち付け・ぼかしあり。公開前に、元ページでライセンスが今も同じか確認する。\n\n| 使った場所 | 作品名 | 作者 | 元ページ |\n|---|---|---|---|']
        for n,why in s.used.items():
            _,a,t,u,l=s.info[s.pid(n)];assert 'licenses/by/2.0' in l;o.append('| '+' | '.join(html.unescape(x).strip().replace('|','/') for x in (why,t,a,u))+' |')
        open(f'{R}/src/{s.ep}/素材.md','w').write('\n'.join(o)+'\n'+tail)
