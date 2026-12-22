"""曲: 音符を書いて実楽器の音（FluidR3 GM、MIT）で鳴らす"""
import struct,subprocess,wave,numpy as np,os
SF='/usr/share/sounds/sf2/FluidR3_GM.sf2'
def vlq(n):
    o=[n&127]
    while n>127:n>>=7;o.append(n&127|128)
    return bytes(o[::-1])
def render(path,bpm,parts,tail=2.5,gain=.7,rev=.6):
    """parts: [(楽器番号 or 'dr', パン0-127, [(拍,長さ,音高 or 和音,強さ)...], 響き)]"""
    ev=[];r=np.random.default_rng(1)
    for k,(prog,pan,notes,*x) in enumerate(parts):
        ch=9 if prog=='dr' else k+(k>=9)
        if prog!='dr':ev.append((0,bytes([0xC0|ch,prog])))
        ev+=[(0,bytes([0xB0|ch,10,pan])),(0,bytes([0xB0|ch,91,x[0] if x else 55]))]
        for b,d,p,v in notes:
            for q in p if isinstance(p,(list,tuple)) else[p]:
                j=r.normal(0,5);a=max(1,int(b*480+j));v2=int(np.clip(v+r.normal(0,5),1,127));ev+=[(a,bytes([0x90|ch,q,v2])),(max(a+20,int((b+d)*480+j)),bytes([0x80|ch,q,0]))]   # 人が弾いたような小さなずれ
    ev.sort(key=lambda e:(e[0],e[1][0]&0xF0==0x90));t=0;tr=b'\0\xffQ\x03'+struct.pack('>I',int(6e7/bpm))[1:]
    for a,m in ev:tr+=vlq(a-t)+m;t=a
    tr+=vlq(int(tail*bpm/60*480))+b'\xff/\0';open(path+'.mid','wb').write(b'MThd'+struct.pack('>IHHH',6,0,1,480)+b'MTrk'+struct.pack('>I',len(tr))+tr)
    subprocess.run(['fluidsynth','-ni','-q','-r','48000','-g',str(gain),'-o','synth.reverb.active=1','-o',f'synth.reverb.level={rev}','-o','synth.reverb.room-size=0.7','-F',path+'.wav',SF,path+'.mid'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    with wave.open(path+'.wav') as w:return np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2)/32768
def night(p):    # 冒頭: 輪のある夜空
    h=[];b=[];pad=[]
    for i,(ch,ba) in enumerate([((62,66,69,73,76,81),38),((62,67,71,74,78,83),43),((61,66,69,73,78,81),42),((62,64,69,74,78,81),45)]):
        for k in range(8):h.append((i*4+k*.5,1.2,ch[[0,2,4,5,3,4,1,2][k]]+(12 if k in(3,)else 0),46+(k%4==0)*12))
        pad.append((i*4,4.1,ch[:4],42));b.append((i*4,3.8,ba,50))
    return render(p,72,[(46,50,h,90),(8,84,[(x+.02,d,n+12,v-16) for x,d,n,v in h[::2]],100),(89,64,pad,90),(48,40,pad,90),(43,64,b,60)],4)
def sting(p):    # 題字
    return render(p,120,[(47,64,[(0,.5,36,112),(.5,.5,36,96),(1,.5,38,108),(2,2,31,122)]),(61,50,[(0,.4,[55,60,63],98),(.5,.4,[55,60,63],88),(1,.4,[56,62,65],100),(2,2.2,[55,59,62,67],112)]),(48,80,[(2,2.4,[43,55,62,67],96)]),(58,60,[(0,.4,36,100),(1,.4,38,100),(2,2.2,31,112)]),(14,90,[(2,3,[67,74],84)]),('dr',64,[(2,2,49,96),(1.5,.1,38,60),(1.75,.1,38,78)])],3)
def stroll(p,bars=8,up=0,big=0):    # 夕涼み: ギターとピチカート
    g=[];ba=[];me=[];cr=[(55,59,62,67),(52,55,59,64),(57,60,64,69),(50,54,60,66)];mel=[(0,1,74),(1,.5,71),(1.5,.5,74),(2,1.5,79),(4,1,76),(5,.5,74),(5.5,.5,71),(6,1.5,67),(8,1,72),(9,.5,71),(9.5,.5,72),(10,1.5,76),(12,.75,74),(13,.5,72),(13.5,.5,69),(14,1.5,66)]
    for i in range(bars):
        c=cr[i%4];ba+=[(i*4,.8,c[0]-12,82),(i*4+2,.8,c[2]-24,70)]
        for k in(1,1.5,2.5,3,3.5):g.append((i*4+k,.35,c[1:],52+(k==3)*12))
    for r in range(bars//4):me+=[(b+r*16,d,n,78) for b,d,n in mel]
    P=[(24,40,g),(45,64,ba),(9,88,[(b,d,n+12,v-22) for b,d,n,v in me]),(73 if not big else 68,74,me),('dr',64,[(b*1.,.1,70,34+(b%2)*18) for b in np.arange(0,bars*4,.5)])]
    if big:P.append((48,50,[(i*4,3.9,[n+12 for n in cr[i%4]],54) for i in range(bars)]))
    return render(p,112,[(a,b,[(x,d,[q+up for q in n] if isinstance(n,(list,tuple)) else n+(0 if a=='dr' else up),v) for x,d,n,v in ns]) for a,b,ns in P])
def office(p,bars=8):    # 相談室: ファゴットとマリンバのとぼけた行進
    ba=[];m=[];f=[];mel=[(0,.4,48),(.5,.4,51),(1,.4,55),(1.5,.4,54),(2,.9,55),(3,.4,51),(3.5,.4,48),(4,.4,50),(4.5,.4,53),(5,.4,56),(5.5,.4,55),(6,1.4,53),(8,.4,48),(8.5,.4,51),(9,.4,55),(9.5,.4,60),(10,.9,58),(11,.4,56),(11.5,.4,55),(12,.4,53),(12.5,.4,51),(13,.4,50),(13.5,.4,47),(14,1.2,48)]
    for i in range(bars):
        r=[36,43,36,43][i%4] if i%4!=1 else 38
        ba+=[(i*4,.5,r,88),(i*4+2,.5,r+7 if r<43 else r-5,76)]
        for k in(1,3):m.append((i*4+k,.3,[60,63,67] if i%2==0 else [59,62,65],58))
    for r in range(bars//4):f+=[(b+r*16,d,n,92) for b,d,n in mel]
    return render(p,104,[(70,56,f),(45,64,ba),(12,86,m),(58,44,[(b,d*.7,n-0,v-34) for b,d,n,v in ba]),('dr',64,[(b,.1,75,40) for b in range(1,bars*4,2)])])
def heist(p,beats,hit):    # 現場: 引っぱる前の高まり。hit 拍で「せーの」
    s=[];d=[];br=[];t=[]
    for b in np.arange(0,beats,.5):
        r=[38,38,41,36][int(b//4)%4];u=b/beats;s.append((b,.3,[r+12,r+24] if b%1 else [r+12,r+19,r+24],int(58+40*u)))
        d.append((b,.1,42,int(38+26*u)))
        if b%2==0:t.append((b,.5,r,int(66+36*u)));d.append((b,.1,36,int(70+30*u)))
        if b%2==1:d.append((b,.1,38,int(44+40*u)))
    for i,c in enumerate([(50,57,62),(50,57,65),(53,60,65),(48,55,64)]*4):
        if i*4>=hit-4 and i*4<beats:br.append((i*4,3.6,c,88))
    for b in np.arange(hit,beats,.125):t.append((b,.12,38,int(50+60*(b-hit)/max(1,beats-hit))))
    return render(p,138,[(48,46,s),(47,64,t),(61,82,br),(43,60,[(b,.4,n if isinstance(n,int) else n,v) for b,_,n,v in t if b%1==0]),('dr',64,d)],2)
def reveal(p):    # 大きな月
    c=[(0,[48,55,60,64,67]),(4,[51,58,63,67,70]),(8,[53,60,65,69,72]),(12,[48,55,60,64,67])]
    return render(p,92,[(48,50,[(b,4.2,n,92) for b,n in c],90),(60,76,[(0,1.5,60,104),(1.5,.5,64,98),(2,2,67,112),(4,1.5,70,108),(5.5,.5,67,96),(6,2,75,114),(8,4,72,112)],80),(46,30,[(k*.25,1,48+[0,4,7,12,16,19,24,28][k%8],64) for k in range(16)],90),(47,64,[(0,2,36,118),(4,2,39,100),(8,2,41,104)]),(14,90,[(0,4,[72,79],70)]),('dr',64,[(0,3,49,108),(0,.2,36,110),(8,3,57,84)])],4)
def dread(p,sec):    # 引いた海: 低い弦のふるえ
    n=int(sec/60*60)+1
    return render(p,60,[(44,50,[(b,4.2,[38,45+(b%8==4)],int(34+56*b/n)) for b in range(0,n,4)],90),(43,64,[(b,3.8,26,int(52+50*b/n)) for b in range(0,n,4)],70),(44,80,[(b+2,4,[62+(b//4)%2,68+(b//4)%2],int(16+58*b/n)) for b in range(4,n,4)],100),(47,64,[(b*.125,.12,33,int(8+88*(b*.125/n)**2)) for b in range(int(n*4),n*8)])],.4)
def tag(p):    # つづく
    return render(p,120,[(45,60,[(0,.3,[60,67],96),(.5,.3,[63,70],90),(1,.3,[62,68],96),(2,.6,[60,63,67],110)]),(70,50,[(0,.3,48,100),(.5,.3,51,96),(1,.3,50,100),(2,1,48,112)]),(47,64,[(2,1.5,36,108)]),(58,64,[(2,.9,36,100)]),('dr',64,[(2,1,57,70)])],2.5)
