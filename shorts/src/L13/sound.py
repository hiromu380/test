import sys;sys.path.insert(0,R+'/src/L13');sys.modules.pop('tunes',None);import tunes as tu
exec(open(R+'/src/long/sfx.py').read())
_c=[0]
def bk():_c[0]+=1;return f'{b}{_c[0]:02d}'
def M_(f,at,g,cut,*a,fade=.2,fin=0,**k):bgm(at,f(bk(),*a,**k),g,cut=cut,fade=fade,fin=fin)
of=music.office(b+'of');off=lambda k,to,g=.36:bgm(v(k)-.1,of,g,cut=to,fade=.08)
def shut(*ks):
    for k in ks:cut_(k);boom(v(k)-.05,.7)
def mizu(a,z,g=.05):   # 竹を流れる水「さらさら ちょろちょろ」
    d=z-a;q=tt(d);n=len(q);x=nz(d,900,5200)*(.6+.4*np.sin(q*5.3+np.sin(q*2.1)*2));f=np.minimum(1,np.minimum(q/.3,(d-q)/.3));add(fx,a,np.stack([x*f,np.roll(x,3100)*f],1),g*.55)
    [plop(a+(j+.5+.35*np.sin(j*2.7))*.17,620+(j*173)%560,g*(.5+.4*((j*7)%5)/4),((j*3)%5-2)*.12) for j in range(int(d/.17)-1)]
def semi(a,z,g=.02):   # せみ
    d=z-a;q=tt(d);x=np.sin(2*np.pi*4300*q)*np.sin(2*np.pi*4390*q)+.5*nz(d,3800,6200);m=(.55+.45*np.sin(2*np.pi*.42*q-1.2))*(.7+.3*np.sin(2*np.pi*38*q));add(fx,a,x*m*np.minimum(1,np.minimum(q/.6,(d-q)/.6)),g)
def furin(at,g=.05,k=1):    # 風りん
    for j,f in enumerate((2794,4186,5588)):q=tt(1.8);add(fx,at,np.sin(2*np.pi*f*k*q)*np.exp(-q*(3.2+j))*(1-.25*j),g,.3)
def shishi(at,g=.5):tap(at,g,420,.3);tap(at+.015,g*.7,760,.2);boom(at,g*.2)    # ししおどし「カコーン」
def hosi(at,d=2.2,g=.05):    # 流れ星「しゅーーん キラキラ」
    q=tt(d);add(fx,at,nz(d,1600,7000)*np.sin(np.pi*np.minimum(1,q/d))**.7*np.exp(-q*.6),g*1.1);slide(at,d,1900,900,g*.35);sparkle(at+d*.45,6,g*.5,2093)
def awa(a,z,g=.06):    # ぶくぶく
    [plop(a+j*.045,260+(j*137)%520,g*(1+((j*5)%4)/3),((j*3)%7-3)*.1) for j in range(int((z-a)/.045))]
def goro(a,z,g=.10,f0=5,f1=16):    # ごろごろ ころがる（だんだん速く）
    d=z-a;q=tt(d);ph=np.cumsum(f0+(f1-f0)*(q/d)**1.4)/SR;x=nz(d,60,420)*(.45+.55*np.abs(np.sin(np.pi*ph)));add(fx,a,x*np.minimum(1,np.minimum(q/.15,(d-q)/.2)),g)
def pinpon(at,g=.16):
    for j,f in enumerate((1319,1047)):q=tt(1.3);add(fx,at+j*.42,(np.sin(2*np.pi*f*q)+.35*np.sin(4*np.pi*f*q)+.15*np.sin(6*np.pi*f*q))*np.exp(-q*3.4),g)
def pon(at,g=.3,f=250):plop(at,f,g);add(fx,at,nz(.12,300,1800)*np.exp(-tt(.12)*30),g*.5)
def up(at,d=.6,g=.10,f=320):slide(at,d,f,f*2.4,g)
def kane(at,g=.10):ding(at,1568,g);ding(at+.09,2093,g*.9)
def zu(at,g=.12):q=tt(.55);add(fx,at,nz(.55,700,3600)*(.5+.5*np.sin(2*np.pi*17*q))*np.minimum(1,q/.06)*np.minimum(1,(.55-q)/.1),g)    # ずるっ
# 先出し
crickets(s('o0'),v('o1')-.1,.03);M_(tu.yozora,s('o0')+.02,.8,v('o1')-.08,2,fade=.05);hosi(s('o0')+.7,1.9,.06);shut('o1');cut_('o2');crickets(s('o2'),e('o2')+.7,.03);shut('o3')
cut_('ttl');bgm(s('ttl')+.05,music.sting(b+'st'),.9,cut=s('a0')-.02,fade=.3);[plop(s('ttl')+.12+j*.07,280+j*45,.25) for j in range(6)];slide(s('ttl')+.2,1.3,400,900,.05);thud(s('ttl')+1.3,.9)
# 1 3秒
semi(s('a0'),e('a4')+.4,.016);M_(tu.niwa,s('a0')+.05,.95,v('a1')-.1,2);mizu(s('a0'),s('a4'),.04);furin(s('a0')+.8);cut_('a1');M_(tu.niwa,v('a1')-.1,.36,s('a3')-.02,2);cut_('a2');cut_('a3');mizu(s('a3'),e('a3'),.06);slide(s('a3')+.15,2.0,700,330,.05);squeak(s('a3')+1.75,.12,900,.05);plop(s('a3')+2.45,240,.55);shishi(s('a3')+2.95,.5);cut_('a4')
cut_('a5');off('a5',v('a7')-.1);[tap(v('a5')+a,.55,300,.3) for a in(.1,.8)];cut_('a6');zu(s('a6')+.2,.10);zu(s('a6')+.75,.08);shut('a7');cut_('a8');off('a8',v('a11')-.1);[plop(v('a8')+.2+j*.25,260+j*60,.18) for j in range(4)];thud(v('a8')+.98,.24);cut_('a9');cut_('a10');[tap(v('a10')+.05*j,.18,1500,.06) for j in range(20)];shut('a11','a12');cut_('a13');squeak(v('a13')+.3,.2,300,.07)
cut_('a14');slide(v('a14'),1.9,300,760,.06);cut_('a15');M_(tu.tukuru,v('a15')-.1,.42,s('ec1')-.02,2);[shishi(v('a15')+j*.32,.22) for j in range(5)]
# 2 坂
cut_('b1');wind(s('b1'),e('b2'),.04);[tap(v('b1')+.3+j*.05,.18,420+j*12,.08) for j in range(16)];thud(v('b1')+.6,.25);cut_('b2');cut_('b3');off('b3',s('b4')-.02);slide(v('b3')+.4,1.7,240,520,.05)
cut_('b4');M_(tu.nobori,s('b4')+.05,.8,v('b5')-.08,2,128,fade=.05);slide(s('b4')+.5,2.6,200,900,.09);[squeak(s('b4')+.5+j*.3,.12,420+j*40,.03) for j in range(9)];shut('b5');cut_('b6');off('b6',v('b8')-.1);squeak(v('b6')+.6,.5,260,.05);cut_('b7');tap(v('b7')+.05,.8,300,.3);tap(v('b7')+1.35,.8,240,.3);shut('b8');cut_('b9');off('b9',v('b10')-.1);thud(v('b9')+.95,.28);cut_('b10');cut_('b11');boom(v('b11')-.05,.5)
cut_('b12');M_(tu.nobori,s('b12')+.05,.95,nx('b12')-.05,3,122,fade=.05);wind(s('b12')+.2,s('b12')+3.2,.10);slide(s('b12')+.2,5.0,180,1100,.05);thud(s('b12')+3.4,.5);kane(s('b12')+5.3,.09);shut('b13')
cut_('b14');off('b14',v('b15')-.1);slide(v('b14')+1.2,1.0,240,620,.07);thud(v('b14')+2.2,.31);cut_('b15');M_(tu.utyu,v('b15')-.1,.38,v('b16')-.1,2);cut_('b16');furin(s('b16')+.2,.03);cut_('b17');thud(v('b17')+.6,.22);kane(v('b17')+.95,.05)
# 3 宇宙で 流す
cut_('c0');M_(tu.utyu,s('c0')+.05,.40,s('c1')-.02,2);cut_('c1');awa(s('c1')+.6,e('c1'),.09);add(fx,s('c1')+.55,nz(2.4,1800,8000)*np.exp(-tt(2.4)*1.1),.10);sparkle(s('c1')+1.2,8,.04,2637);shut('c2');cut_('c3');off('c3',v('c5')-.1);awa(v('c3')+.2,e('c3'),.045);cut_('c4');sparkle(v('c4')+.2,7,.04,2637);[tap(v('c4')+.4+j*.13,.4,2600,.05) for j in range(5)];shut('c5');cut_('c6');boom(v('c6')-.05,.4)
cut_('c7');M_(tu.utyu,v('c7')-.1,.34,e('c7a')+.2,3);thud(v('c7')+.85,.31);cut_('c7a');cut_('c7b');off('c7b',v('c7c')-.1);[drip(v('c7b')+.5+j*.1,.06) for j in range(12)];thud(v('c7b')+1.62,.28);shut('c7c');cut_('c8');furin(s('c8')+.2,.03);cut_('c9');off('c9',v('c10')-.1);slide(v('c9')+.4,.4,420,260,.05);thud(v('c9')+1.42,.28);shut('c10')
cut_('c11');rumble(s('c11'),e('c11'),.03);cut_('c11a');wind(s('c11a'),e('c11a'),.14);slide(s('c11a')+.1,2.4,900,320,.06);cut_('c12');cut_('c13');M_(tu.utyu,v('c13')-.1,.40,s('c14')-.02,2);cut_('c14');M_(tu.utyu,s('c14')+.02,.85,v('c15')-.1,3,96);mizu(s('c14'),s('c14')+2.8,.045);slide(s('c14')+.1,2.5,520,340,.03);whoosh(s('c14')+2.6,.6,.25)
shut('c15');cut_('c16');semi(s('c16'),e('c17')+.3,.013);cut_('c17');cut_('c18');thud(v('c18')+.12,.28);semi(e('c18')+.3,nx('c18')-.1,.016);shishi(e('c18')+1.2,.45);shut('c20');cut_('c21');kane(v('c21')+.1,.04)
# 4 まつ
cut_('d0');semi(s('d0'),e('d1'),.016);M_(tu.matu,s('d0')+.1,.8,v('d1')-.1,2);shishi(s('d0')+2.6,.4);cut_('d1');cut_('d2');pop(v('d2')-.1,620,.08);cut_('d3');crickets(s('d3'),e('d5')+.3,.04);[slide(s('d3')+.4+j*1.2,.8,150,110,.05) for j in range(2)];cut_('d4');cut_('d5');pop(v('d5')-.1,560,.08)
cut_('d6');patter(s('d6'),e('d7')+.3,.05);M_(tu.matu,s('d6')+.05,.6,v('d7')-.1,1);add(fx,s('d6'),nz(e('d7')+.3-s('d6'),1500,7000),.022);cut_('d7');pop(s('d7')+.2,500,.08);cut_('d8');off('d8',v('d9')-.1);slide(v('d8')+.2,1.2,260,560,.05);thud(v('d8')+1.25,.28);shut('d9');cut_('d9a');slide(v('d9a')+.3,.9,260,620,.05)
cut_('d9b');off('d9b',v('d9c')-.1);slide(v('d9b')+.9,1.1,220,1100,.05);thud(v('d9b')+1.8,.28);cut_('d9c');furin(s('d9c')+.1,.03);cut_('d10');off('d10',v('d11')-.1);[tap(v('d10')+.9+j*.2,.4,1700,.06) for j in range(10)];cut_('d11');semi(s('d11'),e('d11')+.2,.014);cut_('d12');thud(v('d12')+.05,.18);boom(v('d12')-.03,.4);shut('d13');cut_('d14');cut_('d15');off('d15',v('d16')-.1);tap(v('d15')+.45,1,260,.3);shut('d16')
# 5 ころがす
cut_('e0');M_(tu.utyu,s('e0')+.05,.36,v('e1')-.1,2);knock(v('e0')+.5,.25);cut_('e1');off('e1',v('e2')-.1);[drip(v('e1')+.4+j*.24,.06) for j in range(9)];cut_('e2');M_(tu.korogaru,v('e2')-.1,.36,s('e3')-.02,2,to=130);cut_('e3');M_(tu.korogaru,s('e3')+.02,.95,v('e4')-.06,5,to=190,fade=.04);goro(s('e3'),e('e3'),.20,4,22);whoosh(s('e3')+2.4,1.6,.18);shut('e4')
cut_('e5');off('e5',s('e6')-.02);goro(v('e5')+.2,e('e5'),.05,5,18);cut_('e6');M_(tu.korogaru,s('e6')+.02,.85,v('e7')-.1,5,to=196);[tap(s('e6')+j*.12,.25,2200,.04) for j in range(28)];cut_('e7');off('e7',v('e8')-.1);thud(v('e7')+.55,.31);shut('e8');cut_('e9');off('e9',v('e10')-.1);whoosh(v('e9')-.2,1.1,.14);thud(v('e9')+1.42,.28)
cut_('e10');wind(s('e10'),e('e10'),.05);cut_('e12');M_(tu.ishu,s('e12')+.05,.62,nx('e12')-.1,4,150)
for j in range(3):whoosh(s('e12')+j*1.2+.12,.8,.40);squeak(s('e12')+j*1.2+.45,.12,700,.06);tap(s('e12')+j*1.2+.47,.7,1500,.2)
slide(s('e12')+4.0,.7,300,170,.07);cut_('e13');off('e13',v('e15')-.1);pop(v('e13')+.8,480,.12);cut_('e14');cut_('e15');boom(v('e15')-.05,.5);cut_('e16');M_(tu.korogaru,s('e16')+.02,.7,v('e17')-.08,5,to=200,fade=.05);goro(s('e16'),e('e16'),.13,20,12);wind(s('e16')+.8,e('e16'),.22);fire(s('e16')+1.2,e('e17')+.3,.12);rumble(s('e16')+1.0,e('e16'),.10);shut('e17')
cut_('e18');off('e18',v('e19')-.1);tap(v('e18')+.5,1,900,.3);ding(v('e18')+.55,2093,.10);cut_('e19');[crunch(s('e19')+.02+j*.4,1,.2,.24) for j in range(5)];shut('e20');cut_('e21');[tap(v('e21')+a,.5,300,.3) for a in(.35,1.5)]
# 6 なげる
cut_('f1');cut_('f2');off('f2',v('f3')-.1);tap(v('f2')+.45,1,260,.3);cut_('f3');cut_('f4');boom(v('f4')-.05,.4);shut('f5');cut_('f6');off('f6',v('f7')-.1);thud(v('f6')+.45,.28);slide(v('f6')+1.4,1.6,500,760,.04);cut_('f7');cut_('f8');off('f8',s('f10')-.02);slide(v('f8')+.05,.8,620,300,.05);plop(v('f8')+.9,220,.25);slide(v('f8')+1.05,.9,620,300,.05);plop(v('f8')+2.0,220,.25);slide(v('f8')+2.2,2.0,500,820,.04)
cut_('f10');M_(tu.utyu,s('f10')+.05,.9,v('f11')-.1,2,96);slide(s('f10')+.1,3.7,440,660,.03);cut_('f11');cut_('f12');off('f12',v('f13')-.1);thud(v('f12')+.62,.28);shut('f13');cut_('f14');powerup(v('f14'),1.4,.05);cut_('f15');boom(s('f15')+.3,1.);whoosh(s('f15')+.15,.9,.55);M_(tu.ishu,s('f15')+.35,.8,v('f16')-.15,4,166);wind(s('f15')+.5,e('f15'),.10)
cut_('f16');crickets(s('f16'),e('f20'),.03);whoosh(v('f16')+.05,1.0,.20);cut_('f18');cut_('f19');[squeak(v('f19')+.2+j*.35,.14,520+j*60,.04) for j in range(4)];cut_('f20');slide(v('f20')+.1,.9,300,900,.04);cut_('f21');M_(tu.ishu,s('f21')+.03,.95,v('f22')-.1,8,176,fade=.3)
for j in range(16):
    a=s('f21')+(j+.45)*8.3/16
    whoosh(a-.2,.4,.18)
    if j<10:tap(a+.05,.6,1500,.2);plop(a-.1,300+j*14,.18)
    else:slide(a,.2,260,180,.05)
cut_('f22');off('f22',v('f23')-.1);thud(v('f22')+.85,.28);cut_('f23');slide(e('f23')+.1,.6,220,140,.06)
# 7 流れ星
crickets(s('g0'),e('g3')+.2,.035);M_(tu.yozora,s('g0')+.05,.72,v('g1')-.1,2);cut_('g1');slide(s('g1')+.1,.7,110,75,.12);cut_('g2');cut_('g3');cut_('g4');off('g4',s('g7')-.02);[tap(v('g4')+.4+j*.23,.25,2400,.05) for j in range(8)];cut_('g6');slide(v('g6')+.2,3.6,900,260,.05);cut_('g7');crickets(s('g7'),v('g8')-.1,.03);hosi(s('g7')+.45,2.5,.085);boom(s('g7')+.5,.35);shut('g8')
cut_('g9');crickets(s('g9'),e('g9a'),.03);cut_('g9a');cut_('g9b');off('g9b',v('g10')-.1);wind(v('g9b'),e('g9b'),.05);fire(v('g9b')+.3,e('g9b'),.05);cut_('g9c');[plop(v('g9c')+a,f,.2) for a,f in((.85,520),(1.65,300))];cut_('g10');M_(tu.yozora,v('g10')-.1,.42,s('g11')-.02,2);cut_('g11');M_(tu.yozora,s('g11')+.02,1.25,v('g12')-.05,4,84,fade=.5)
for j in range(13):hosi(s('g11')+.3+j*.52,1.5,.022+.008*(j%3))
cut_('g12');M_(tu.yozora,v('g12')-.1,.30,e('g13')+.2,3);cut_('g13');cut_('g14');M_(tu.yozora,v('g14')-.1,.34,v('g15')-.12,2,fade=.03);hosi(s('g14')+.4,2.0,.03);cut_('g15');add(fx,v('g15')-.12,nz(.35,1500,6000)*np.exp(-tt(.35)*14),.10);shut('g16')
# 8 1口
cut_('h0');crickets(s('h0'),e('h1'),.022);slide(s('h0')+1.2,.8,110,75,.12);clockt(s('h0')+.3,e('h0')) if 'clockt' in globals() else [tap(s('h0')+.4+j*1.0,.4,1600,.05) for j in range(3)];cut_('h1');cut_('h2');whoosh(s('h2')+.25,.35,.2);thud(s('h2')+.68,.8);sparkle(s('h2')+.8,6,.05);cut_('h3');cut_('h4');cut_('h5');mizu(v('h5')+.2,e('h5')+.2,.05)
cut_('h6');M_(tu.kikai,s('h6')+.05,.95,v('h7')-.08,2,124);plop(s('h6')+.6,280,.5);mizu(s('h6')+.5,e('h6'),.05);hum(s('h6')+.5,e('h6'),.02);shut('h7');cut_('h8');M_(tu.kikai,v('h8')-.1,.32,v('h10')-.1,3);thud(v('h8')+.42,.25);cut_('h9');cut_('h10');thud(v('h10')+.05,.31);boom(v('h10')-.03,.5);cut_('h11');mizu(s('h11'),e('h11'),.03);cut_('h12');slide(s('h12')+.3,1.7,280,900,.08);[drip(s('h12')+.6+j*.3,.12) for j in range(6)];sparkle(s('h12')+1.8,8,.06);kane(s('h12')+2.1,.10);shut('h13')
cut_('h14');M_(tu.kikai,v('h14')-.1,.50,v('h14a')-.1,2,132);zu(s('h14')-.25,.12);sparkle(v('h14')+.3,9,.05);cut_('h14a');M_(tu.kikai,v('h14a')-.1,.32,v('h15')-.1,2);cut_('h15');kane(v('h15')+.45,.07);shut('h16');cut_('h17');mizu(s('h17'),e('h18')+.3,.022);cut_('h18')
# 9 1年と3か月後
cut_('j0');M_(tu.tabi,s('j0')+.05,1.3,nx('j0')-.05,9,132,fade=.7);mizu(s('j0'),e('j0'),.03);[whoosh(s('j0')+a-.2,.5,.2) for a in(4.4,8.0,11.2,14.0)];wind(s('j0')+8.0,s('j0')+14.0,.08);[squeak(s('j0')+14.6+j*.7,.3,1500,.04) for j in range(3)]
cut_('j1');pinpon(s('j1')+.3,.20);cut_('j2');M_(tu.niwa,v('j2')-.1,.30,s('j4')-.02,2);cut_('j3');cut_('j4');semi(s('j4'),e('j5')+.2,.014);mizu(s('j4'),e('j5'),.035);slide(s('j4')+.5,2.4,170,110,.10);thud(s('j4')+2.9,.45);cut_('j5');cut_('j7');slide(s('j7')+.3,2.5,200,760,.10);[squeak(s('j7')+.4+j*.4,.2,300+j*30,.04) for j in range(6)];shut('j8')
cut_('j9');cues['stampT']=e('j9')+.4;thud(e('j9')+.4,1.2);M_(tu.niwa,e('j9')+.6,.7,s('k1')-.02,2)
semi(s('k1'),e('k2'),.014);cut_('k1');cut_('k2');shishi(e('k2')+.3,.4);cut_('k3');M_(tu.utyu,v('k3')-.1,.38,v('k4')-.1,2);cut_('k4');boom(v('k4')-.05,.7);cut_('k5');M_(tu.matu,s('k5')+.05,.8,v('k6')-.1,2);crickets(s('k5'),e('k7')+.5,.02);shishi(s('k5')+2.4,.35);cut_('k6');cut_('k7');pop(v('k7')-.1,560,.08)
cut_('fin');M_(tu.owari,s('fin')+.15,1.4,T-.2,5,fade=.4,fin=1.6);crickets(s('fin'),T-1,.022);hosi(s('fin')+3.4,2.0,.04);hosi(s('fin')+6.4,1.7,.025);furin(s('fin')+1.2,.03)
eyecatch(6,lambda k:tu.hold(b+f'h{k}x',k))
