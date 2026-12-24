import sys;sys.path.insert(0,R+'/src/L24');sys.modules.pop('tunes',None);import tunes as tu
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
# 先出し
MS(tu.noba,'o0',.8,s('o0')+5.0,4,132,fade=.1);step(s('o0')+.1,s('o0')+1.5,.70,.7);[slide(s('o0')+2+j*.29,.16,700,900,.035) for j in range(10)];shut('o1');cut_('o2');boom(v('o2')-.03,.4)
cut_('ttl');bgm(s('ttl')+.05,music.sting(b+'st'),.9,cut=s('a0')-.02,fade=.3);step(s('ttl')+.3,s('ttl')+3.4,.81,.3)
# 1 えらぶ
cut_('a0');MS(tu.pet,'a0',1.0,v('a1')-.1,6,146,fade=.2);aruku(s('a0')+.5,s('a0')+3,.13,.06);coco(s('a0')+5);awai=[pop(s('a0')+1+j*.7,480+j*40,.05) for j in range(8)];cut_('a1');cut_('a2');off('a2',v('a3')-.1);shut('a3');cut_('a4');off('a4',e('a4')+.1);[pop(v('a4')+.2+j*.2,460+j*70,.14) for j in range(4)];thud(v('a4')+1.02,.4)
cut_('a5');MS(tu.zukan,'a5',1.0,v('a6')-.05,7,158,fade=.05);[pop(s('a5')+q,520+j*60,.16) for j,q in enumerate((.4,1.7,3.2))];sparkle(s('a5')+5.0,8,.05);slide(s('a5')+5.0,.7,400,1000,.05);shut('a6');cut_('a7');boom(v('a7')-.03,.4)
cut_('a7a');off('a7a',e('a7a')+.1);thud(v('a7a')+.32,.4);step(v('a7a')+.9,v('a7a')+2.8,.5,.18);cut_('a7b');shut('a8');cut_('a9');tap(v('a9')-.06,.35,700,.05);cut_('a10')
cut_('a11');MS(tu.tama,'a11',1.1,v('a12')-.1,3,104,fade=.3);slide(s('a11')+.2,.7,900,300,.05);thud(s('a11')+.9,.7);thud(s('a11')+1.4,.4);sparkle(s('a11')+1.5,8,.05);cut_('a12');off('a12',e('a12')+.1);thud(v('a12')+1.02,.45);cut_('a13');pop(v('a13')+.35,700,.14);jyu(v('a13')+.5,.9,.06);cut_('a14')
# 2 うまれる
cut_('b0');MS(tu.tama,'b0',1.1,v('b1')-.1,4,96,fade=.3);aruku(s('b0')+2.6,s('b0')+3.4,.25,.09);aruku(s('b0')+3.6,s('b0')+4.7,.12,.05);coco(s('b0')+3.6,.12);pyon(s('b0')+4.75,.16);coco(s('b0')+5.8,.12);cut_('b1');cut_('b2');tap(v('b2')-.06,.35,700,.05);cut_('b3')
cut_('b4');MS(tu.umar,'b4',1.1,s('b4')+3.85,3,140,fade=.04);[creak(s('b4')+q,.5,.12) for q in(.6,1.8,3.0)];[tap(s('b4')+q,.6,1700,.04) for q in(.9,2.1,3.3)];crunch(s('b4')+3.9,2,.1,.4);pop(s('b4')+3.95,500,.35);thud(s('b4')+5.0,.3);piyo(s('b4')+4.7,.14,4);sparkle(s('b4')+4.1,10,.05)
shut('b5');cut_('b6');off('b6',e('b6')+.1);piyo(v('b6')+.1,.07,2);thud(v('b6')+1.22,.45);cut_('b7');piyo(v('b7')+.8,.08,2);cut_('b8');off('b8',e('b8')+.1);cut_('b9');ding(v('b9')+.5,1568,.07);shut('b10')
cut_('b11');MS(tu.aka,'b11',1.05,s('b11')+1.95,3,140,fade=.03);aruku(s('b11')+.2,s('b11')+1.8,.13,.06);gabu(s('b11')+2.0,.9);[creak(s('b11')+2.2+j*.28,.2,.09) for j in range(4)];pop(s('b11')+3.4,420,.25);cut_('b12');cut_('b13')
cut_('b13a');MS(tu.nemu,'b13a',1.15,e('b13b')+.4,4,74,fade=.6);crickets(s('b13a'),e('b13b')+.4,.008);aruku(s('b13a')+.4,s('b13a')+1.8,.14,.04);pop(s('b13a')+2.0,360,.12);cut_('b14');cut_('b15');off('b15',e('b15')+.1);[pop(v('b15')+.2+j*.35,460-j*110,.18) for j in range(3)];thud(v('b15')+1.42,.55);cut_('b16')
cut_('b17');off('b17',e('b17')+.1);[tap(v('b17')+.7+j*.19,.14,1500+j*70,.03) for j in range(9)];ding(v('b17')+1.6,1318,.05);cut_('b18');cut_('b19');tap(s('b19')+1.5,1.,420,.09);boom(s('b19')+1.5,.4);slide(s('b19')+1.6,2.6,300,1700,.08);[tap(s('b19')+1.6+j*.13,.16,1900,.03) for j in range(20)]
# 3 こども
cut_('c0');MS(tu.kodo,'c0',1.0,v('c1')-.05,5,144,fade=.1);step(s('c0')+.4,s('c0')+2.6,.55,.28);piyo(s('c0')+3.2,.08,3);shut('c1');cut_('c2');MS(tu.kodo,'c2',.9,s('c2')+1.55,2,150,fade=.04);whoosh(s('c2')+1.55,.35,.3);gabu(s('c2')+2.05,1.);[crunch(s('c2')+2.9+j*.28,1,.1,.2) for j in range(3)];cut_('c3')
cut_('c4');off('c4',e('c4')+.1);whoosh(v('c4')+.8,.9,.25);gabu(v('c4')+1.8,.5);slide(v('c4')+1.9,1.1,420,160,.08);cut_('c5');tap(s('c5')+1.5,.5,1900,.04);slide(s('c5')+1.5,.5,1300,500,.05);tap(s('c5')+2.07,.7,1500,.05);tap(s('c5')+2.45,.4,1500,.05);sparkle(s('c5')+2.5,8,.05);shut('c6');cut_('c7');off('c7',e('c7')+.1);pop(v('c7')+.5,460,.2);slide(v('c7')+1.1,.7,300,900,.06);ding(v('c7')+1.8,1568,.05);cut_('c8')
cut_('c9');MS(tu.san,'c9',1.1,v('c10')-.1,5,118,fade=.2);aruku(s('c9'),e('c9'),.40,.08);step(s('c9')+.1,e('c9'),.806,.26);slide(s('c9')+.7,.4,600,1300,.05);tori(s('c9'),e('c9'),.012);cut_('c10');cut_('c11');off('c11',e('c11')+.1);[thud(v('c11')+q,.4) for q in(.92,1.32)];shut('c12')
cut_('c13');MS(tu.san,'c13',.9,s('c13')+.5,1,118,fade=.1);creak(s('c13')+.7,1.,.08);dosun(s('c13')+2.25,.9);M_(tu.une,s('c13')+2.8,1.05,v('c14')-.05,1,84,fade=.2);cut_('c14');cut_('c15');off('c15',e('c15')+.1);thud(v('c15')+1.32,.45);cut_('c16');cut_('c17');MS(tu.san,'c17',.95,e('c17')-.05,3,132,fade=.1);[creak(s('c17')+.7+j*.4,.2,.05) for j in range(6)]
# あそぶ
cut_('p0');MS(tu.nage,'p0',1.0,s('p0')+2.05,3,170,fade=.03);whoosh(s('p0')+1.1,.9,.3);gabu(s('p0')+2.1,1.);slide(s('p0')+2.12,.8,900,160,.12);thud(s('p0')+2.9,.3);piyo(s('p0')+3.8,.07,3);cut_('p1');cut_('p2');off('p2',e('p2')+.1);gabu(v('p2')+.6,.6);thud(v('p2')+1.62,.55);shut('p3')
cut_('p4');MS(tu.kaku,'p4',1.15,e('p5')+.5,4,92,fade=.1);step(s('p4')+.6,s('p4')+2.4,.63,.32);step(s('p4')+3.0,s('p4')+4.2,.6,.32);cut_('p5');cut_('p6');boom(v('p6')-.03,.5);cut_('p7');off('p7',e('p7')+.1);[pop(v('p7')+q,620+j*120,.16) for j,q in enumerate((.1,.7))];cut_('p8')
# 4 大きくなる
cut_('d0');MS(tu.sema,'d0',1.05,v('d1')-.05,5,116,fade=.1);slide(s('d0')+.8,1.0,240,90,.14);dosun(s('d0')+1.8,.8);[tap(s('d0')+2+j*.13,.2,1200,.03) for j in range(9)];[creak(s('d0')+3.2+j*1.1,.6,.09) for j in range(3)];cut_('d1')
cut_('d2');step(s('d2')+.3,s('d2')+1.3,.45,.5);dosun(s('d2')+1.3,1.1);[tap(s('d2')+1.4+j*.09,.35,700+j*60,.05) for j in range(13)];cut_('d3');tap(v('d3')-.06,.35,700,.05);cut_('d4');MS(tu.kodo,'d4',.95,v('d5')-.05,3,140,fade=.1,ko=-12);tori(s('d4'),e('d4'),.015);shut('d5')
cut_('d6');hum(s('d6')+1.0,s('d6')+4.9,.34);[tap(s('d6')+1.3+j*.07,.10,2200,.02) for j in range(48)];cut_('d7');hum(s('d7'),v('d7')-.02,.2) if v('d7')-s('d7')>.8 else 0;cut_('d8');off('d8',e('d8')+.1);cut_('d9');cut_('d10');off('d10',e('d10')+.1);hum(v('d10')+.1,e('d10'),.07);cut_('d11');cut_('d12');hum(s('d12')+.1,s('d12')+2.1,.28);hum(s('d12')+2.2,s('d12')+4.2,.28,52);[slide(s('d12')+.2+j*2.1,1.7,260,250,.05) for j in range(2)]
cut_('d13');MS(tu.niku,'d13',1.0,v('d14')-.05,5,168,fade=.1);[creak(s('d13')+.2+j*.3,.2,.05) for j in range(5)];[gabu(s('d13')+2.3+j*.45,.5) for j in range(6)];cut_('d14');off('d14',e('d14')+.1);[pop(v('d14')+.05+j*.06,400+j*45,.09) for j in range(10)];thud(v('d14')+1.52,.5);cut_('d15');cut_('d16');off('d16',e('d16')+.1);[pop(v('d16')+.1+j*.055,500+j*20,.06) for j in range(20)];thud(v('d16')+1.02,.45)
cut_('d17');[tap(s('d17')+j*.14,.2,1100,.04) for j in range(9)];ding(s('d17')+1.84,2093,.10);ding(s('d17')+2.2,2093,.05);cut_('d18');cut_('d19');MS(tu.baito,'d19',1.05,e('d19')-.05,12,174,fade=.2);[slide(s('d19')+.3+j*.8,1.5,1000,360,.045) for j in range(4)];[pyon(s('d19')+1.9+j*.8,.12) for j in range(3)];cut=whoosh(s('d19')+4.15,.4,.3);[pop(s('d19')+4.7+j*.28,460+j*60,.14) for j in range(5)];whoosh(s('d19')+8.25,.4,.3);ame(s('d19')+8.3,e('d19'),.035);cut_('d20')
# 5 40年目
cut_('e0');step(s('e0')+.4,s('e0')+3.9,.645,.95);rumble(s('e0')+.3,s('e0')+4,.22);M_(tu.ooki,s('e0')+4.1,1.15,v('e1')-.05,3,92,fade=.1);shut('e1');cut_('e2');off('e2',e('e2')+.1);thud(v('e2')+.62,.45);thud(v('e2')+2.42,.7);shut('p9')
cut_('p10');MS(tu.hasi,'p10',1.0,v('p11')-.05,8,190,fade=.1);step(s('p10')+.05,e('p10'),.3226,.42);hashiri(s('p10'),e('p10'),.10,.03);aruku(s('p10')+3.6,s('p10')+6,.11,.06);cut_('p11');off('p11',e('p11')+.1);thud(v('p11')+.92,.45);cut_('p12')
shut('e2a');cut_('e2b');MS(tu.tanj,'e2b',1.05,s('e2b')+1.5,2,112,fade=.1);kaze(s('e2b')+1.5,s('e2b')+2.6,.10);kaze(s('e2b')+2.68,s('e2b')+4.0,.42);whoosh(s('e2b')+2.7,.9,.7);boom(s('e2b')+2.72,.6);cut_('e2c');cut_('e3');sparkle(v('e3'),6,.03);shut('e4')
cut_('e5');MS(tu.noba,'e5',1.0,s('e5')+3.7,4,140,fade=.05);[slide(s('e5')+.6+j*.262,.15,700,900,.035) for j in range(12)];slide(s('e5')+3.7,.4,500,120,.12);dosun(s('e5')+4.1,1.0);cut_('e6');off('e6',e('e6')+.1);thud(v('e6')+.72,.45);cut_('e7');cut_('e8')
cut_('e9');MS(tu.nobo,'e9',1.05,s('e9')+3.5,3,116,fade=.1);aruku(s('e9')+.5,s('e9')+3.4,.30,.12);kaze(s('e9')+3.4,e('e9'),.03);cut_('e10');cut_('e11');off('e11',e('e11')+.1);pop(v('e11')+.6,600,.18);cut_('e12');cut_('e13');boom(v('e13')-.03,.6);cut_('e14')
cut_('e14a');MS(tu.omoi,'e14a',1.25,e('e14a')+.3,4,76,fade=.7);[tap(s('e14a')+q,.25,900,.04) for q in(.1,1.9,3.7,5.5)]
cut_('e15');creak(s('e15')+1.0,1.2,.06);hum(s('e15')+3.2,s('e15')+5.2,.12,50);cut_('e16');off('e16',e('e16')+.1);thud(v('e16')+1.02,.4);cut_('e17')
cut_('e18');MS(tu.aku,'e18',1.15,v('e19')-.05,5,104,fade=.1);tap(s('e18')+1.7,.8,500,.06);sparkle(s('e18')+1.8,16,.05);kana2(s('e18')+1.75,.08);[tap(s('e18')+2.05+j*.349,.25,420,.04) for j in range(14)];shut('e19')
cut_('e20');MS(tu.sipo,'e20',1.0,v('e21')-.05,7,184,fade=.1);[whoosh(s('e20')+.9+j*.419,.36,.35) for j in range(14)];crunch(s('e20')+1.7,2,.1,.35);[slide(s('e20')+1.7+j*.12,.8,500,1300,.03) for j in range(4)];coco(s('e20')+2.8,.18);coco(s('e20')+3.3,.14);cut_('e21');off('e21',e('e21')+.1);thud(v('e21')+.82,.45)
# 6 おすわり
cut_('f0');MS(tu.sipo,'f0',.8,v('f1')-.05,3,150,fade=.1);step(s('f0')+.3,s('f0')+2.6,.6,.5);shut('f1');cut_('f2');M_(tu.suwa,s('f2')+.1,1.1,s('f2')+1.25,1,96,fade=.05);slide(s('f2')+1.3,.42,420,90,.16);dosun(s('f2')+1.75,1.2);crunch(s('f2')+1.78,3,.12,.5);[tap(s('f2')+2.3+j*.16,.3,600+j*90,.05) for j in range(9)];shut('f3');cut_('f4');cut_('f5');tori(s('f5')+.4,e('f5'),.012);aruku(s('f5')+.1,s('f5')+3.6,.5,.05);cut_('f6')
cut_('h7');off('h7',e('h7')+.36,.3);cues['stampT']=e('h7')+.4;boom(e('h7')+.4,.9);thud(e('h7')+.4,.9)
# おまけ
cut_('m0');MS(tu.yoru,'m0',1.05,v('m2')-.1,4,74,fade=.4);crickets(s('m0'),e('m1'),.010);cut_('m2');boom(v('m2')-.03,.35);cut_('m3');cut_('m4');MS(tu.niwa,'m4',1.05,v('m5')-.05,2,92,fade=.2);coco(s('m4')+.6,.14);sparkle(s('m4')+.2,8,.04);cut_('m5');off('m5',e('m5')+.1);[pop(v('m5')+q,460+j*160,.16) for j,q in enumerate((.1,.5))];slide(v('m5')+1.0,.7,500,1100,.04);thud(v('m5')+1.92,.45);cut_('m6');cut_('m7')
cut_('m8');MS(tu.niwa,'m8',1.15,e('m8')-.02,3,96,fade=.3);coco(s('m8')+.5,.13);sparkle(s('m8')+1.7,10,.05);[tap(s('m8')+1.8+j*.31,.18,420,.04) for j in range(5)]
cut_('fin');M_(tu.owari,s('fin')+.2,1.25,T,10,70,fade=1.8);crickets(s('fin')+.3,T-2,.010)
eyecatch(5,lambda k:tu.hold(b+f'h{k}x',k))
