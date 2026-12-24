import sys;sys.path.insert(0,R+'/src/L23');sys.modules.pop('tunes',None);import tunes as tu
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
def guru(a,z,g=.06,f=22):   # 足が 見えない 速さ
    if z-a<.2:return
    d=z-a;q=tt(d);x=nz(d,90,1300)*(.55+.45*np.sin(2*np.pi*f*q));add(fx,a,x*np.minimum(1,np.minimum(q/.12,(d-q)/.15)),g)
def zuba(at,g=.5):q=tt(.35);add(fx,at,nz(.35,700,9000)*np.exp(-q*14),g);whoosh(at-.06,.3,g*.5)   # しずかに 通りすぎる
def kaze(a,z,g=.10):
    if z-a<.4:return
    d=z-a;q=tt(d);add(fx,a,nz(d,250,2600)*(.7+.3*np.sin(q*9+np.sin(q*4)))*np.minimum(1,np.minimum(q/.2,(d-q)/.2)),g)
def dooon(at,g=1.):boom(at,g);boom(at+.10,g*.8);rumble(at+.05,at+1.5,g*.35)
def garu(a,z,g=.10):rumble(a,z,g)
def kane2(at,g=.09):[ding(at+j*.12,q,g) for j,q in enumerate((1568,1976,2349))]
def hata_(a,z,g=.03):[tap(a+j*.21,g*2,900+(j*71)%300,.03) for j in range(int((z-a)/.21))]
def awai(a,z,n=12,g=.05):[pop(a+(z-a)*(j*.618%1),420+(j*97)%500,g) for j in range(n)]   # にぎわい
def pyon(at,g=.14):slide(at,.28,320,760,g*.4);tap(at+.3,g,260,.06)
# 先出し
tori(s('o0')+.1,s('o0')+3.4,.02);zuba(s('o0')+1.9,.30);dooon(s('o0')+3.6,1.0);[pyon(s('o0')+3.65+j*.07,.18) for j in range(4)];shut('o1');cut_('o2');boom(v('o2')-.03,.4)
cut_('ttl');bgm(s('ttl')+.05,music.sting(b+'st'),.9,cut=s('a0')-.02,fade=.3);guru(s('ttl')+1.1,s('ttl')+2.6,.08);whoosh(s('ttl')+1.5,.7,.3)
# 1 かけっこ
cut_('a0');MS(tu.undo,'a0',.95,s('a0')+2.55,2,132,fade=.05);awai(s('a0')+.1,s('a0')+2.4,8);pop(s('a0')+.72,420,.16);boom(s('a0')+2.65,.8);tap(s('a0')+2.65,1.,900,.06);pyon(s('a0')+2.7,.3);aruku(s('a0')+2.9,s('a0')+4.2,.10,.06);M_(tu.undo,s('a0')+4.5,1.0,v('a1')-.1,4,150,fade=.1);aruku(s('a0')+4.5,s('a0')+9.8,.24,.07)
cut_('a1');cut_('a2');off('a2',v('a3')-.1);tap(v('a2')+.18,.6,900,.05);pyon(v('a2')+.35,.2);shut('a3');cut_('a4');off('a4',e('a4')+.1);slide(v('a4')+1.0,2.4,500,1500,.04);thud(v('a4')+2.25,.4);cut_('a5');cut_('a6');off('a6',v('a7')-.1);thud(v('a6')+.42,.3);shut('a7');cut_('a8');tap(v('a8')-.06,.35,700,.05);cut_('a9');sparkle(v('a9'),6,.04)
cut_('a10');MS(tu.kutu,'a10',1.1,s('a10')+3.1,2,118,fade=.1);thud(s('a10')+.55,.4);sparkle(s('a10')+.7,8,.05);aruku(s('a10')+2.0,s('a10')+3.1,.22,.09);guru(s('a10')+3.2,e('a10'),.13);whoosh(s('a10')+4.2,.6,.4)
# 2 だんだん はやく
cut_('b0');MS(tu.hasi,'b0',1.0,v('b1')-.05,5,150,fade=.1);aruku(s('b0'),e('b0'),.17,.10);cut_('b1');off('b1',e('b1')+.1);thud(v('b1')+1.72,.4)
cut_('b2');MS(tu.hasi,'b2',1.0,v('b3')-.05,5,168,ko=2,fade=.1);aruku(s('b2'),e('b2'),.12,.10);hashiri(s('b2')+.4,s('b2')+4.2,.10,.05);whoosh(s('b2')+2.9,1.,.2);cut_('b3');off('b3',e('b3')+.1);thud(v('b3')+1.22,.4);cut_('b4');pop(v('b4')+.2,520,.2)
cut_('b5');MS(tu.hasi,'b5',1.0,v('b6')-.05,5,186,ko=4,h=1,fade=.1);garu(s('b5')+.3,s('b5')+4.8,.16);whoosh(s('b5')+.5,1.6,.3);guru(s('b5')+3.4,e('b5'),.09);cut_('b6');off('b6',e('b6')+.1);thud(v('b6')+1.22,.4);shut('b7')
cut_('b8');off('b8',e('b8')+.1);[slide(v('b8')+j*.12,.35,300,420+j*60,.03) for j in range(3)];slide(v('b8')+1.0,1.0,300,1300,.05);thud(v('b8')+1.62,.5);cut_('b9')
cut_('b10');MS(tu.hoppe,'b10',1.05,e('b11')+.2,4,122,fade=.2);kaze(s('b10'),e('b11')+.3,.10);[crunch(s('b10')+.5+j*.18,1,.1,.05) for j in range(24)];cut_('b11');cut_('b12');off('b12',e('b12')+.1);kaze(s('b12'),e('b12'),.05);cut_('b13');cut_('b14');off('b14',e('b14')+.1);kaze(s('b14'),v('b14')+1.7,.04);boom(v('b14')+1.95,.4)
cut_('b15');kaze(s('b15'),s('b15')+1.4,.10);MS(tu.zouz,'b15',1.15,e('b15')-.1,3,104,fade=.1);[boom(s('b15')+1.45+j*.58,.45) for j in range(8)];thud(s('b15')+2.0,.7);cut_('b16');shut('b17')
cut_('b18');off('b18',e('b18')+.1);[pop(v('b18')+2.12+j*.15,480+j*90,.2) for j in range(2)];thud(v('b18')+2.42,.4);cut_('b19');cut_('b20');off('b20',e('b20')+.1);thud(v('b20')+.62,.3);cut_('b21');off('b21',e('b21')+.1);[pop(v('b21')+1.2+j*.04,400+j*18,.07) for j in range(40)];thud(v('b21')+2.52,.5)
cut_('b22');MS(tu.tabe,'b22',1.05,v('b23')-.1,6,184,fade=.1);aruku(s('b22'),e('b22'),.12,.07);[crunch(s('b22')+.3+j*.3,1,.12,.13) for j in range(22)];cut_('b23')
# 3 音の かべ
cut_('c0');MS(tu.umi,'c0',1.0,v('c1')-.05,5,184,fade=.1);guru(s('c0'),e('c0'),.09);cut_('c1');off('c1',e('c1')+.1);guru(s('c1'),e('c1'),.05);thud(v('c1')+1.32,.4);cut_('c2');off('c2',e('c2')+.1);q_=tt(1.1);add(fx,v('c2')+1.0,(np.sin(2*np.pi*349.2*q_)+.4*np.sin(2*np.pi*698.4*q_))*np.minimum(1,np.minimum(q_/.03,(1.1-q_)/.4)),.09);shut('c3')
cut_('c4');MS(tu.umi,'c4',.95,s('c4')+3.0,3,190,fade=.2);guru(s('c4'),e('c4'),.09,26);[pop(s('c4')+.3+j*.6,520+j*40,.16) for j in range(6)];garu(s('c4')+3,e('c4'),.12);cut_('c4a');[pop(v('c4a')+.6+j*.12,600+j*60,.08) for j in range(3)];cut_('c5');off('c5',e('c5')+.1);cut_('c6');cut_('c7');boom(v('c7')-.03,.4)
cut_('c8');MS(tu.kabe,'c8',1.15,s('c8')+4.4,3,164,fade=.04);guru(s('c8'),s('c8')+4.4,.12,28);garu(s('c8')+.4,s('c8')+4.4,.26);slide(s('c8')+1.2,3.1,300,1200,.05);boom(s('c8')+4.42,1.);kaze(s('c8')+4.4,s('c8')+5.6,.22);sparkle(s('c8')+4.6,8,.05);M_(tu.nuke,s('c8')+4.6,.9,s('c9')+.2,2,150,fade=.8)
cut_('c11');off('c11',e('c11')+.1);[tap(s('c11')+.2+j*.14,.10,240,.05) for j in range(18)];cut_('c11a');cut_('c11b');off('c11b',e('c11b')+.1);ding(v('c11b')+.1,1318,.06);cut_('c11c');off('c11c',e('c11c')+.1);[slide(v('c11c')+.1+j*.59,.25,900,2200,.025) for j in range(5)];thud(v('c11c')+1.42,.5);cut_('c11d')
cut_('c12');M_(tu.nami,s('c12')+.05,.9,s('c12')+2.05,2,84,fade=.05);nami(s('c12'),s('c12')+3.8,.02);zuba(s('c12')+2.1,.30);dooon(s('c12')+3.9,1.05);[pyon(s('c12')+3.95+j*.08,.2) for j in range(4)];creak(s('c12')+4.3,.8,.12)
cut_('c13');off('c13',e('c13')+.1);whoosh(v('c13')+.1,1.,.2);boom(v('c13')+1.5,.5);cut_('c14');cut_('c15');off('c15',e('c15')+.1);jet(v('c15')+.5,e('c15'),.05);cut_('c15a');jet(s('c15a'),e('c15a')+.1,.03);tap(v('c15a')+.1,.3,240,.08);cut_('c16')
cut_('c17');MS(tu.nuki,'c17',1.15,s('c17')+2.7,2,92,fade=.05);zuba(s('c17')+2.9,.25);dooon(s('c17')+3.9,1.05);slide(s('c17')+3.95,.9,500,1100,.08);cut_('c18');tap(v('c18')-.06,.35,700,.05)
# 4 2倍
shut('d0');cut_('d1');off('d1',e('d1')+.1);moeru(v('d1')+1.2,e('d1'),.06);thud(v('d1')+2.32,.5);cut_('d2');moeru(s('d2'),e('d2'),.03)
cut_('d3');MS(tu.yaki,'d3',1.1,v('d4')-.1,4,138,fade=.2);guru(s('d3'),e('d3'),.05);moeru(s('d3'),e('d3'),.03);jyu(s('d3')+1.8,3.6,.10);[tap(s('d3')+2+j*.23,.08,2600,.02) for j in range(14)];cut_('d4');sparkle(v('d4'),6,.03);shut('d5')
cut_('d5a');MS(tu.yaki,'d5a',1.0,v('d6')-.1,2,150,fade=.1);guru(s('d5a'),e('d5a'),.05);[crunch(s('d5a')+.9+j*.8,2,.16,.3) for j in range(3)];cut_('d6');guru(s('d6'),e('d6')+.4,.04);cut_('d7');cut_('d8');off('d8',e('d8')+.1);cut_('d9')
cut_('d10');MS(tu.tome,'d10',1.05,s('d10')+7.6,5,150,fade=.1);hibana(s('d10')+.3,s('d10')+6.8,.13);squeak(s('d10')+.4,.9,1500,.05);garu(s('d10')+.3,s('d10')+6.5,.14);tap(s('d10')+7.7,.5,240,.1);cut_('d11');off('d11',e('d11')+.1);thud(v('d11')+1.12,.45);cut_('d12')
cut_('d13');kaze(s('d13'),e('d14')+.3,.035);M_(tu.hara,s('d13')+.2,1.0,v('d14')-.2,2,72,fade=.3);cut_('d15');cut_('d16');boom(v('d16')-.03,.35);cut_('d17');off('d17',e('d17')+.1);[pop(v('d17')+q,480+j*70,.14) for j,q in enumerate((.25,.62,.95,1.35))];[ding(v('d17')+3.1+j*.41,1175+j*130,.05) for j in range(4)];cut_('d18')
cut_('d19');MS(tu.aru,'d19',1.1,v('d20')-.1,3,92,fade=.2);aruku(s('d19'),e('d19'),.63,.08);[tap(s('d19')+j*1.1+.05,.2,1300,.03) for j in range(7)];crickets(s('d19')+4,e('d19'),.010);cut_('d20');off('d20',e('d20')+.1);thud(v('d20')+.72,.35)
# 5 ほんばん
cut_('e0');MS(tu.undo,'e0',.95,v('e1')-.05,4,146,fade=.1);awai(s('e0'),e('e0'),14);pop(s('e0')+2.65,360,.25);cut_('e1');off('e1',e('e1')+.1);[pop(v('e1')+.1+j*.12,440+j*40,.12) for j in range(4)];cut_('e2');MS(tu.undo,'e2',.95,v('e3')-.05,3,146,fade=.1);aruku(s('e2')+.1,s('e2')+2.2,.35,.10);pop(s('e2')+2.4,560,.2);cut_('e3');cut_('e4')
cut_('e5');kaze(s('e5'),e('e6'),.03);aruku(s('e5')+.2,s('e5')+1.8,.4,.08);tori(s('e5')+2,e('e5'),.010);cut_('e6');cut_('e7');off('e7',e('e7')+.1);tap(s('e7')+.1,.4,900,.05);[pop(v('e7')+.4+j*.3,520,.05) for j in range(10)];thud(v('e7')+1.52,.45);cut_('e7a');cut_('e7b');off('e7b',e('e7b')+.1);hibana(v('e7b')+.3,v('e7b')+.6,.12);thud(v('e7b')+2.42,.45)
cut_('e7c');furu(s('e7c'),e('e7c'),.02);kaze(s('e7c'),e('e7c'),.02);hibana(s('e7c')+.7,s('e7c')+.95,.10);[tap(s('e7c')+.75+i,.4,900+i*120,.04) for i in(1,2,3)];rumble(s('e7c')+3.9,e('e7c')+.3,.55);cut_('e7d');cut_('e7e')
cut_('e8');MS(tu.matu,'e8',1.1,s('e8')+6.8,3,112,fade=.05);kaze(s('e8'),e('e8'),.02);[pop(s('e8')+4.9+j*.33,560+j*20,.06+j*.012) for j in range(6)];tap(s('e8')+6.9,1.,900,.06);boom(s('e8')+6.9,.6);shut('e9')
cut_('e10');MS(tu.hon,'e10',1.05,s('e11')-.02,5,184,fade=.03);aruku(s('e10'),s('e10')+1.6,.11,.12);guru(s('e10')+1.5,e('e10'),.12,27);garu(s('e10')+2,e('e10'),.14);boom(s('e10')+3.7,.6)
cut_('e11');tori(s('e11')+.2,s('e11')+4.0,.02);M_(tu.nami,s('e11')+.1,.8,s('e11')+4.35,3,96,fade=.05);zuba(s('e11')+4.4,.32);dooon(s('e12')+1.0,1.1);[pyon(s('e12')+1.05+j*.08,.2) for j in range(5)];hata_(s('e12')+1,s('e12')+2.6,.05);cut_('e13');hibana(s('e13'),s('e13')+2.4,.12);squeak(s('e13')+.2,.7,1500,.05);tap(s('e13')+2.6,.4,240,.1);shut('e14')
# 6 はんてい
cut_('f0');MS(tu.hyo,'f0',1.1,v('f1')-.1,3,96,fade=.4);aruku(s('f0')+1.4,s('f0')+4.8,.5,.09);cut_('f1');cut_('f2');off('f2',e('f2')+.1);kane2(v('f2')+1.0,.06);shut('f3');cut_('f4');off('f4',e('f4')+.1);thud(v('f4')+1.42,.5);cut_('f5');cut_('f6');off('f6',e('f6')+.1);[tap(s('f6')+j*1.3+.1,.2,1500,.02) for j in range(3)];cut_('f7')
cut_('f8');MS(tu.bide,'f8',1.0,s('f8')+2.7,3,132,fade=.05);kachi(s('f8'),e('f8'),.12,.03);zuba(s('f8')+2.8,.14);dooon(s('f8')+4.2,.5);cut_('f9');cut_('f10');boom(v('f10')-.03,.4);cut_('f11');cut_('f12');off('f12',e('f12')+.1);[pop(v('f12')+.1+j*.12,480+j*50,.10) for j in range(5)];cut_('f13');off('f13',e('f13')+.2)
cut_('f14');MS(tu.oen,'f14',1.2,v('f15')-.1,2,84,fade=.5);[pop(s('f14')+.5+j*.3,460+j*30,.10) for j in range(5)];cut_('f15')
# 7 もう1回
cut_('g0');M_(tu.uta,s('g0')+.05,.8,s('g0')+2.45,2,112,fade=.05);tap(s('g0')+2.5,1.,900,.06);boom(s('g0')+2.5,.6);pyon(s('g0')+2.6,.2);aruku(s('g0')+3.2,e('g0'),.42,.10)
MS(tu.uta,'g1',1.05,v('g2')-.1,7,116,fade=.4);[aruku(s('g1')+a,s('g1')+z,.42,.09) for a,z in((0,2.6),(4.6,7.2),(9.2,11.))];[[pop(s('g1')+a+i*.16,500+i*36,.12) for i in range(n)] for a,n in((2.4,5),(4.9,4),(7.2,6))];awai(s('g1'),e('g1'),34,.035);cut_('g2')
cut_('g3');MS(tu.goru,'g3',1.1,v('g4')-.05,3,142,fade=.1);aruku(s('g3'),s('g3')+3.2,.42,.09);whoosh(s('g3')+2.5,.6,.25);kane2(s('g3')+2.6,.07);awai(s('g3')+2.4,e('g3'),18,.08);cut_('g4');sparkle(v('g4'),6,.04);shut('g5')
cut_('h7');off('h7',e('h7')+.36,.3);cues['stampT']=e('h7')+.4;boom(e('h7')+.4,.9);thud(e('h7')+.4,.9)
# おまけ
cut_('m0');MS(tu.yoru,'m0',1.0,v('m2')-.1,4,80,fade=.3);crickets(s('m0'),e('m1'),.008);cut_('m2');off('m2',e('m2')+.1);thud(v('m2')+1.02,.35);cut_('m3');crickets(s('m3'),e('m4'),.008)
cut_('m5');M_(tu.yoru,s('m5')+.05,.85,s('m5')+3.6,2,72,fade=.5);crickets(s('m5'),e('m6'),.010);slide(s('m5')+4.6,2.4,240,330,.02);cut_('m7')
cut_('fin');M_(tu.owari,s('fin')+.2,1.25,T,8,72,fade=1.8);crickets(s('fin')+.3,T-2,.010)
eyecatch(5,lambda k:tu.hold(b+f'h{k}x',k))
