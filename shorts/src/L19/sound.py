import sys;sys.path.insert(0,R+'/src/L19');sys.modules.pop('tunes',None);import tunes as tu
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
def zaku(a,z,d=.84,g=.13):   # くま手で ざくっ
    for j in range(int((z-a)/d)):q=tt(.30);add(fx,a+j*d,nz(.30,700,5200)*np.exp(-q*9)*np.minimum(1,q*40),g*(1 if j%2 else .8))
def suna(a,z,d=.42,g=.055):[add(fx,a+j*d,nz(.16,500,3200)*np.exp(-tt(.16)*20),g*(1 if j%2 else .8)) for j in range(int((z-a)/d))]   # 砂の 足音
def kati(at,g=.12):ding(at,2349,g*.5);tap(at,g*3,1500,.02)   # 貝が かちん
def huku(a,z,g=.12):d=z-a;q=tt(d);add(fx,a,nz(d,700,8000)*np.minimum(1,np.minimum(q/.05,(d-q)/.3)),g)   # ゆげが ふき出す
def zuzu(at,d=.9,g=.09):q=tt(d);add(fx,at,nz(d,500,2600)*(.5+.5*np.sin(2*np.pi*17*q))*np.sin(np.pi*q/d),g)   # ずずっ

# 先出し
M_(tu.sanpo,s('o0')+.02,.75,v('o1')-.08,2,112,fade=.05);suna(s('o0')+.1,s('o0')+2.8);wind(s('o0'),e('o0'),.03);shut('o1');cut_('o2');boom(v('o2')+.12,.28);shut('o3');awa(s('o3'),e('o3'),.02)
cut_('ttl');bgm(s('ttl')+.05,music.sting(b+'st'),.9,cut=s('a0')-.02,fade=.3);thud(s('ttl')+1.0,.9)
# 1 しおひがり
M_(tu.hama,s('a0')+.05,1.0,v('a1')-.1,3,106);nami(s('a0'),s('a4'),.03);zaku(s('a0')+.2,s('a0')+3.4);kati(s('a0')+3.72);shut('a1');tori(s('a0')+.4,e('a0'),.012)
cut_('a2');M_(tu.hama,s('a2')+.02,.75,v('a3')-.1,1,92);[basya(s('a2')+q,g,1.0) for q,g in((.3,.12),(1.5,.16),(2.5,.22))];cut_('a3');cut_('a4');shut('a5');cut_('a5a');cut_('a5b');off('a5b',v('a7')-.1);slide(v('a5b')+.1,.9,300,520,.04);cut_('a6');[tap(v('a6')+j*.12,.3,1700,.02) for j in range(11)];shut('a7')
cut_('a8');boom(v('a8')+.05,.35);cut_('a9');boom(v('a9')-.05,.45);cut_('a10');cut_('a11');[tap(v('a11')-.06,.35,700,.05)]
cut_('a11a');M_(tu.hama,s('a11a')+.02,1.0,v('a11b')-.15,2,126);nami(s('a11a'),e('a11b'),.03);basya(s('a11a')+.45,.25);hashiri(s('a11a')+.95,s('a11a')+2.2,.21,.08);basya(s('a11a')+2.65,.35);slide(s('a11a')+3.3,1.3,500,260,.04);awa(s('a11a')+3.3,s('a11a')+4.6,.02);cut_('a11b');cut_('a12');off('a12',v('a13')-.1);[tyapu(v('a12')+.2+j*.3,.10) for j in range(8)];thud(v('a12')+1.9,.4);shut('a13');cut_('a14');boom(v('a14')-.05,.4)
cut_('a15');M_(tu.hiku,s('a15')+.3,1.05,s('a15')+3.66,2,110,fade=.05);jet(s('a15')+.5,s('a15')+3.4,.14);slide(s('a15')+.6,2.7,160,900,.07);awa(s('a15')+.5,s('a15')+3.3,.04);M_(tu.tama,s('a15')+3.72,.9,v('a16')-.1,1,88,fade=.1);sparkle(s('a15')+4.2,14,.03);jet(s('a15')+3.8,s('a15')+6.4,.05);thud(s('a15')+6.5,.6)
cut_('a16');sparkle(v('a16'),6,.05);shut('a17');cut_('a18');off('a18',v('a19')-.1);thud(v('a18'),.35);thud(v('a18')+1.65,.45);cut_('a19');cut_('a20');M_(tu.tama,s('a21')+.02,1.1,e('a21')+.05,2,96);awa(s('a20'),e('a21'),.03);[pop(s('a21')+q,500+j*90,.13) for j,q in enumerate((.95,1.0,1.1))]
# 2 あさい 海
cut_('b0');M_(tu.sanpo,s('b0')+.05,1.0,v('b1')-.1,3,118);suna(s('b0')+.1,e('b0')-.1);wind(s('b0'),e('b0'),.025);shut('b1');cut_('b2');zaku(s('b2')+.1,s('b2')+2.7);M_(tu.sanpo,s('b2')+.02,.8,s('b2')+2.75,1,118,fade=.04);pop(s('b2')+2.85,300,.22);cut_('b3');squeak(v('b3')-.5,.2,500,.05);cut_('b4')
cut_('b5');off('b5',v('b7')-.1);awa(v('b5'),v('b5')+1.2,.02);thud(v('b5')+2.45,.4);cut_('b6');suna(v('b6')+1.0,v('b6')+3.5,.30,.05);cut_('b6a');M_(tu.sanpo,s('b6a')+.02,1.0,v('b7')-.1,2,124,2);suna(s('b6a')+.1,e('b6a'));cut_('b7');pop(v('b7')+.1,520,.12)
cut_('b7a');M_(tu.sanpo,s('b7a')+.02,.9,s('b7a')+2.6,2,116,fade=.05);suna(s('b7a')+.1,s('b7a')+2.6);creak(s('b7a')+2.6,.6,.08) if 'creak' in globals() else squeak(s('b7a')+2.6,.6,240,.06);shut('b7b');cut_('b7c');cut_('b8');cut_('b9');boom(v('b9')-.03,.3);shut('b10')
cut_('b11');M_(tu.sanpo,s('b11')+.02,.95,s('b11')+2.75,2,120,fade=.05);suna(s('b11')+.1,s('b11')+2.7);wind(s('b11')+2.4,e('b11')+.2,.08);shut('b12');cut_('b13');off('b13',v('b14')-.1);thud(v('b13')+.6,.35);slide(v('b13')+2.4,.6,800,300,.05);cut_('b14');slide(s('b14')+.02,.45,300,800,.06)
cut_('b15');M_(tu.suberi,s('b15')+.02,1.0,v('b16')-.08,5,172);jet(s('b15')+.1,e('b15'),.06);goro(s('b15')+.1,e('b15'),.07);slide(s('b15')+.3,6.0,900,260,.04);shut('b16');cut_('b17');thud(v('b17')-.03,.6)
# 3 ふかい 底
cut_('c0');goro(s('c0'),s('c0')+2.4,.07);slide(s('c0'),2.4,400,180,.04);M_(tu.taira,s('c0')+2.5,1.1,v('c0a')-.2,1,72,fade=.4);suna(s('c0')+3.3,s('c0')+4.4,.42,.05);wind(s('c0')+1.5,e('c0a'),.03);cut_('c0b');jizz(v('c0b')+.7,1.0,.05);off('c0b',v('c1')-.15);cut_('c1');wind(s('c1'),e('c1')+.2,.05);cut_('c2');slide(v('c2')+.2,1.1,520,520,.035);off('c2',v('c4')-.2)
cut_('c3');[squeak(s('c3')+.3+j*.63,.2,300+j%2*60,.045) for j in range(4)];cut_('c4');cut_('c5');off('c5',v('c6')-.1);thud(v('c5')+2.1,.35);cut_('c6');cut_('c7');thud(v('c7')-.03,.4);cut_('c8');boom(v('c8')-.05,.45)
cut_('c9');M_(tu.sanpo,s('c9')+.02,.95,s('c9')+1.52,1,126,fade=.03);suna(s('c9')+.05,s('c9')+1.5,.38,.06);thud(s('c9')+2.0,1.0);squeak(s('c9')+1.55,.4,900,.08);cut_('c10');boom(v('c10')-.08,.45)
cut_('c11');cut_('c12');beep(s('c13')-.02,900,.07,.04);cut_('c13');off('c13',s('c14')-.02);slide(v('c13')+.5,.9,300,700,.04);thud(v('c13')+1.2,.35);cut_('c14');M_(tu.tama,s('c14')+.02,.8,v('c15')-.1,2,104);[beep(v('c14')+.1+j*.12,900+(j*317)%900,.05,.022) for j in range(20)];thud(v('c14')+.7,.35);thud(v('c14')+2.4,.35);cut_('c15');cut_('c16');cut_('c17');slide(s('c17')+.2,.5,300,600,.04);tap(s('c17')+.72,.5,260,.06);sparkle(s('c17')+.75,7,.06);ding(s('c17')+.75,1568,.10)
# 4 あつい
cut_('d0');M_(tu.atui,s('d0')+.05,1.05,v('d1')-.1,2,92);suna(s('d0')+.1,e('d0'),.7,.05);jizz(s('d0')+.2,1.5,.03);cut_('d1');boom(v('d1')-.05,.35);cut_('d2');off('d2',v('d3')-.1);slide(v('d2')-.1,.55,300,1000,.06);thud(v('d2')+.35,.4);shut('d3');cut_('d4');off('d4',v('d6')-.1);wind(v('d4')+.5,v('d4')+2.4,.10);cut_('d5');[tap(v('d5')+.7+j*.1,.3,300+j*30,.03) for j in range(12)];cut_('d6');pop(v('d6')+.3,520,.12)
cut_('d7');M_(tu.taira,s('d7')+.02,.8,s('d7')+2.4,1,84,fade=.1);haa(s('d7')+.2,e('d7'),.05,.9);[[beep(s('d7')+2.45+j*1.1+i*.07,1180 if i%2 else 1480,.06,.05) for i in range(8)] for j in range(2)];tap(s('d8')-.02,.4,1200,.03);cut_('d8');haa(e('d8')+.15,v('d9')-.05,.05,.42);cut_('d9');cut_('d10');off('d10',v('d11')-.1);slide(v('d10')+1.0,.6,300,900,.05);thud(v('d10')+1.6,.35);shut('d11')
cut_('d12');cut_('d13');slide(s('d13')+.1,.8,900,300,.06);cut_('d14');zuzu(s('d14')+.3,1.7,.10);awa(s('d14')+.4,s('d14')+2.1,.03);plop(s('d14')+2.2,240,.3);shut('d15');cut_('d16')
# 5 山
cut_('e0');M_(tu.yama,s('e0')+.05,1.0,v('e1')-.1,2,98);suna(s('e0')+.1,s('e0')+3.0);rumble(s('e0')+.3,s('e0')+3.3,.2);shut('e1');cut_('e2');M_(tu.yama,s('e2')+.02,.46,v('e4')-.1,4,98);slide(v('e2')+.4,2.0,300,700,.04);cut_('e3');thud(v('e3'),.35);slide(v('e3')+1.7,1.6,500,900,.04);shut('e4');cut_('e5')
cut_('e5a');M_(tu.kasan,s('e5a')+.02,1.0,v('e5b')-.1,2,122);suna(s('e5a')+.1,s('e5a')+2.6);deru(s('e5a')+.3,e('e5a')+.1,.06);shut('e5b');cut_('e5c');off('e5c',v('e5d')-.1);deru(s('e5c'),e('e5c'),.03);thud(v('e5c')+1.6,.45);cut_('e5d');cut_('e5e');off('e5e',v('e5f')-.1);boom(v('e5e')+.2,.25);cut_('e5f')
cut_('e5g');rumble(s('e5g')+.1,s('e5g')+1.0,.35);boom(s('e5g')+1.0,1.0);huku(s('e5g')+1.0,e('e5h')-.1,.13);shut('e5h')
cut_('e6');M_(tu.yama,s('e6')+.3,1.1,v('e7')-.1,2,100);slide(s('e6')+.5,4.4,220,900,.05);wind(s('e6')+2,e('e6'),.05);shut('e7');cut_('e8');shut('e9');cut_('e10');off('e10',v('e11')-.2);slide(v('e10')+.1,1.2,300,800,.04);slide(v('e10')+.6,1.2,300,950,.05);thud(v('e10')+1.75,.45);cut_('e11');cut_('e12');cut_('e13');cut_('e14');nami(s('e14'),e('e14'),.0) if 0 else tori(s('e14')+.1,e('e14'),.02);squeak(s('e14')+.6,.25,420,.06);squeak(s('e14')+1.5,.25,400,.06);cut_('e15')
# 5b しずかな 夜
cut_('n0');M_(tu.yoru,s('n0')+1.2,1.0,v('n1')-.3,1,62,fade=.6);cut_('n1');cut_('n2');cut_('n3');M_(tu.yoru,s('n3')+.05,1.25,v('n4')-.2,1,66,fade=.5);sparkle(s('n3')+.6,8,.03);cut_('n4');cut_('n5');[tap(v('n5')+.3+j*.09,.2,2400+j*120,.02) for j in range(10)];off('n5',v('n6')-.1,.28);cut_('n6');cut_('n7');awa(v('n7'),e('n7'),.03);cut_('n8');sparkle(e('n8')+.1,4,.03)
# 6 いちばん ふかい 所
cut_('f0');M_(tu.sanpo,s('f0')+.02,.9,s('f0')+2.65,2,112,-2,fade=.05);suna(s('f0')+.1,s('f0')+2.6);wind(s('f0')+2.4,e('f1')+.2,.08);cut_('f1');cut_('f2');boom(v('f2')+.05,.35);cut_('f3');off('f3',v('f4')-.1);thud(v('f3')+1.0,.4);[thud(v('f3')+2.6+j*.25,.3) for j in range(3)];thud(v('f3')+3.4,.35);shut('f4');shut('f5')
cut_('f6');M_(tu.oriru,s('f6')+.02,1.0,v('f7')-.15,4,132,fade=.1);jet(s('f6')+.1,e('f6'),.05);slide(s('f6')+.2,6.0,900,180,.05);wind(s('f6'),e('f6')+.1,.06);cut_('f7');tap(v('f7')-.2,.5,230,.08);cut_('f7a');wind(s('f7a'),e('f7a')+.3,.05)
cut_('f8');M_(tu.horu,s('f8')+.05,1.1,e('f8')-.5,2,96,fade=.3);zaku(s('f8')+.2,s('f8')+4.6,.84,.15);cut_('f9');cut_('f10');cut_('f11');off('f11',v('f11')+1.9,.3);thud(v('f11')+.9,.35);cut_('f12');cut_('f13');boom(v('f13')-.03,.5);cut_('f14');M_(tu.miti,s('f14')+.05,1.0,s('f14')+3.15,2,120,fade=.05);suna(s('f14')+.3,s('f14')+3.2,.16,.04);ding(s('f14')+3.25,1568,.12);thud(s('f14')+3.25,.5)
shut('f15');[boom(e('f15')+.18+j*.28,.35-j*.1) for j in range(2)]
# 7 かえして
cut_('g0');M_(tu.kaeri,s('g0')+.05,1.1,v('g1')-.1,2,78);aruku(s('g0')+.1,e('g0')-.1,.62,.07);wind(s('g0'),e('g1'),.04);cut_('g1');cut_('g2');off('g2',v('g2')+3.2,.3);slide(v('g2')+.2,.9,300,700,.03);awa(v('g2')+1.6,e('g2')+.2,.015);cut_('g3');M_(tu.kaeri,s('g3')+.02,.9,v('g4')-.1,1,80);suna(s('g3')+.1,s('g3')+2.4);shut('g4')
cut_('g5');[kati(s('g5')+.5+j*.8,.07) for j in range(3)];cut_('g6');cut_('g7');cut_('g8');boom(v('g8')-.05,.45);cut_('g9');boom(v('g9')+.05,.35);shut('g10');cut_('g11');jet(s('g11'),e('g11'),.05)
cut_('g12');M_(tu.modoru,s('g12')+.1,1.05,v('g13')+1.4,4,92,fade=.8);jet(s('g12')+.4,s('g12')+3.2,.08);awa(s('g12')+.5,s('g12')+3.2,.03);[basya(s('g12')+q,g,1.4) for q,g in((3.9,.16),(5.2,.2),(6.6,.24),(7.9,.2))];nami(s('g12')+3.6,e('g13')+.2,.05)
cut_('g13a');nami(s('g13a'),e('g13a'),.03);ame=nz(e('g13b')-s('g13a')-.6,900,7000);q_=tt(e('g13b')-s('g13a')-.6);add(fx,s('g13a')+.6,ame*np.minimum(1,q_/.8),.045);[drip(s('g13a')+.7+j*.21,.10) for j in range(10)];shut('g13b');cut_('g13c');off('g13c',v('g15')-.2);cut_('g14');[tap(v('g14')+j*.12,.3,1700,.02) for j in range(11)];cut_('g15')
# 8 しおひがり
cut_('h0');M_(tu.hama,s('h0')+.05,1.05,v('h1')-.1,3,110);nami(s('h0'),e('h0'),.04);slide(s('h0')+.4,3.8,500,260,.03);shut('h1');cut_('h2');M_(tu.hama,s('h2')+.02,1.0,v('h3')-.1,3,128);zaku(s('h2')+.1,e('h2')-.2);[kati(s('h2')+(j+1)/2.4) for j in range(10)];nami(s('h2'),e('h2'),.025);shut('h3');cut_('h4');off('h4',v('h5')-.1);cut_('h5');nami(s('h5'),e('h6'),.025);kati(s('h5')+1.35,.06);cut_('h6')
cut_('h7');cues['stampT']=e('h7')+.4;thud(e('h7')+.4,1.2);M_(tu.hama,e('h7')+.6,.95,s('m0')-.02,2,116)
# おまけ
cut_('m0');M_(tu.syoku,s('m0')+.05,1.0,s('m0')+3.4,2,102,fade=.05);zuzu(s('m0')+2.3,1.1,.10);tap(s('m0')+4.2,.5,420,.06);[tap(v('m1')+.02+j*.035,.25,2100+j*300,.02) for j in range(4)];cut_('m1');boom(v('m1')-.05,.4);cut_('m2');cut_('m3')
cut_('fin');M_(tu.owari,s('fin')+.1,1.4,T-.2,6,76,fade=.4,fin=1.8);crickets(s('fin')+.6,T-1.6,.013);awa(s('fin')+.3,s('fin')+2.2,.012)
for i,q in enumerate((2.6,5.2,7.4,10.4,13.2,16)):g=.22 if i==3 else .12;squeak(s('fin')+q,.12,1500+i*120,.05);[pisha(s('fin')+q+.7+j*.05,g) for j in range(3)];plop(s('fin')+q+.72,420,g)
haa(s('fin')+14.8,s('fin')+19.5,.02,1.1)
eyecatch(6,lambda k:tu.hold(b+f'h{k}x',k))
