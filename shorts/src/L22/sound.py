import sys;sys.path.insert(0,R+'/src/L22');sys.modules.pop('tunes',None);import tunes as tu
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
MS=lambda f,k,g=1.,z=None,n=2,bp=84,**o:M_(f,s(k)+.03,g,z,n,bp,**o)
# 先出し
crickets(s('o0'),s('o0')+3.0,.012);bun(s('o0')+.8,s('o0')+3.7,.075,470,1);tap(s('o0')+3.8,.5,900,.03);shut('o1');cut_('o2');boom(v('o2')-.03,.4);bun(s('o2')+.1,v('o2')-.05,.02)
cut_('ttl');bgm(s('ttl')+.05,music.sting(b+'st'),.9,cut=s('a0')-.02,fade=.3);thud(s('ttl')+.7,.9);bun(s('ttl')+1.4,e('ttl')-.15,.03)
# 1 ひるね
MS(tu.hiru,'a0',1.05,v('a1')-.05,5,104,ka=3);tori(s('a0')+.2,s('a0')+5,.012);bun(s('a0')+2.4,e('a0'),.05,470,1);cut_('a1')
cut_('a2');MS(tu.ou,'a2',1.05,s('a2')+4.2,4,200,fade=.05);[(pati(s('a2')+q,.55),whoosh(s('a2')+q-.2,.2,.16)) for q in(1.0,2.2,3.3)];bun(s('a2'),s('a2')+4.2,.035);bun(s('a2')+4.4,s('a2')+5.3,.05,470,1);tap(s('a2')+5.4,.5,900,.03);cut_('a3');cut_('a3a')
cut_('a3b');off('a3b',v('a4')-.1);[plop(v('a3b')+.35+j*.37,700,.12) for j in range(4)];slide(v('a3b')+1.4,1.0,300,520,.04);shut('a4');cut_('a5');off('a5',v('a6')-.1);pop(v('a5')+1.3,420,.2);shut('a6')
cut_('a7');MS(tu.kita,'a7',1.1,s('a7')+4.0,3,96,fade=.3);aruku(s('a7')+.2,s('a7')+2.6,.42,.08);bun(s('a7')+3.8,e('a8')+.1,.05);cut_('a8');cut_('a9');off('a9',v('a10')-.1);thud(v('a9')+.1,.4);[pop(v('a9')+1.5+j*.16,420+j*70,.16) for j in range(3)];shut('a10');cut_('a11');off('a11',e('a11')+.2);pop(v('a11')+.8,360,.2)
cut_('a12');MS(tu.samui,'a12',1.15,v('a12a')-.1,3,84,fade=.3);aruku(s('a12')+.1,s('a12')+2.1,.42,.07);furu(s('a12')+2.6,e('a12'),.035);cut_('a12a');furu(s('a12a'),e('a12a'),.02);cut_('a12b');off('a12b',v('a12d')-.2);kachi(s('a12b')+.2,e('a12b'),.23,.05);cut_('a12c');pop(v('a12c')+.2,420,.18);cut_('a12d');sparkle(v('a12d'),6,.04)
cut_('a13');furu(s('a13'),e('a13')+.3,.04);cut_('a14');shut('a15');cut_('a16');tap(v('a16')-.06,.35,700,.05)
# 2 あつめる
shut('b0');cut_('b1');MS(tu.atume,'b1',1.05,e('b1')-.05,8,190,fade=.2);mure_(s('b1'),e('b1')-.1,.055);whoosh(s('b1')+.1,1.6,.2);[plop(s('b1')+.6+j*.23,500+(j*131)%500,.05) for j in range(26)]
cut_('b2');off('b2',v('b3')-.1);[pop(v('b2')+.4+j*.06,380+j*30,.09) for j in range(15)];thud(v('b2')+1.65,.4);shut('b3');cut_('b4');off('b4',e('b4')+.1);pop(v('b4')+1.2,300,.2);cut_('b5');cut_('b6');off('b6',e('b6')+.1);bun(s('b6'),e('b6'),.014);cut_('b7');shut('b7a');cut_('b7b');off('b7b',e('b7b')+.1);slide(v('b7b')+2.2,1.4,600,200,.05);cut_('b7c')
cut_('b8');off('b8',e('b8')+.1);creak(v('b8')+.3,.4,.12);mure_(s('b8'),e('b8'),.018)
cut_('b9');MS(tu.sizuka,'b9',1.1,e('b9')-.1,3,88,fade=.6);tori(s('b9')+.2,e('b9'),.014);[creak(s('b9')+1+j*2.8,.5,.045) for j in range(2)]
cut_('b9b');MS(tu.natu,'b9b',1.05,v('b10')-.1,6,142,fade=.2);crickets(s('b9b'),e('b9b'),.010);[crunch(s('b9b')+.62+j*2.62,3,.18,.16) for j in range(3)];cut_('b10');sparkle(v('b10'),6,.03)
cut_('b11');cut_('b12');cut_('b13');M_(tu.inori,s('b13')+.05,1.1,e('b14')+.3,3,60,fade=.8);cut_('b13a');[ding(s('b13a')+.6+j*.33,1200+(j*431)%900,.022) for j in range(11)];cut_('b14');shut('b15')
# 3 こまる ひと
cut_('c0');cut_('c1');tap(v('c1')-.06,.35,700,.05);cut_('c2');MS(tu.ike,'c2',1.1,v('c3')-.1,3,104,fade=.2);awa(s('c2')+.3,s('c2')+2.4,.02);cut_('c3');off('c3',e('c3')+.1);[plop(v('c3')+1.6+j*.35,420,.12) for j in range(5)];cut_('c4');awa(s('c4'),e('c4'),.012)
cut_('c4a');MS(tu.ike,'c4a',1.1,e('c4a')-.1,3,122);[(bunb(s('c4a')+q-.9,s('c4a')+q-.2,.03),basya(s('c4a')+q-.12,.28,.8),crunch(s('c4a')+q,1,.1,.18)) for q in(1.0,2.4,3.7)];cut_('c5');off('c5',e('c5')+.1);ding(v('c5')+1.7,1568,.08)
cut_('c5a');MS(tu.sora,'c5a',1.05,e('c5a')-.1,5,166);tori(s('c5a')+.2,s('c5a')+3,.022);whoosh(s('c5a')+1.0,1.0,.16);batabata=lambda a,z,g=.05,d=.09:[add(fx,a+j*d,nz(.06,300,2200)*np.exp(-tt(.06)*45),g) for j in range(int((z-a)/d))];batabata(s('c5a')+3.0,e('c5a')-.2,.03,.045);cut_('c6');off('c6',e('c6')+.1);ding(v('c6')+1.5,1568,.08);shut('c7');cut_('c7a');cut_('c7b');off('c7b',e('c7b')+.1);pop(v('c7b')+.9,420,.18);pop(v('c7b')+1.3,300,.18)
cut_('c8');mure_(s('c8'),e('c8')+.2,.04);cut_('c9');MS(tu.niger,'c9',1.05,s('c9')+2.3,5,214,fade=.05);hasya(s('c9')+.1,s('c9')+2.3);mure_(s('c9'),s('c9')+2.6,.055);thud(s('c9')+2.7,.5);whoosh(s('c9')+2.4,.7,.25);whoosh(s('c9')+3.15,.5,.2);M_(tu.tabe,s('c9')+3.6,1.1,v('c10')-.1,2,92,fade=.1);M_(tu.tabe,s('c10')+.05,.5,v('c11')-.1,2,92,fade=.1);crunch(s('c9')+3.7,7,.42,.12);cut_('c10');crunch(s('c10')+.1,5,.42,.08);cut_('c11')
cut_('c11a');MS(tu.hana,'c11a',1.15,v('c13')-.1,3,80,fade=.2);aruku(s('c11a')+.2,s('c11a')+2.2,.42,.07);slide(s('c11a')+1.7,1.7,420,210,.05);cut_('c12');cut_('c13');cut_('c14');off('c14',e('c14')+.1);bun(s('c14'),e('c14'),.014);cut_('c15');cut_('c16');boom(v('c16')-.03,.35)
cut_('c17');MS(tu.mai,'c17',1.1,v('c18')-.06,6,180,fade=.05);[pop(s('c17')+.8+j*1.2,520+j*120,.2) for j in range(3)];[tap(s('c17')+j*.785,.3,240,.08) for j in range(7)];shut('c18');cut_('c19');cut_('c19a');off('c19a',e('c19a')+.1);cut_('c19b')
# 4 まだ かゆい
cut_('d0');MS(tu.fuon,'d0',1.1,s('d0')+4.2,2,92,fade=.1);bunb(s('d0')+1.9,s('d0')+4.1,.055,230,1);tap(s('d0')+4.25,.5,700,.04);cut_('d1');cut_('d2');cut_('d3');off('d3',e('d3')+.1);thud(v('d3')+.8,.35);cut_('d3a');off('d3a',e('d3a')+.1);[crunch(v('d3a')+.12+j*.698,1,.1,.14) for j in range(4)];shut('d3b')
cut_('d4');bunb(s('d4')+.1,s('d4')+1.7,.07,170,1);tap(s('d4')+1.85,.6,600,.04);cut_('d5');off('d5',e('d5')+.1);thud(v('d5')+.8,.26);cut_('d6');bun(s('d6')+.1,s('d6')+1.7,.05,820,1);tap(s('d6')+1.85,.5,1300,.03);cut_('d7');off('d7',e('d7')+.1);thud(v('d7')+.8,.35);cut_('d8');cut_('d9');off('d9',e('d9')+.1);thud(v('d9')+.3,.4);shut('d10')
cut_('d11');off('d11',e('d11')+.1);[pop(v('d11')+q,p,.2) for q,p in((.2,340),(.7,420),(1.2,520))];thud(v('d11')+1.95,.45);cut_('d12');boom(v('d12')+.2,.5);shut('d13')
cut_('d14');MS(tu.atume2,'d14',1.1,s('d14')+7.6,9,206,fade=.12);mure_(s('d14')+.1,e('d14')-.3,.075);whoosh(s('d14')+.1,1.2,.3);don_(s('d14')+1.3,.5);[plop(s('d14')+1.6+j*.16,300+(j*131)%500,.05) for j in range(36)];creak(s('d14')+7.5,.3,.2);thud(s('d14')+7.7,.6)
cut_('d15');cut_('d16')
# 5 おやつ
cut_('e0');MS(tu.otya,'e0',1.0,e('e1')+.2,3,118,fade=.3);thud(s('e0')+.45,.4);cut_('e1');cut_('e2');MS(tu.sorori,'e2',1.1,s('e2')+2.0,2,76,fade=.1);creak(s('e2')+.9,.9,.12);whoosh(s('e2')+1.3,.6,.12);shut('e3');thud(v('e3')-.04,.6)
cut_('e4');off('e4',e('e4')+.1);bun(v('e4')+1.2,v('e4')+2.5,.02,820);shut('e5');cut_('e6');off('e6',e('e6')+.1);bun(v('e6')+.2,v('e6')+1.3,.02,820);[thud(v('e6')+1.6+j*.35,.2) for j in range(6)];cut_('e6a');cut_('e6b');off('e6b',e('e6b')+.1);bunb(s('e6b'),e('e6b'),.02,230);ding(v('e6b')+1.2,1568,.08);cut_('e6c');cut_('e7');boom(v('e7')-.03,.35)
cut_('e8');MS(tu.mai,'e8',1.05,s('e8')+2.0,2,176,fade=.05);[tap(s('e8')+j*.785,.3,240,.08) for j in range(3)];[(thud(s('e8')+2.24+j*.898,.55),squeak(s('e8')+2.26+j*.898,.12,700,.06)) for j in range(4)];cut_('e9');shut('e10')
cut_('e11');MS(tu.kusa,'e11',1.1,e('e12')+.1,4,112,fade=.2);tori(s('e11')+.2,s('e11')+1.4,.014);cut_('e12');cut_('e13');off('e13',e('e13')+.1);bunb(s('e13'),e('e13'),.018);[plop(v('e13')+1.6+j*.17,300+(j*97)%200,.08) for j in range(12)];cut_('e14');sparkle(v('e14'),6,.03);cut_('e15');off('e15',e('e15')+.1);[crunch(v('e15')+.6+j*.3,1,.1,.08) for j in range(5)];cut_('e15a');cut_('e16')
MS(tu.yama,'e16',1.1,e('e16')-.05,3,104,fade=.05);[jyu(s('e16')+.3+j*.4,.5,.035) for j in range(10)];[(plop(s('e16')+.9+j*.8,130,.5),thud(s('e16')+.92+j*.8,.4)) for j in range(3)];cut_('e16a');off('e16a',e('e16a')+.1);cut_('e16b');shut('e17');cut_('e18')
# 6 えらぶ
cut_('f0');cut_('f1');off('f1',e('f1')+.1);cut_('f2');off('f2',e('f2')+.1);pop(v('f2')+1.5,520,.2);thud(v('f2')+1.75,.4);shut('f3');cut_('f3a');cut_('f3b');MS(tu.eran,'f3b',1.1,e('f3b')-.1,6,174);[(whoosh(s('f3b')+j*.62,.3,.10),pop(s('f3b')+j*.62+.55,(300 if j%5==3 else 480),.16)) for j in range(10)]
cut_('f4');tap(v('f4')-.06,.35,700,.05);cut_('f5');off('f5',e('f5a')+.1);tap(v('f5')+.95,.4,320,.06);pop(v('f5')+2.0,480,.18);cut_('f5a');pop(v('f5a')+1.0,420,.2);cut_('f6');off('f6',e('f6')+.1);slide(v('f6')+1.6,1.0,520,220,.05);thud(v('f6')+2.35,.4);cut_('f7');sparkle(v('f7'),6,.04)
cut_('f8');M_(tu.kaeru,s('f8')+.05,1.0,e('f9')-.1,14,138,fade=.6);pop(s('f8')+.2,260,.4);mure_(s('f8')+.2,e('f8')-.2,.06);whoosh(s('f8')+.3,1.6,.25);cut_('f9');[whoosh(s('f9')+q-.15,.35,.14) for q in(2.4,4.8,7.2)];bun(s('f9')+.1,s('f9')+2.2,.02);bunb(s('f9')+2.6,s('f9')+4.6,.02);slide(s('f9')+3.0,1.2,400,200,.04);pop(s('f9')+5.95,360,.25);[pop(s('f9')+7.45+j*.108,420+j*40,.12) for j in range(12)];cut_('f10');crunch(v('f10')+.2,3,.24,.12)
# 7 ねる
cut_('g0');MS(tu.hiru,'g0',1.05,e('g0')-.4,5,100,fade=.4);tori(s('g0')+.3,s('g0')+5,.012);bun(s('g0')+5.6,e('g1')+.2,.055,470,0);cut_('g1');cut_('g2');bun(s('g2'),v('g2')-.05,.02);cut_('g3');[bun(s('g3')+j*.33,e('g3'),.018,430+j*23) for j in range(8)];cut_('g4');off('g4',e('g4')+.1);thud(v('g4')+.2,.4);shut('g5')
cut_('h7');off('h7',e('h7')+.36,.3);cues['stampT']=e('h7')+.4;boom(e('h7')+.4,.9);thud(e('h7')+.4,.9)
# おまけ
cut_('m0');MS(tu.yoru,'m0',1.05,v('ma')-.1,3,90,fade=.2);bun(s('m0')+.3,e('m0'),.04);cut_('ma');tap(v('ma')+.35,.5,900,.03);sen_(v('ma')+.4,e('ma')+.1,.05);cut_('mb');sen_(s('mb'),e('mb')+.3,.05);sparkle(v('mb'),6,.03);cut_('mc');off('mc',e('mc')+.1);pop(v('mc')+2.2,560,.2);cut_('mca');sen_(s('mca'),e('mca')+.4,.06)
cut_('md');MS(tu.huwari,'md',1.1,v('me')-.06,4,128,fade=.05);sen_(s('md'),e('md'),.045);[(bun(s('md')+j*2.2+.05,s('md')+j*2.2+1.2,.04),slide(s('md')+j*2.2+1.2,.7,900,350,.05),whoosh(s('md')+j*2.2+1.2,.5,.14)) for j in range(2)];slide(s('md')+4.5,1.3,1100,250,.05);shut('me')
cut_('me2');MS(tu.yoru,'me2',1.05,e('mf')+.3,3,84,fade=.6);slide(s('me2')+.5,1.9,700,300,.03);crickets(s('me2')+.3,e('mf'),.008);sen_(s('me2'),e('mf'),.02);cut_('mf')
cut_('mg');M_(tu.owari,s('mg')+.2,1.0,v('mh')-.1,4,76,fade=.8);crickets(s('mg'),e('mg'),.010);sen_(s('mg'),e('mi')+.3,.018);bun(s('mg')+2,s('mg')+7,.010);cut_('mh');cut_('mi')
cut_('fin');M_(tu.owari,s('fin')+.2,1.25,T,10,76,fade=1.8);crickets(s('fin')+.3,T-2,.010);sen_(s('fin'),T-1.5,.014);bun(s('fin')+1,s('fin')+10.4,.010)
eyecatch(6,lambda k:tu.hold(b+f'h{k}x',k))
