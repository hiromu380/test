import sys;sys.path.insert(0,R+'/src/L25');sys.modules.pop('tunes',None);import tunes as tu
exec(open(R+'/src/long/sfx.py').read())
_c=[0]
def bk():_c[0]+=1;return f'{b}{_c[0]:02d}'
def M_(f,at,g,cut,*a,fade=.2,fin=0,**k):bgm(at,f(bk(),*a,**k),g,cut=cut,fade=fade,fin=fin)
of=music.office(b+'of');off=lambda k,to,g=.36:bgm(v(k)-.1,of,g,cut=to,fade=.08)
def shut(*ks):
    for k in ks:cut_(k);boom(v(k)-.05,.7)
def nami(a,z,g=.03):   # 岸の ちゃぷちゃぷ
    d=z-a;q=tt(d);x=nz(d,200,1500)*(.5+.5*np.sin(q*2.3+np.sin(q*.9)))**2;add(fx,a,x*np.minimum(1,np.minimum(q/.4,(d-q)/.4)),g)
    [plop(a+.5+j*.83+.2*np.sin(j*2.1),360+(j*97)%200,g*.9,((j*3)%5-2)*.12) for j in range(int((d-.8)/.83))]
def basya(at,g=.4,d=1.1):   # ばしゃーん
    q=tt(d);add(fx,at,nz(d,300,5200)*np.exp(-q*4.2)*np.minimum(1,q*60),g*.55);plop(at,170,g);[plop(at+.12+j*.09,480+(j*170)%500,g*.25*(1-j*.1),((j*3)%5-2)*.15) for j in range(7)]
def pisha(at,g=.14):q=tt(.14);add(fx,at,nz(.14,900,6000)*np.exp(-q*26),g);plop(at,420,g*.7)
def hashiri(a,z,d=.14,g=.13):[pisha(a+j*d,g*(1 if j%2 else .8)) for j in range(int((z-a)/d))]
def tori(a,z,g=.02):   # 小鳥
    [squeak(a+j*1.7+k*.13+.4*np.sin(j),.09,3600+500*np.sin(j*2+k),g) for j in range(int((z-a)/1.7)) for k in range(3)]
def poko(at,g=.3,f=230):plop(at,f,g);tap(at,g*.4,500,.05)
def jet(a,z,g=.08):d=z-a;q=tt(d);x=nz(d,140,1600)*(.75+.25*np.sin(2*np.pi*23*q));add(fx,a,x*np.minimum(1,np.minimum(q/.12,(d-q)/.2)),g)
def awa(a,z,g=.06):[plop(a+j*.06,240+(j*137)%420,g*(1+((j*5)%4)/3),((j*3)%7-3)*.1) for j in range(int((z-a)/.06))]
def tyapu(at,g=.2):plop(at,300,g);pisha(at+.03,g*.4)
def kane(at,g=.10):ding(at,1568,g);ding(at+.09,2093,g*.9)
def moeru(a,z,g=.03):d=z-a;q=tt(d);x=nz(d,60,420)*(.8+.2*np.sin(q*5.1+np.sin(q*2.3)));add(fx,a,x*np.minimum(1,np.minimum(q/.3,(d-q)/.3)),g)   # 太陽の ごうごう
def jyu(at,d=1.2,g=.16):q=tt(d);add(fx,at,nz(d,1800,9000)*np.exp(-q*3/d)*np.minimum(1,q*50),g)   # じゅわー
def kachi(a,z,d=.5,g=.09):[tap(a+j*d,g*(1 if j%2 else .7),1900,.02) for j in range(int((z-a)/d))]
def furu(a,z,g=.02):[tap(a+j*.055,g,2600,.02) for j in range(int((z-a)/.055))]   # ふるえ
def koin_(at,g=.06,p=0):   # 1円玉「ちりん」
    q=tt(.4);k=1+.06*np.sin(at*37);add(fx,at,(np.sin(2*np.pi*3150*k*q)+.6*np.sin(2*np.pi*4720*k*q)+.35*np.sin(2*np.pi*6900*k*q))*np.exp(-q*16),g,p)
def jara(a,z,g=.05,d=.045):   # じゃらじゃら
    [koin_(a+j*d+.02*np.sin(j*7.1),g*(.5+.5*abs(np.sin(j*3.7))),((j*5)%7-3)*.13) for j in range(int((z-a)/d))];q=tt(z-a);add(fx,a,nz(z-a,2500,9000)*(.6+.4*np.sin(q*31)*np.sin(q*7.3))*np.minimum(1,np.minimum(q/.15,(z-a-q)/.25)),g*.55)
def deru(a,z,g=.10):q=tt(z-a);x=nz(z-a,50,260)*(.6+.4*np.sin(2*np.pi*19*q));add(fx,a,x*np.minimum(1,np.minimum(q/.2,(z-a-q)/.25)),g)   # エンジン
def aruku(a,z,d=.39,g=.10):[tap(a+j*d,g*3,190 if j%2 else 230,.10) for j in range(int((z-a)/d))]
def nobori(a,z,d=.26,g=.09):[tap(a+j*d,g*3,(210,250)[j%2]+j%8*6,.09) for j in range(int((z-a)/d))]   # 木の階段
def haa(a,z,g=.035,d=.9):   # 宇宙服の いき
    for j in range(int((z-a)/d)):q=tt(d*.8);add(fx,a+j*d,nz(d*.8,500,2600)*np.sin(np.pi*q/(d*.8))**2,g*(1 if j%2 else .7))
def jizz(at,d=.8,g=.05):q=tt(d);add(fx,at,nz(d,2600,8000)*(.5+.5*np.sign(np.sin(q*170)))*np.minimum(1,(d-q)*8),g)   # 日ざし
def hibana(a,z,g=.07):q=tt(z-a);add(fx,a,nz(z-a,1500,9000)*(.6+.4*np.sin(q*83))*np.exp(-q*.7)*np.minimum(1,np.minimum(q/.05,(z-a-q)/.3)),g)   # ブレーキ
def goro(a,z,g=.10,f=95):d=z-a;q=tt(d);x=nz(d,60,420)*(.55+.45*np.sin(2*np.pi*(5*q+2*q*q/max(d,1))));add(fx,a,x*np.minimum(1,np.minimum(q/.1,(d-q)/.12)),g)   # ごろごろ
def koro_(a,z,d=.17,g=.10):[tap(a+j*d,g*3*(1 if j%3 else 1.5),520+j%3*90,.05) for j in range(int((z-a)/d))]   # ころころ
def kokeko(at,g=.10):
    for t0,d,a,z in((0,.16,620,760),(.20,.14,760,900),(.38,.62,980,700)):q=tt(d);f=a*(z/a)**(q/d);x=np.sin(2*np.pi*np.cumsum(f)/SR);add(fx,at+t0,(np.sign(x)*.4+x*.6+.3*np.sin(3*2*np.pi*np.cumsum(f)/SR))*np.sin(np.pi*np.minimum(1,q/d))**.5,g)
def don_(at,g=.5):boom(at,g);tap(at,g*.8,140,.12)

def bun(a,z,g=.03,f=470,near=0):   # 蚊の 羽音。near: 終わりに 近づく
    if z-a<.15:return
    d=z-a;q=tt(d);w=f*(1+.03*np.sin(q*5.3+np.sin(q*2.1)*2)+.012*np.sin(q*31));p=2*np.pi*np.cumsum(w)/SR;x=np.sin(p)+.55*np.sin(2*p)+.3*np.sin(3*p)+.14*np.sin(4*p);e=(.55+.45*np.sin(q*2.7+1)) if not near else (.15+.85*(q/d)**2);add(fx,a,x*e*np.minimum(1,np.minimum(q/.15,(d-q)/.08)),g)
def bunb(a,z,g=.04,f=190,near=0):bun(a,z,g,f,near)   # アブ・ハエ・ブヨ
def mure_(a,z,g=.05):   # むれ
    if z-a<.4:return
    d=z-a;q=tt(d);x=sum(np.sin(2*np.pi*np.cumsum(f*(1+.03*np.sin(q*(2+i*.7)+i)))/SR+i) for i,f in enumerate((180,233,310,402,455,520)))/3;add(fx,a,(x+nz(d,300,1500)*.8)*np.minimum(1,np.minimum(q/.3,(d-q)/.25)),g)
def hasya(a,z,d=.24,g=.12):[don_(a+j*d,g*(1 if j%2 else .7)) for j in range(int((z-a)/d))]   # ひづめ
def pati(at,g=.6):q=tt(.2);add(fx,at,nz(.2,700,6000)*np.exp(-q*34),g);tap(at,g*.6,900,.03)   # ぱちん
def sen_(a,z,g=.03):
    if z-a<.3:return
    d=z-a;q=tt(d);x=nz(d,120,900)*(.8+.2*np.sin(2*np.pi*11*q))+.12*np.sin(2*np.pi*98*q);add(fx,a,x*np.minimum(1,np.minimum(q/.3,(d-q)/.3)),g)
def semi(a,z,g=.012):d=z-a;q=tt(d);add(fx,a,nz(d,3800,6200)*(.5+.5*np.sin(2*np.pi*(9+3*np.sin(q*.6))*q))*np.minimum(1,np.minimum(q/.6,(d-q)/.4)),g)
MS=lambda f,k,g=1.,z=None,n=2,bp=100,**o:M_(f,s(k)+.03,g,z,n,bp,**o)
def kaze(a,z,g=.10):
    if z-a<.4:return
    d=z-a;q=tt(d);add(fx,a,nz(d,250,2600)*(.7+.3*np.sin(q*9+np.sin(q*4)))*np.minimum(1,np.minimum(q/.2,(d-q)/.2)),g)
def pyon(at,g=.14):slide(at,.28,320,760,g*.4);tap(at+.3,g,260,.06)
def step(a,z,iv,g=.5):   # ポチの 足音
    x=a
    while x<z:boom(x,g);x+=iv
def dosun(at,g=1.):boom(at,g);boom(at+.08,g*.8);rumble(at+.05,at+1.3,g*.32)
def gabu(at,g=.6):crunch(at,1,.1,g);thud(at,g*.6)
def hum(a,z,g=.30,f=46):   # 口を とじた 低い 声
    d=z-a;q=tt(d);x=np.sin(2*np.pi*f*q+1.2*np.sin(2*np.pi*5.2*q))+.7*np.sin(2*np.pi*f*2*q)+.45*np.sin(2*np.pi*f*3*q)+.2*np.sin(2*np.pi*f*4*q);add(fx,a,x*np.minimum(1,np.minimum(q/.5,(d-q)/.6)),g)
def piyo(at,g=.10,n=2):[slide(at+j*.22,.14,1500,2300,g*.5) for j in range(n)]
def coco(at,g=.10):[slide(at+j*.16,.09,700,950,g*.6) for j in range(3)]
def kana2(at,g=.09):[ding(at+j*.12,q,g) for j,q in enumerate((1175,1480,1760))]
def ame(a,z,g=.06):furu(a,z,g)

def hop(at,w,g=.14,f=300):slide(at,min(1.6,w*.62),f,f*2.3,g*.36);tap(at,g*1.6,300,.05);thud(at+w,g*2.2)
def hops(at,w,gap,z,g=.14,f=300):
    while at<z-.2:
        if at+w<z:hop(at,w,g,f)
        else:slide(at,min(1.6,w*.62),f,f*2.3,g*.36)
        at+=w+gap
def tuma_(at,n=1):[tap(at+j*.09,.5,1500+j*250,.04) for j in range(3*n)];boom(at+.3,.5);sparkle(at+.35,10,.05)
def hane_(a,z,d=.42,g=.16):[whoosh(a+j*d,d*.8,g) for j in range(int((z-a)/d))]
def rat(at,d=.5,g=.12):[tap(at+j*.045,g*(1-j*.045/d*.7),1700+(j*371)%900,.03) for j in range(int(d/.045))]   # 缶の カチャカチャ
def kan(at,g=.2):ding(at,820,g*.5);ding(at,1310,g*.3);tap(at,g*1.5,900,.05);rat(at+.02,.25,g*.4)
def fuwa(a,z,g=.02):d=z-a;q=tt(d);add(fx,a,(np.sin(2*np.pi*(520+40*np.sin(q*1.1))*q/1)+.5*np.sin(2*np.pi*783*q))*(.5+.5*np.sin(q*1.7))*np.minimum(1,np.minimum(q/.6,(d-q)/.6)),g)
G=lambda n:.4515*n
# 先出し
MS(tu.sora_,'o0',1.0,s('o1')-.05,4,132,fade=.05);hane_(s('o0')+.1,s('o0')+4.5,.48,.22);coco(s('o0')+1.9,.13);whoosh(s('o0')+.2,1.4,.25);shut('o1');cut_('o2');off('o2',e('o2')+.1);tuma_(v('o2')+.35)
cut_('ttl');bgm(s('ttl')+.05,music.sting(b+'st'),.9,cut=s('a0')-.02,fade=.3);hane_(s('ttl')+.3,s('ttl')+3.5,.7,.14)
# 1 とどかない
cut_('a0');MS(tu.ie,'a0',1.0,v('a1')-.1,4,116,fade=.2);aruku(s('a0')+.3,s('a0')+2.3,.39,.10);hops(s('a0')+2.9,G(1),.55,e('a0'),.16,420);cut_('a1');cut_('a2');off('a2',v('a3')-.1);hops(s('a2')+.3,G(1),.5,e('a2'),.09,420);thud(v('a2')+1.32,.4);shut('a3');cut_('a4');off('a4',e('a4')+.1);thud(v('a4')+.62,.35);cut_('a5')
cut_('a6');MS(tu.ie,'a6',.8,e('a6')-.1,2,116,fade=.2,hi=1);[slide(s('a6')+.2+j*.769,.3,700,300,.05) for j in range(4)];shut('a7');cut_('a8');slide(s('a8')+.05,.4,300,900,.09);thud(s('a8')+.45,.6);cut_('a9');tuma_(s('a9')+1.75);M_(tu.kaze2,s('a9')+2.9,1.0,v('a10')-.05,2,126,fade=.1);hop(s('a9')+3.4,G(2),.16,340);hop(s('a9')+4.7,G(2),.16,340);cut_('a10');thud(v('a10')+.52,.6)
# 2 半分
cut_('b0');MS(tu.kaze2,'b0',1.05,v('b2')-.05,6,126,fade=.1);hops(s('b0')+.7,G(2),.45,e('b0'),.17,340);shut('b1');cut_('b2');off('b2',e('b2')+.1);hops(s('b2')+.2,G(2),.4,e('b2'),.09,340);thud(v('b2')+1.22,.45);cut_('b3')
cut_('b4');MS(tu.gyu,'b4',1.1,v('b6')-.1,4,84,fade=.2);[plop(s('b4')+1.7+j*.17,300+j*14,.05) for j in range(28)];creak(s('b4')+.4,.6,.05);cut_('b6');off('b6',e('b6')+.1);[(plop(s('b6')+.87+j*2.2,180,.16),plop(s('b6')+1.13+j*2.2,150,.16)) for j in range(1)];cut_('b7');pop(v('b7')-.05,520,.14)
cut_('b8');MS(tu.sinob,'b8',1.1,s('b8')+3.05,2,100,fade=.03);slide(s('b8')+.3,.9,240,300,.06);slide(s('b8')+1.5,1.55,900,240,.09);aruku(s('b8')+1.7,s('b8')+2.9,.2,.09);thud(s('b8')+3.1,.7);plop(s('b8')+3.12,150,.4);cut_('b10');off('b10',e('b10')+.1);[(tap(s('b10')+q,.3,300,.05)) for q in(.87,1.13)];cut_('b11');boom(v('b11')-.03,.4);plop(s('b11')+1.9,150,.3);shut('b12')
# 3 3分の1
cut_('c0');MS(tu.ie,'c0',.8,s('c0')+1.7,1,120,fade=.05);tuma_(s('c0')+1.75);cut_('c1');off('c1',e('c1')+.1);sparkle(v('c1')+1.2,8,.05)
cut_('c2');MS(tu.san,'c2',1.0,s('c2')+3.15,2,120,fade=.05);hop(s('c2')+.6,G(3),.17,300);slide(s('c2')+2.5,.6,300,760,.06);kan(s('c2')+3.18,.3);rat(s('c2')+3.2,1.3,.16);thud(s('c2')+3.86,.35);shut('c3');cut_('c4');off('c4',e('c4')+.1);hop(s('c4')+.15,G(3),.10,300);thud(v('c4')+.12,.4)
cut_('c5');[rat(s('c5')+j*.714,.32,.22) for j in range(4)];cut_('c6');boom(v('c6')-.03,.45);cut_('c7');MS(tu.san,'c7',.8,v('c8')-.05,2,120,fade=.1);hops(s('c7')+.1,G(3),.25,e('c7'),.10,300);cut_('c8');cut_('c9')
cut_('c10');MS(tu.nezu,'c10',1.0,v('c12')-.1,5,132,fade=.2);squeak(s('c10')+.9,.12,5200,.03);squeak(s('c10')+2.1,.1,5600,.03);cut_('c11');[pop(s('c11')+.1+j*.5,460+j*90,.14) for j in range(3)];patter(s('c11')+.8,e('c11'),.06,.09);[slide(s('c11')+2.6+j*.4,.6,300,500+j*220,.05) for j in range(3)];M_(tu.nezu,v('c12')-.1,.45,e('c12')+.2,4,132,fade=.3);sparkle(v('c12')+1.9,10,.05);cut_('c13');thud(v('c13')+.25,.45)
cut_('c14');MS(tu.hasi,'c14',1.05,v('c15')-.05,4,164,fade=.05);aruku(s('c14'),e('c14'),.175,.10);shut('c15')
# 4 月
cut_('d0');MS(tu.ie,'d0',.7,s('d0')+1.6,1,116,fade=.05);tuma_(s('d0')+1.75);slide(s('d0')+3.3,1.0,220,640,.12);thud(s('d0')+4.33,1.);creak(s('d0')+4.35,.3,.12);[ding(s('d0')+4.45+j*.12,1400+j*180,.03) for j in range(5)];slide(s('d0')+4.4,1.2,600,240,.06);thud(s('d0')+5.65,.5);[squeak(s('d0')+5.9+j*.33,.08,2600,.03) for j in range(5)]
cut_('d1');cut_('d2');off('d2',e('d2')+.1);sparkle(v('d2')+1.1,8,.05);cut_('d3');off('d3',e('d3')+.1);slide(s('d3')+.2,1.,220,640,.06);cut_('d4');pop(v('d4')-.05,480,.14)
cut_('d5');slide(s('d5')+.7,.42,240,480,.12);kan(s('d5')+1.12,.5);boom(s('d5')+1.12,.5);M_(tu.tuki,s('d5')+1.2,1.1,s('d6')-.03,2,72,fade=.05);[rat(s('d5')+1.4+j*.32,.12,.07) for j in range(8)];thud(s('d5')+3.75,.4);aruku(s('d5')+4.4,s('d5')+6.9,.39,.08);shut('d6')
cut_('d7');off('d7',e('d7')+.1);slide(s('d7')+.2,.45,500,420,.07);thud(s('d7')+.65,.3);slide(s('d7')+.8,2.3,320,900,.06);thud(s('d7')+3.1,.5);cut_('d8');slide(s('d8')+.3,1.2,360,700,.07);kan(s('d8')+1.52,.3);furu(s('d8')+1.5,s('d8')+1.9,.05);slide(s('d8')+1.6,1.7,800,380,.07);kan(s('d8')+3.3,.4);kan(s('d8')+3.7,.18);cut_('d9')
# 5 町
cut_('e0');MS(tu.tuki,'e0',1.15,v('e2')-.05,4,72,fade=.2);hops(s('e0')+.2,G(6),.28,e('e1'),.12,220);bark(s('e0')+2.2,.22,.4);cut_('e2');M_(tu.tuki,s('e2')+.02,.5,e('e2')+.2,2,72,fade=.2);haa(s('e2')+.1,e('e2'),.03);cut_('e3');M_(tu.fune_,s('e3')+.05,.8,e('e3')+.1,3,96,fade=.2);pop(v('e3')+.1,520,.14);jet(s('e3')+.5,s('e3')+4.8,.03);cut_('e4');cut_('e5');off('e5',e('e5')+.1);jet(s('e5')+.1,s('e5')+2.2,.03);cut_('e6')
cut_('e7');MS(tu.bura,'e7',1.2,e('e9')-.1,8,52,fade=.4);[creak(s('e7')+.6+j*3.45,1.1,.05) for j in range(4)];tori(s('e7'),e('e9'),.010)
cut_('e10');M_(tu.niwa_,s('e10')+.05,.9,s('e10')+2.35,2,140,fade=.03);[coco(s('e10')+q,.12) for q in(.2,.9)];hane_(s('e10')+1.7,s('e10')+6.4,.3,.26);kokeko(s('e10')+2.4,.10);slide(s('e10')+2.4,2.4,260,900,.06);M_(tu.sora_,s('e10')+3.2,1.05,s('e11')-.03,2,132,fade=.05);shut('e11');cut_('e12');MS(tu.sora_,'e12',1.1,v('e13')-.1,4,132,fade=.1);hane_(s('e12'),e('e12'),.48,.18);coco(s('e12')+1.5,.12)
cut_('e13');off('e13',e('e13')+.1);kachi(v('e13')+1.5,v('e13')+2.2,.06,.08);ding(v('e13')+2.25,1568,.09);cut_('e14');cut_('e15');whoosh(v('e15')+.3,.4,.2);cut_('e16');slide(s('e16')+.05,.4,300,900,.09);thud(s('e16')+.45,.5)
# 6 とぶ
cut_('f0');aruku(s('f0')+.2,s('f0')+3.4,.21,.12);hane_(s('f0')+.6,s('f0')+3.4,.42,.2);M_(tu.jun,s('f0')+.05,.95,s('f0')+3.45,2,150,fade=.03);M_(tu.tobu,s('f0')+3.5,1.35,v('f2')-.05,8,104,fade=.15);whoosh(s('f0')+3.4,1.,.4);kaze(s('f0')+3.6,e('f1'),.05);cut_('f1');hane_(s('f1')+.4,e('f1'),.84,.10);cut_('f2');M_(tu.tobu,v('f2')-.05,.55,e('f3')+.2,3,104,fade=.4);kaze(s('f2'),e('f3'),.04)
cut_('f4');MS(tu.sora_,'f4',.7,s('f4')+3.3,2,132,fade=.1);hane_(s('f4')+.2,s('f4')+3.3,.5,.14);thud(s('f4')+3.45,.5);cut_('f5');pop(v('f5')-.05,560,.14);cut_('f6');M_(tu.jun,s('f6')+.05,.9,v('f7')-.05,2,150,fade=.03);[whoosh(s('f6')+.1+j*.45,.3,.22) for j in range(10)];[kan(s('f6')+.5+j*.6,.16) for j in range(7)];cut_('f7')
cut_('f8');coco(s('f8')+.2,.16);hane_(s('f8')+.1,s('f8')+4.5,.3,.2);kan(s('f8')+1.4,.3);whoosh(s('f8')+1.2,.5,.4);M_(tu.niwa_,s('f8')+1.5,1.05,v('f9')-.05,4,140,fade=.05);thud(s('f8')+4.6,.4);shut('f9');cut_('f10');off('f10',e('f10')+.1);slide(s('f10')+.6,1.2,260,1100,.07);thud(v('f10')+2.2,.45);shut('f11')
# 7 100分の1
cut_('g0');tuma_(s('g0')+1.85);cut_('g1');off('g1',e('g1')+.1);slide(s('g1')+1.4,1.6,240,1200,.06);thud(v('g1')+2.2,.4);cut_('g2');pop(v('g2')-.05,560,.14)
cut_('g3');slide(s('g3')+.7,2.6,200,800,.10);M_(tu.yukk,s('g3')+.8,1.15,v('g4')-.05,2,46,fade=.4);kaze(s('g3')+.8,e('g3'),.025);[tap(s('g3')+.7+j,.12,1500,.03) for j in range(20)];M_(tu.yukk,s('g6')-.1,1.0,v('g7')-.1,2,46,fade=.4);tori(s('g6')+1,s('g6')+6,.02);[tap(s('g6')+j*1.13,.12,1500,.03) for j in range(7)]
cut_('g8');M_(tu.yukk,s('g8'),.9,s('g8')+2.9,1,60,fade=.2);kan(s('g8')+3.05,.25);coco(s('g8')+3.4,.14);sparkle(s('g8')+3.1,12,.05);shut('g9');cut_('g10');off('g10',e('g10')+.1);cut_('g11');rat(v('g11')+1.,.5,.12)
cut_('g12');[creak(s('g12')+.2+j*.5,.4,.09) for j in range(5)];rat(s('g12')+.3,2.3,.06);cut_('g12');whoosh(s('g12')+2.85,.45,.4);boom(s('g12')+3.32,.7);[tap(s('g12')+3.32+j*.08,.6,1500+j*250,.04) for j in range(3)];cut_('g13');cut_('g14');boom(v('g14')-.03,.6)
# 8 ゼロ
cut_('h0');M_(tu.zero,s('h0')+.1,1.15,v('h2')-.1,5,66,fade=.5);fuwa(s('h0'),e('h1'),.012);cut_('h2');off('h2',e('h2')+.1);cut_('h3');M_(tu.zero,s('h3')+.05,1.05,v('h5')-.1,4,66,fade=.5);bark(s('h3')+1.2,.2,.4);bark(s('h3')+4.0,.15,.4);squeak(s('h3')+2.6,.3,900,.02);cut_('h5');off('h5',e('h6')+.1);whoosh(s('h5')+.5,1.4,.14);thud(v('h6')+.75,.45)
cut_('h7');creak(s('h7')+.2,.6,.03);cut_('h8');off('h8',e('h8')+.1);wind(v('h8')+.3,e('h8')+.2,.12);shut('h9');cut_('h10');off('h10',e('h10')+.1);jet(s('h10')+.1,e('h10'),.03);thud(v('h10')+2.7,.35);cut_('h11');cut_('h12');M_(tu.namida,s('h12')+.1,1.15,e('h14')+.1,4,56,fade=.6);[plop(s('h12')+1+j*.7,600-j*40,.05) for j in range(6)]
cut_('i0');M_(tu.kuro_,s('i0')+.05,1.2,v('i2')-.1,3,54,fade=.4);wind(s('i0')+.3,s('i0')+5.5,.16);bubbles(s('i0')+1,e('i0'),.05);cut_('i1');cut_('i2');M_(tu.kuro_,s('i2'),.5,e('i2')+.1,2,54,fade=.3);shut('i3');cut_('i4');M_(tu.jun,s('i4')+.05,.8,s('i4')+4.9,3,150,fade=.05);[whoosh(s('i4')+.2+j*.34,.25,.14) for j in range(14)];cut_('i5')
cut_('i6');M_(tu.tasu,s('i6')+.1,1.2,s('i7')-.03,3,112,fade=.05);hane_(s('i6')+1.2,e('i6'),.35,.2);coco(s('i6')+2.2,.14);shut('i7');cut_('i8');[(tap(s('i8')+q,.8,1300,.05),coco(s('i8')+q-.1,.06)) for q in(.66,1.55,2.65)];[tap(s('i8')+2.75+j*.09,.45,1500+j*120,.04) for j in range(8)];boom(s('i8')+3.5,1.);cut_('i9');boom(v('i9')-.03,.5);cut_('i10')
cut_('i11');slide(s('i11')+.05,3.4,1500,220,.14);kaze(s('i11'),s('i11')+3.7,.25);cut_('i11');whoosh(s('i11')+3.8,.4,.4);thud(s('i11')+4.12,.5);boom(s('i11')+4.32,1.);nz_=s('i11')+4.32;whoosh(nz_,.5,.4);hane_(s('i11')+4.8,s('i11')+6.0,.24,.16);thud(s('i11')+6.0,.35);coco(s('i11')+6.2,.14);thud(s('i11')+5.8,.9);sparkle(s('i11')+6.3,8,.04)
# 9 いす
cut_('j0');M_(tu.omoi,s('j0')+.1,1.15,v('j2')-.1,3,76,fade=.2);creak(s('j0')+1.6,1.4,.06);cut_('j1');cut_('j2');off('j2',e('j2')+.1);cut_('j3');pop(v('j3')-.05,520,.12)
cut_('j4');slide(s('j4')+.1,.7,1200,500,.05);kan(s('j4')+1.5,.5);slide(s('j4')+1.5,1.1,500,800,.06);kan(s('j4')+2.7,.5);[kan(s('j4')+2.7+q,.3*w) for q,w in((.39,.7),(.78,.4))];rat(s('j4')+2.7,1.1,.12);aruku(s('j4')+4.0,s('j4')+5.8,.39,.10);cut_('j5');cut_('j6');creak(s('j6')+.2,1.0,.03);boom(v('j6')-.03,.4);cut_('j7');cut_('j8');thud(v('j8')-.03,.5)
cut_('k0');M_(tu.ie,s('k0')+.05,1.0,v('k1')-.05,3,132,fade=.05);creak(s('k0')+.4,2.1,.10);aruku(s('k0')+.4,s('k0')+2.6,.39,.10);thud(s('k0')+2.65,.4);thud(s('k0')+3.4,.35);kan(s('k0')+4.2,.35);shut('k1')
cut_('k2');M_(tu.sinob,s('k2')+.05,1.0,s('k2')+1.3,1,100,fade=.03);creak(s('k2')+.2,1.1,.12);pop(s('k2')+1.3,420,.3);slide(s('k2')+1.35,.8,500,200,.06);jara(s('k2')+1.4,s('k2')+2.0,.05);cut_('k3');cut_('k4');off('k4',e('k4')+.1);thud(v('k4')+.05,.35);cut_('k5');cut_('k6');off('k6',e('k6')+.36,.3);cues['stampT']=e('k6')+.4;boom(e('k6')+.4,.9);thud(e('k6')+.4,.9)
# おまけ
cut_('m0');M_(tu.yuu,s('m0')+.1,1.0,v('m2')-.1,3,84,fade=.4);[slide(s('m0')+.55*j,.3,700+(j%2)*200,900,.025) for j in range(8)];cut_('m1');cut_('m2');cut_('m3');slide(s('m3')+.05,.4,300,900,.09);thud(s('m3')+.45,.5);cut_('m4');M_(tu.yuu,s('m4')+.05,1.1,v('m5')-.1,3,84,fade=.3);[crunch(s('m4')+.9+j*1.4,2,.13,.22) for j in range(4)];coco(s('m4')+2,.12);cut_('m5')
cut_('m6');[tap(s('m6')+q,.8,1300,.05) for q in(.72,1.42)];tuma_(s('m6')+1.7);hane_(s('m6')+2.2,e('m6'),.4,.2);M_(tu.tobu,s('m6')+2.1,1.0,s('fin')+.1,2,104,fade=.6)
cut_('fin');M_(tu.owari,s('fin')+.2,1.3,T,6,60,fade=1.8);crickets(s('fin')+.3,T-2,.010);[creak(s('fin')+.6+j*3.45,1.,.02) for j in range(6)]
eyecatch(6,lambda k:tu.hold(b+f'h{k}x',k))
