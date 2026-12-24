"""第18号の曲。「ころがるうた」が主役（ト長調・4分の4）。3つずつ ころころ 下りて、最後だけ 上がる メロディ。四角い地球では 4つ打ちで かくかく、丸に もどると なめらかに。バスーン・マリンバ・アコーディオン。音符は自作、音は FluidR3 GM（MIT）"""
import numpy as np
from music import render
def _o(ns,k):return [(b,d,[q+k for q in n] if isinstance(n,(list,tuple)) else n+k,v) for b,d,n,v in ns]
def _r(me,n,v,L):return [(b+r*L,d,x,v) for r in range(int(np.ceil(n/L))) for b,d,x in me if b+r*L<n]
t3=1/3
KOR=[(i*1+j*t3,.3,q) for i,(a,b,c) in enumerate([(79,78,76),(76,74,72),(74,72,71),(71,69,67)]) for j,q in enumerate((a,b,c))]+[(4,.9,69),(5,.9,71),(6,1.7,74)]+[(8+i*1+j*t3,.3,q) for i,(a,b,c) in enumerate([(76,74,72),(74,72,71),(72,71,69),(71,69,66)]) for j,q in enumerate((a,b,c))]+[(12,.9,69),(13,.9,74),(14,1.7,67)]
KAK=[(0,.45,67),(1,.45,67),(2,.45,74),(3,.45,74),(4,.45,71),(5,.45,71),(6,.9,67),(8,.45,69),(9,.45,69),(10,.45,72),(11,.45,72),(12,.45,71),(12.5,.45,69),(13,.45,66),(14,.9,67)]
YU=[(0,1.8,71),(2,1.8,74),(4,1.4,76),(5.5,.5,74),(6,1.8,72),(8,1.8,71),(10,1.4,69),(11.5,.5,71),(12,3.4,67)]
CH=[(43,59,62,67),(48,60,64,67),(50,60,62,66),(43,59,62,67),(40,59,64,67),(45,60,64,69),(50,57,60,66),(43,59,62,67)]
ar=lambda n,v=48,d=.9,o=0:[(i*4+k*.5,d,(x[1],x[2],x[3],x[1]+12,x[3],x[2],x[3],x[2])[k]+o,v) for i in range(n) for x in[CH[i%8]] for k in range(8)]
bs=lambda n,v=76,ks=(0,2):[(i*4+k,.8,CH[i%8][0]+(0,7)[j%2]*(CH[i%8][0]<46),v) for i in range(n) for j,k in enumerate(ks)]
pz=lambda n,v=52,ks=(1,3):[(i*4+k,.25,CH[i%8][1:],v) for i in range(n) for k in ks]
pad=lambda n,v=36:[(i*4,4.3,CH[i%8][1:],v) for i in range(n)]
def heya(p,n=2,bp=92):    # へや: ウクレレと バスーン
    return render(p,bp,[(70,62,_o(_r(KOR,n*4,72,16),-12),60),(24,58,[(i*4+k,.5,CH[i%8][1:],58) for i in range(n) for k in(0,1.5,2,3)],70),(32,56,bs(n,70),45)],1.8)
def korogari(p,n=4,bp=176,k=0):    # ころがる: マリンバと アコーディオン
    return render(p,bp,[(12,68,_o(_r(KOR,n*4,90,16),k),45),(21,56,_o(pz(n,62,(.5,1.5,2.5,3.5)),k),45),(32,64,_o(bs(n,90,(0,1,2,3)),k),30),('dr',62,[(i*.5,.1,42,(54,32)[i%2]) for i in range(n*8)]+[(i*2,.1,36,86) for i in range(n*2)]+[(i*2+1,.1,38,74) for i in range(n*2)],35)],1.3)
def kaku(p,n=4,bp=126):    # 四角い: 木琴の 4つ打ち
    return render(p,bp,[(13,64,_r(KAK,n*4,86,16),55),(58,60,bs(n,82,(0,1,2,3)),45),(45,58,pz(n,66),55),('dr',58,[(i,.1,76 if i%2 else 77,66) for i in range(n*4)]+[(i*2,.1,36,72) for i in range(n*2)],40)],1.3)
def noboru(p,n=3,bp=112):    # 坂を 上がる
    return render(p,bp,[(71,60,_r(KAK,n*4,74,16),60),(24,58,pz(n,62,(1,2,3)),60),(43,60,[(i*4+k,.7,CH[i%8][0]+j,74) for i in range(n) for j,k in((0,0),(2,2),(4,3))],45),('dr',50,[(i,.1,37,48) for i in range(n*4)],45)],1.5)
def umi(p,n=3,bp=84):    # 海: ハープと 弦
    return render(p,bp,[(46,60,ar(n,54,1.4),105),(48,56,_r(YU,n*4,58,16),110),(89,44,pad(n,32),125),(43,54,[(i*4,3.8,CH[i%8][0],56) for i in range(n)],75)],3.2)
def wakka(p,n=4,bp=132):    # わっかの 国: ボサノバ
    return render(p,bp,[(73,58,_r(KAK,n*4,70,16),80),(24,60,[(i*4+k,.4,CH[i%8][1:],62) for i in range(n) for k in(0,1.5,2.5,3.5)],55),(32,62,[(i*4+k,.9,CH[i%8][0]+q*(CH[i%8][0]<46),78) for i in range(n) for k,q in((0,0),(1.5,7),(2,7),(3.5,0))],35),('dr',52,[(i*.5,.1,42,32) for i in range(n*8)]+[(i*4+k,.1,37,46) for i in range(n) for k in(0,1.5,3)],40)],1.5)
def shiai(p,n=4,bp=152,k=0):    # サッカー: 小だいこと トランペット
    return render(p,bp,[(56,60,_o(_r(KAK,n*4,80,16),k),45),(57,54,_o(pz(n,64,(0,1.5,3)),k),45),(58,60,_o(bs(n,84,(0,2)),k),35),('dr',62,[(i*.5,.1,38,(68,30,46,36)[i%4]) for i in range(n*8)]+[(i*2,.1,36,82) for i in range(n*2)]+[(0,.4,49,70)],35)],1.4)
def yoru(p,n=3,bp=70):    # 夜: チェレスタ
    return render(p,bp,[(8,56,_r(YU,n*4,54,16),115),(48,46,_o(pad(n,34),0),120),(43,48,[(i*4,3.8,CH[i%8][0],46) for i in range(n)],85)],3.4)
def sora(p,n=5,bp=88):    # 歩いて 宇宙へ: だんだん うすくなる
    v=lambda b:max(26,70-b*2.4)
    return render(p,bp,[(11,60,[(b,d*2,q,v(b)) for b,d,q,_ in _r(YU,n*4,60,16)],105),(89,50,pad(n,40),125),(45,54,[(i*4+k,.3,CH[i%8][1:],max(20,64-i*12)) for i in range(n) for k in(0,1,2,3)],70),(43,54,[(i*4,3.8,CH[i%8][0],56) for i in range(n)],80)],3.4)
def rope(p,n=6,bp=138):    # ロープウェイ: アコーディオンの ワルツ
    me=[(0,2,71),(2,1,74),(3,2,79),(5,1,78),(6,1,76),(7,1,74),(8,1,72),(9,2.8,74)];c=[(43,59,62,67),(48,60,64,67),(50,60,62,66),(43,59,62,67)]
    return render(p,bp,[(21,60,[(b+r*12,d,q,70) for r in range(-(-n//4)) for b,d,q in me if b+r*12<n*3],60),(24,56,[(i*3+j,.3,c[i%4][1:],54) for i in range(n) for j in(1,2)],60),(32,60,[(i*3,1.6,c[i%4][0],74) for i in range(n)],40)],2)
def togari(p,n=2,bp=80):    # とがった てっぺん: ふるえる 弦
    return render(p,bp,[(44,58,[(i*4,4.2,(62,67,71+i%2),62) for i in range(n)],90),(47,56,[(i*4+k*.5,.3,43,34+k*4) for i in range(n) for k in range(8)],60),(9,46,[(i*2+1,.6,86,48) for i in range(n*2)],90)],2)
def maru(p,n=3,bp=80):    # 丸に もどる: 弦と ホルンで なめらかに
    return render(p,bp,[(48,64,[(b,d*1.3,q,68) for b,d,q,_ in _r(YU,n*4,68,16)],110),(60,54,_o(_r(YU,n*4,54,16),-12),100),(46,54,ar(n,52,1.3),95),(43,58,[(i*4,3.8,CH[i%8][0],62) for i in range(n)],70)],3.2)
def hoshi(p,n=2,bp=96):    # 石が あつまる
    return render(p,bp,[(47,60,[(i*.5,.4,43 if i%4 else 38,40+i*4) for i in range(n*8)],70),(48,56,[(i*4,4.2,[q+i*2 for q in(55,62,67)],56+i*12) for i in range(n)],100)],2.6)
def owari(p,n=6,bp=76):    # おわり: ギターと オカリナ
    return render(p,bp,[(79,54,_r(YU,n*4,54,16),105),(24,58,ar(n,48,1.2),85),(12,44,_r(KOR,n*4,34,16),110),(48,48,pad(n,32),120),(32,54,[(i*4,3.6,CH[i%8][0],52) for i in range(n)],60)],3.8)
def hold(p,n):    # アイキャッチ: ころころ → ぴたっ
    bp=[120,138,104,126,112,132][n-1];ins=[13,12,73,56,9,21][n-1];k=[0,0,0,0,0,0][n-1]
    me=[(j*t3+i,.3,q) for i,(a,b,c) in enumerate([(79,78,76),(76,74,72)]) for j,q in enumerate((a,b,c))]+[(2,.5,71),(2.5,.5,69),(3,1,74),(4,2,79 if n%2 else 67)]
    return render(p,bp,[(ins,68,[(b,d,x+k,96) for b,d,x in me],80),(45,58,[(b,.3,[59,62,67],64) for b in(1,2,3,4)],60),(32,62,[(b,.7,q,84) for b,q in((0,43),(1,48),(2,50),(3,50),(4,43))],40),('dr',56,[(b*.5,.1,42,36) for b in range(9)],50)],1.4)
