import sys;sys.path.insert(0,R+'/src/L17');sys.modules.pop('tunes',None);import tunes as tu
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
# 先出し
M_(tu.suberu,s('o0')+.02,.7,v('o1')-.08,2,132,fade=.05);slide(s('o0')+.3,2.0,300,1100,.10);whoosh(s('o0')+.3,1.2,.14);boom(s('o0')+2.3,.9);shut('o1');cut_('o2');boom(v('o2')+.12,.28);shut('o3')
cut_('ttl');bgm(s('ttl')+.05,music.sting(b+'st'),.9,cut=s('a0')-.02,fade=.3);thud(s('ttl')+1.05,.9);nobori(s('ttl')+1.4,s('ttl')+3.4,.2,.05)
# 1 お月見
M_(tu.tukimi,s('a0')+.05,1.0,v('a1')-.1,2,76);crickets(s('a0')+.2,e('a2'),.022);cut_('a1');cut_('a2');cut_('a3');cut_('a4');off('a4',v('a5')-.1);cut_('a5');boom(v('a5')-.05,.4);cut_('a6');cut_('a7');shut('a8')
cut_('a9');M_(tu.fuji,s('a9')+.05,.9,v('a10')-.08,1,72);[tap(s('a9')+.35+j*.1,.5,210+j*9,.09) for j in range(32)];thud(s('a9')+3.55,.6);shut('a10');cut_('a11');[tap(v('a11')+.1+j*.2,.35,2200,.03) for j in range(5)];cut_('a12');off('a12',v('a13')-.1);cut_('a13');thud(v('a13')-.05,.35);cut_('a14');off('a14',s('ec1')-.02)
# 2 のぼる
cut_('b0');M_(tu.noboru,s('b0')+.05,1.0,v('b1')-.1,2,136);nobori(s('b0')+.1,e('b0'),.41,.10);cut_('b1');cut_('b2');M_(tu.noboru,s('b2')+.02,.9,v('b3')-.1,1,104);nobori(s('b2')+.1,e('b2'),.4,.10);cut_('b3');cut_('b4');cut_('b5');off('b5',v('b6')-.1);cut_('b6');boom(v('b6')+.05,.4)
cut_('b7');cut_('b8');kachi(s('b8'),e('b8'),.5,.05);thud(v('b8')+1.5,.35);cut_('b8a');cut_('b8b');off('b8a',v('b8b')-.1);[tap(v('b8b')-.1+j*.16,.35,900,.05) for j in range(3)];shut('b9');cut_('b10');off('b10',v('b11')-.1);cut_('b11')
cut_('b12');M_(tu.yoi,s('b12')+.02,.95,v('b13')-.1,3,168);nobori(s('b12'),e('b12'),.29,.12);whoosh(s('b12')+.3,.5,.08);cut_('b13');kane(v('b13')-.02,.05);cut_('b14');shut('b14')
cut_('b15');M_(tu.kumo,s('b15')+.05,1.0,v('b16')-.08,2,88);wind(s('b15')+.3,e('b15'),.09);nobori(s('b15'),e('b15'),.33,.07);shut('b16');cut_('b17')
cut_('b18');M_(tu.fuji,s('b18')+.25,1.1,v('b20')-.1,3,84);wind(s('b18'),s('b18')+2.0,.09);whoosh(s('b18')+1.0,1.0,.12);nobori(s('b18'),e('b18'),.45,.06);sparkle(s('b18')+2.6,8,.04);cut_('b19');cut_('b20');slide(v('b20')+.3,.6,500,800,.03);shut('b21')
cut_('b22');off('b22',v('b23')-.1);[squeak(s('b22')+.1+j*.24,.10,700,.03) for j in range(5)];cut_('b23');shut('b24')
cut_('b25');M_(tu.hashi,s('b25')+.02,.95,s('b25')+1.38,1,200,fade=.03);hashi_=[tap(s('b25')+.05+j*.075,.35,260-j*4,.05) for j in range(18)];slide(s('b25')+.1,1.2,900,220,.06);thud(s('b25')+1.4,.6);[knock(s('b25')+1.5+j*.12,.25) for j in range(2)];pop(s('b25')+1.82,420,.16);M_(tu.hashi,s('b25')+2.52,.95,e('b25'),1,200,fade=.05);nobori(s('b25')+2.52,e('b25'),.08,.10);slide(s('b25')+2.6,1.7,220,900,.05);cut_('b26');off('b26',s('ec2')-.02)
# 3 空気が ない
cut_('c0');M_(tu.usui,s('c0')+.05,1.0,v('c1')-.1,1,66);wind(s('c0'),e('c1'),.13);nobori(s('c0'),e('c0'),.77,.10);cut_('c1');cut_('c2');off('c2',v('c3')-.1);thud(v('c2')+3.2,.35);cut_('c3');pop(v('c3')+.1,480,.12)
cut_('c4');slide(s('c4')+.2,.85,1100,300,.07);thud(s('c4')+1.05,.6);jet(s('c4')+1.05,s('c4')+1.6,.06);sparkle(s('c4')+1.15,7,.05);haa(s('c4')+1.6,e('c4')-.5,.03,.45);shut('c5')
cut_('c6');M_(tu.noboru,s('c6')+.02,1.0,v('c7')-.08,2,140,2);nobori(s('c6'),e('c6'),.5,.08);jet(s('c6')+.3,e('c6')+.1,.09);shut('c7');cut_('c7a');cut_('c8');off('c8',s('c9')-.02)
cut_('c9');moeru(s('c9')+.1,s('c9')+1.4,.06);awa(s('c9')+1.4,e('c9')+.1,.10);squeak(s('c9')+1.6,1.6,1500,.03);shut('c10');cut_('c11');off('c11',v('c12')-.1);cut_('c12');cut_('c13');awa(s('c13')+.1,e('c13'),.03)
cut_('c14');M_(tu.sora,s('c14')+.05,.8,v('c15')-.1,2,76);haa(s('c14')+.2,v('c14')-.1,.03);cut_('c15');off('c15',s('ec3')-.02)
# 4 宇宙なのに
cut_('d0');M_(tu.sora,s('d0')+.05,1.1,v('d1')-.1,2,100);nobori(s('d0'),s('d0')+1.5,.5,.08);sparkle(s('d0')+1.6,8,.05);cut_('d1');shut('d2');cut_('d3');slide(s('d3')+.35,.4,300,800,.09);thud(s('d3')+1.15,.8);haa(s('d3')+1.5,e('d4'),.035);cut_('d4');cut_('d5');thud(v('d5')+1.2,.35);off('d5',v('d6')-.1);shut('d6')
cut_('d7');M_(tu.karu,s('d7')+.05,1.0,v('d8')-.08,3,126);slide(s('d7')+.1,2.4,300,700,.03);shut('d8');cut_('d9');shut('d10');cut_('d11');slide(v('d11')+1.0,2.2,900,500,.04);off('d11',v('d12')-.1);cut_('d12')
cut_('d13');powerup(s('d13')+.2,1.8,.08);jizz(s('d13')+1.6,1.2,.05);shut('d14');jizz(v('d14')+.5,.4,.01);shut('d15');furu(s('d15')+.05,e('d15'),.04);cut_('d16');off('d16',v('d17')-.1);cut_('d17');cut_('d18');thud(v('d18')-.03,.3)
shut('d19');slide(v('d19')+.3,.9,900,300,.05);cut_('d20');wind(s('d20')+.1,e('d20'),.16);slide(s('d20')+.1,2.8,1200,160,.09);moeru(s('d20')+1.3,e('d20'),.10);cut_('d21');kachi(v('d21')-.1,e('d21'),.25,.04)
cut_('d22');crickets(s('d22'),s('d22')+.6,.02);slide(s('d22')+.5,.75,1500,240,.12);plop(s('d22')+1.27,170,.6);thud(s('d22')+1.27,.8);jyu(s('d22')+1.35,1.6,.12);crickets(s('d22')+2.2,e('d23'),.02);cut_('d23')
# 5 かるくなる
cut_('e0');M_(tu.noboru,s('e0')+.02,.9,v('e1')-.1,3,150,-2);nobori(s('e0'),e('e0'),.33,.10);[tap(s('e0')+.2+j*.15,.3,1500,.03) for j in range(24)];cut_('e1');cut_('e2');off('e2',v('e3')-.1);cut_('e3');boom(v('e3')-.05,.4);shut('e4');cut_('e5');cut_('e6')
cut_('e7');slide(s('e7')+.8,.65,260,900,.09);slide(s('e7')+1.45,.65,900,300,.06);thud(s('e7')+2.1,.35);sparkle(s('e7')+1.2,6,.04);shut('e8');cut_('e9');[slide(v('e9')+.5+j*.35,.3,400+j*120,600+j*140,.03) for j in range(4)];off('e9',v('e10')-.1);shut('e10')
cut_('e11');M_(tu.karu,s('e11')+.05,1.1,v('e12')-.1,8,184);[(slide(s('e11')+j*1.05+.05,.5,300+j*60,800+j*90,.06),tap(s('e11')+j*1.05+.02,.5,230,.08)) for j in range(5)];cut_('e12');cut_('e12a');beep(v('e12a')-.25,1500,.08,.05);cut_('e12b');[beep(v('e12b')-.3+j*.12,1500,.05,.03) for j in range(2)];cut_('e12c');beep(v('e12c')+1.7,1500,.08,.05);cut_('e12d');off('e12c',v('e12d')-.1);cut_('e13')
cut_('e14');slide(s('e14')+.25,1.2,260,900,.10);M_(tu.tuki,s('e14')+1.2,.8,v('e16')-.1,3,72,fade=.5);haa(s('e14')+1.6,v('e15')-.2,.03,1.1);cut_('e15');cut_('e16');haa(e('e16')-.8,v('e17')-.1,.03,.7);cut_('e17');cut_('e18');cut_('e19');cut_('e20');thud(v('e20')+.75,.25);cut_('e21');thud(e('e21')-.3,.35);cut_('e22');off('e22',s('ec5')-.02)
# 6 さかさま
cut_('f0');M_(tu.noboru,s('f0')+.02,.9,s('f0')+1.7,1,150,4,fade=.05);nobori(s('f0'),s('f0')+1.6,.25,.09);slide(s('f0')+1.6,1.4,300,900,.06);sparkle(s('f0')+1.8,9,.05);M_(tu.sora,s('f0')+1.8,.9,v('f1')-.08,1,84);shut('f1');cut_('f2');cut_('f3');cut_('f4');thud(v('f4')+.5,.3);off('f4',v('f5')-.1);cut_('f5')
cut_('f6');tap(s('f6')+.5,.8,230,.10);slide(s('f6')+.9,2.1,300,1300,.10);slide(s('f6')+.95,2.1,1300,300,.05);whoosh(s('f6')+1.0,1.8,.16);boom(s('f6')+3.05,.9);shut('f7');cut_('f8');thud(v('f8')+.2,.35);shut('f9')
cut_('f10');M_(tu.suberu,s('f10')+.02,.66,v('f12')-.1,6,184,fade=.05);slide(s('f10')+.1,1.2,900,400,.06);wind(s('f10')+.3,e('f11'),.13);cut_('f11');cut_('f12');cut_('f13');wind(s('f12'),e('f13'),.05);off('f13',v('f14')-.1);cut_('f14');boom(v('f14')+.6,.4);shut('f15');cut_('f16')
cut_('f17');hibana(s('f17')+.1,s('f17')+3.4,.13);squeak(s('f17')+.1,3.0,2100,.05);slide(s('f17')+.2,3.0,1200,150,.08);thud(s('f17')+3.35,.8);jyu(s('f17')+3.45,1.2,.06);cut_('f18');off('f18',s('ec6')-.02)
# 7 たりない
cut_('g0');M_(tu.fuji,s('g0')+.05,1.0,v('g1')-.08,2,100);[tap(s('g0')+.4+j*.45,.35,230,.09) for j in range(4)];sparkle(s('g0')+2.6,9,.05);shut('g1');cut_('g2');haa(s('g2')+.2,e('g2'),.03);cut_('g3');cut_('g4');slide(v('g4')-.1,.6,800,300,.04);cut_('g5');cut_('g6');off('g6',v('g7')-.1);slide(v('g6')+1.2,1.2,400,520,.04);shut('g7')
cut_('g7a');thud(v('g7a')+1.6,.35);cut_('g7b');cut_('g7c');off('g7b',v('g7c')-.1);cut_('g8');M_(tu.karu,s('g8')+.6,.9,s('g8')+3.05,3,110,-5,fade=.08);slide(s('g8')+.6,2.4,800,240,.06);thud(s('g8')+3.1,.8);cut_('g9');sparkle(v('g9')+.7,6,.04)
cut_('g10');M_(tu.karu,s('g10')+.02,.95,v('g11')-.08,4,168);[tap(s('g10')+.2+j*.75,.4,160,.12) for j in range(4)];cut_('g11');cut_('g12');off('g12',v('g13')-.1);wind(s('g12')+.1,s('g12')+1.0,.05);cut_('g13');cut_('g14');M_(tu.yoi,s('g14')+.02,.8,v('g15')-.1,3,184);[tap(s('g14')+.2+j*.055,.3,170,.07) for j in range(50)];cut_('g15');cut_('g16');thud(v('g16')-.03,.4)
# 8 月で お月見
cut_('h0');M_(tu.tuki,s('h0')+.05,1.0,v('h1')-.1,2,80);pop(s('h0')+.42,380,.2);pop(s('h0')+1.32,520,.2);cut_('h1');cut_('h2');M_(tu.tukimi,s('h2')+.02,.7,s('h2')+2.55,1,84,fade=.05);[squeak(s('h2')+.6+j*1.4,.3,520,.025) for j in range(2)];cut_('h3');off('h3',v('h4')-.1);cut_('h4');thud(v('h4')-.03,.3)
cut_('h5');cut_('h6');wind(s('h6')+.1,e('h6'),.05);cut_('h7');cut_('h8');off('h8',v('h9')-.1);shut('h9');cut_('h10');[tap(s('h10')+.8+j*.6,1.0,1500,.05) for j in range(3)];cut_('h11');off('h11',s('h12')-.05)
cut_('h12');M_(tu.tikyu,s('h12')+.05,.62,v('h15')-.12,7,66,fade=.5);sparkle(s('h12')+2.6,9,.04);cut_('h13');cut_('h13a');cut_('h13b');cut_('h14');cut_('h14a');cut_('h14b');cut_('h14c');cut_('h15');cut_('h16');boom(v('h16')+.05,.4);shut('h17');cut_('h18');kane(v('h18')-.1,.08);shut('h19')
cut_('h20');M_(tu.erebe,s('h20')+.02,.55,s('j0')-.05,5,132);hum(s('h20'),e('h21'),.02,90);kane(s('h20')+.05,.06);cut_('h21');[slide(s('h21')+.1+j*.4,.35,1200,500,.02) for j in range(4)]
# 9 うち
cut_('j0');M_(tu.tukimi,s('j0')+.1,1.0,v('j1')-.1,2,72,fade=.4);crickets(s('j0')+.3,e('j4')-2.2,.022);cut_('j1');cut_('j2');[tap(s('j2')+1.0+j*.24,.3,240,.06) for j in range(6)];cut_('j3');off('j3',v('j4')-.1);cut_('j4');cues['stampT']=e('j4')+.4;thud(e('j4')+.4,1.2);M_(tu.erebe,e('j4')+.6,.8,s('m0')-.02,2,126)
# おまけ
cut_('m0');M_(tu.noboru,s('m0')+.02,.9,v('m1')-.1,2,128);tori(s('m0')+.2,e('m0'),.018);cut_('m1');[tap(v('m1')+.2+j*.11,.4,900,.05) for j in range(12)];shut('m2');cut_('m3');off('m3',s('fin')-.02);[tap(s('m3')+.1+j*.24,.3,240,.05) for j in range(int((e('m3')-s('m3'))/.24))]
cut_('fin');M_(tu.owari,s('fin')+.1,1.4,T-.2,5,72,fade=.4,fin=1.8);nobori(s('fin')+.2,s('fin')+3.2,.3,.05);crickets(s('fin')+3.6,T-1.5,.02);sparkle(s('fin')+7.6,7,.03)
eyecatch(6,lambda k:tu.hold(b+f'h{k}x',k))
