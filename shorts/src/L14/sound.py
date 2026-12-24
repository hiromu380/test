import sys;sys.path.insert(0,R+'/src/L14');sys.modules.pop('tunes',None);import tunes as tu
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
def gua(at,g=.10):    # カモ「グワッ」
    for j in(0,.24):q=tt(.17);f=520-120*q/.17;x=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*(.6+.4*np.sin(2*np.pi*47*q));add(fx,at+j,x*np.sin(np.pi*q/.17)**.5,g*.5,.2)
def poko(at,g=.3,f=230):plop(at,f,g);tap(at,g*.4,500,.05)
def jet(a,z,g=.08):d=z-a;q=tt(d);x=nz(d,140,1600)*(.75+.25*np.sin(2*np.pi*23*q));add(fx,a,x*np.minimum(1,np.minimum(q/.12,(d-q)/.2)),g)
def awa(a,z,g=.06):[plop(a+j*.06,240+(j*137)%420,g*(1+((j*5)%4)/3),((j*3)%7-3)*.1) for j in range(int((z-a)/.06))]
def kane(at,g=.10):ding(at,1568,g);ding(at+.09,2093,g*.9)
def tyapu(at,g=.2):plop(at,300,g);pisha(at+.03,g*.4)
# 先出し
M_(tu.hasiru,s('o0')+.02,.85,v('o1')-.08,2,184,fade=.04);jet(s('o0'),v('o1')-.1,.09);hashiri(s('o0')+.1,v('o1')-.1);shut('o1');cut_('o2');hashiri(s('o2'),e('o2')+.1,.14,.045);shut('o3')
cut_('ttl');bgm(s('ttl')+.05,music.sting(b+'st'),.9,cut=s('a0')-.02,fade=.3);[plop(s('ttl')+.12+j*.09,280+j*55,.25) for j in range(5)];thud(s('ttl')+.95,.9);[tyapu(s('ttl')+1.2+j*.28,.10) for j in range(8)]
# 1 ボール
nami(s('a0'),e('a7'),.022);tori(s('a0'),e('a5'),.012);M_(tu.ike,s('a0')+.05,.9,v('a1')-.1,2);[tap(s('a0')+j*.63+.3,.4,180,.1) for j in range(2)];thud(s('a0')+1.6,.6);slide(s('a0')+1.65,1.0,320,900,.07);basya(s('a0')+2.7,.34);cut_('a1');cut_('a2');off('a2',s('a3')-.02);cut_('a3');slide(s('a3')+.05,.7,500,300,.06);tyapu(s('a3')+.8,.3);slide(s('a3')+1.0,1.0,300,520,.06);cut_('a4');boom(v('a4')-.05,.5)
cut_('a5');off('a5',s('a6')-.02);[tap(v('a5')+a,.4,300,.2) for a in(.7,1.4)];cut_('a6');slide(s('a6')+.35,.8,700,330,.07);basya(s('a6')+1.15,.34);cut_('a7');shut('a8');cut_('a9');nami(s('a9'),s('a9')+1.2,.03);slide(s('a9')+.5,.7,300,560,.06);basya(s('a9')+1.3,.8,1.5);awa(s('a9')+1.9,e('a9')+.2,.09)
cut_('a10');awa(s('a10'),v('a10')+.2,.05);cut_('a10a');[drip(s('a10a')+j*.3,.07) for j in range(5)];cut_('a11');off('a11',v('a13')-.1);tyapu(v('a12')+.9,.12);cut_('a12');shut('a13');cut_('a14');off('a14',v('a15')-.1);slide(v('a14')+.2,.7,620,240,.05);thud(v('a14')+.52,.22);cut_('a15');nami(s('a15'),e('a16'),.022);gua(s('a15')+.05,.05);cut_('a16');shut('a17');gua(e('a17')+.15,.13)
# 2 ペットボトル
cut_('b1');off('b1',v('b2')-.1);[poko(v('b1')+.15+j*.094,.10,300+j*14) for j in range(15)];shut('b2');cut_('b3');off('b3',v('b4')-.1);thud(v('b3')+.35,.24);cut_('b4');boom(v('b4')-.05,.5);cut_('b5');M_(tu.tameshi,s('b5')+.05,.8,v('b6')-.1,2,112);[tyapu(s('b5')+.2+j*.42,.17-.012*j) for j in range(7)];[squeak(s('b5')+.4+j*.55,.12,700+60*j,.03) for j in range(4)]
shut('b6');cut_('b7');nami(s('b7'),e('b7'),.02);cut_('b8');[squeak(s('b8')+.5+j*.32,.22,420+j*45,.05) for j in range(9)];slide(s('b8')+.6,2.7,220,640,.06);shut('b9');cut_('b10');basya(s('b10')+.3,.85,1.5);cut_('b11');off('b11',v('b12')-.1);[squeak(v('b11')+.8+j*.4,.16,520,.03) for j in range(2)];shut('b12')
cut_('b13');M_(tu.ninja,v('b13')-.1,.34,s('b14')-.02,3);nami(s('b13'),e('b14')+.2,.018);cut_('b14');M_(tu.ninja,s('b14')+.02,.55,v('b15')-.1,2);shut('b15')
# 3 アメンボ
cut_('c1');nami(s('c1'),e('c1'),.02);off('c1',v('c3a') if 0 else s('c3a')-.02);[tap(v('c1')+.3+j*.16,.12,2600,.04) for j in range(6)];slide(v('c2')+.4,1.0,500,900,.04);[poko(v('c3')+.2+j*.12,.09,520+j*60) for j in range(3)];cut_('c2');cut_('c3');cut_('c3a');slide(s('c3a')+.4,1.1,900,560,.05);ding(s('c3a')+1.5,2637,.07);plop(s('c3a')+1.52,520,.18);sparkle(s('c3a')+1.7,5,.035,2093);cut_('c3b');nami(s('c3b'),e('c3b'),.015);cut_('c3c');boom(v('c3c')-.05,.45);shut('c4')
cut_('c5');off('c5',v('c7')-.1);cut_('c6');cut_('c7');thud(v('c7')+.5,.31);shut('c8');cut_('c9');boom(v('c9')-.05,.5);thud(s('c9')-.02,.5);cut_('c10');M_(tu.kutu,s('c10')+.05,1.0,nx('c10')-.1,5,132,fade=.4);wind(s('c10')+.8,e('c10')-.5,.10);[tap(s('c10')+.8+j*.125,.16,900+j*12,.04) for j in range(50)];kane(s('c10')+7.1,.10)
cut_('c11');nami(s('c11'),e('c13'),.018);cut_('c12');cut_('c13');slide(v('c13')+.9,1.0,120,260,.08);cut_('c14');M_(tu.kutu,s('c14')+.02,.6,nx('c14')-.08,3,120);slide(s('c14')+1.0,1.3,160,420,.08);wind(s('c14')+1.0,s('c14')+3.6,.18);basya(s('c14')+3.55,1.0,1.7);boom(s('c14')+3.55,1.1);shut('c15');cut_('c16');nami(s('c16'),e('c16'),.02);thud(v('c16')+.1,.14);shut('c17')
# 4 水切り
def kiri(at,t_,g=.22):[(pisha(at+a,g*(1-i*.08)),plop(at+a,480+i*70,g*.8)) for i,a in enumerate(t_)]
cut_('x1');nami(s('x1'),e('x1'),.02);slide(v('x1')+.12,.45,700,400,.06);cut_('x2');M_(tu.suigiri,s('x2')+.02,.8,v('x3')-.08,2,132,fade=.05);kiri(s('x2'),(.5,.95,1.35,1.7,2.0,2.25,2.45,2.6));shut('x3');cut_('x4');off('x4',v('x7')-.1);[(pisha(v('x4')+.66+j*1.7,.06),slide(v('x4')+.7+j*1.7,.5,300,620,.03)) for j in range(2)];cut_('x5');cut_('x6');thud(v('x6')+.62,.28);shut('x7');cut_('x8');nami(s('x8'),e('x8')+.3,.02);shut('x9')
cut_('x10');[whoosh(v('x10')+.1+j*max(.12,.36-j*.05),.3,.12+.02*j) for j in range(6)];cut_('x11');M_(tu.suigiri,s('x11')+.02,.85,v('x12')-.1,3,112);whoosh(s('x11')+.05,1.0,.35);[basya(s('x11')+a,g) for a,g in((1.1,.5),(2.1,.5),(2.9,.85))];[kane(s('x11')+a+.05,.07) for a in(1.1,2.1,2.9)];awa(s('x11')+3.6,s('x11')+4.9,.08)
cut_('x12');nami(s('x12'),e('x12'),.02);gua(e('x12')+.12,.07);cut_('x13');[slide(v('x13')+j*.6,.5,420,300,.035) for j in range(3)];shut('x14')
# 5 はしる
cut_('d1');off('d1',s('d2')-.02);patter(v('d1')+.6,e('d1'),.03);cut_('d2');M_(tu.hasiru,s('d2')+.02,.8,v('d3')-.08,3,186,fade=.05);hashiri(s('d2')+.1,e('d2'),.095,.16);shut('d3');cut_('d4');off('d4',v('d5')-.1);[pisha(v('d4')+j*.45+.12,.055) for j in range(6)];shut('d5');cut_('d6');hashiri(s('d6'),s('d6')+1.2,.15,.24);M_(tu.hasiru,s('d6')+.02,.7,s('d6')+1.22,1,176,fade=.03);basya(s('d6')+1.25,.9,1.5);awa(s('d6')+1.9,e('d6'),.08)
cut_('d7');nami(s('d7'),e('d8'),.02);thud(v('d7')+.05,.14);cut_('d8');cut_('d9');off('d9',v('d10')-.1);thud(v('d9')+.85,.28);cut_('d10');boom(v('d10')-.05,.7);moo(v('d10')-.02,.35,.02);cut_('d10a');awa(v('d10a')+.7,e('d10a')+.4,.05);cut_('d11');off('d11',v('d12')-.1);[tap(v('d11')+1.0+j*.067,.14,500+j*30,.05) for j in range(15)];thud(v('d11')+2.02,.25);cut_('d12');boom(v('d12')-.05,.6);jet(v('d12')+1.0,e('d12')+.3,.03)
cut_('d13');[tap(v('d13')+.5+j*max(.07,.16-j*.006),.2,300,.05) for j in range(12)];cut_('d14');M_(tu.hasiru,s('d14')+.02,1.0,v('d15')-.08,5,188,fade=.05);boom(s('d14')+.1,.9);jet(s('d14')+.1,e('d14'),.12);hashiri(s('d14')+.2,e('d14'),.13,.15);kane(s('d14')+2.4,.08);shut('d15');cut_('d16');hashiri(s('d16'),e('d16')+.1,.14,.05);slide(v('d16')+.5,.6,900,420,.05);shut('d17')
cut_('d18');M_(tu.hasiru,s('d18')+.02,1.0,v('d18a')-.08,4,196,fade=.05);jet(s('d18'),e('d18'),.13);[whoosh(s('d18')+a-.2,.5,.3) for a in(1.35,2.7)];cut_('d18a');jet(s('d18a'),e('d18a')+.2,.04);cut_('d18b');off('d18b',s('d19')-.02);thud(v('d18b')+.25,.25);cut_('d19');nami(s('d19'),e('d19')+.5,.03);slide(v('d19')+.7,1.6,420,150,.05);awa(e('d19')-.2,e('d19')+.9,.09)
# 6 片栗粉
shut('e1');cut_('e2');cut_('e3');cut_('e4');off('e4',s('e5')-.02);thud(v('e4')+.05,.2);cut_('e5');[tap(s('e5')+.18+j*.45,1.3,150,.18) for j in range(4)];slide(s('e5')+1.95,1.4,300,120,.07);awa(s('e5')+2.3,s('e5')+3.3,.04);cut_('e6');off('e6',v('e9')-.1);[tap(v('e6')+.19+j*.55,.45,150,.15) for j in range(4)];cut_('e7');cut_('e8');[tap(v('e8')+.5+j*.076,.13,240,.06) for j in range(25)];thud(v('e8')+1.65,.28)
cut_('e9');boom(v('e9')-.05,.5);cut_('e10');M_(tu.shiro,s('e10')+.02,.8,v('e11')-.1,2,124);[beep(s('e10')+.1+j*.45,980,.2,.035) for j in range(4)];rumble(s('e10')+.8,s('e10')+3.7,.16);wind(s('e10')+.9,s('e10')+3.7,.14);shut('e11');cut_('e12');M_(tu.shiro,s('e12')+.02,.95,v('e13')-.08,3,168);[tap(s('e12')+.2+j*.205,.8,170,.10) for j in range(20)];shut('e13');cut_('e14');M_(tu.shiro,s('e14')+.02,.9,v('e15')-.08,2,168);[tap(s('e14')+j*.205,.8,170,.10) for j in range(11)];shut('e15');kane(e('e15')+.05,.08)
cut_('e16');cut_('e17');slide(s('e17'),max(.8,e('e17')-s('e17')),200,120,.03);cut_('e18');M_(tu.matsu,s('e18')+.02,.7,v('e19')-.1,2,84);slide(s('e18')+.2,2.8,240,80,.10);awa(s('e18')+1.0,s('e18')+3.2,.05);cut_('e19');off('e19',v('e20')-.1);shut('e20');cut_('e21');[squeak(s('e21')+.2+j*.42,.34,300+j*28,.07) for j in range(6)];rumble(s('e21')+.1,s('e21')+2.6,.12);pop(s('e21')+2.62,300,.7);boom(s('e21')+2.6,.8);slide(s('e21')+2.62,.7,300,1200,.09);cut_('e22');nami(s('e22'),e('e22'),.015);cut_('e23');off('e23',s('ec6')-.02);sparkle(v('e23')+.3,7,.04)
# 7 月
cut_('f1');nami(s('f1'),e('f1'),.02);M_(tu.ike,v('f1')-.1,.34,v('f2')-.1,2,96);cut_('f2');off('f2',v('f3')-.1);thud(v('f2')+1.05,.25);cut_('f3');boom(v('f3')-.05,.42);cut_('f4');boom(s('f4')+.15,1.);jet(s('f4')+.1,s('f4')+2.2,.12);M_(tu.tsuki,s('f4')+.1,.95,v('f5')-.1,3,84);cut_('f5');cut_('f6');off('f6',s('f7')-.02);poko(v('f6')+1.0,.14);cut_('f6a');[tyapu(v('f6a')+.3+j*.63,.06) for j in range(5)];thud(v('f6a')+1.65,.2);cut_('f7');M_(tu.tsuki,v('f7')-.1,.30,v('f8')-.1,2);cut_('f8');off('f8',s('f9')-.02);[pisha(v('f8')+.2+j*.35,.05) for j in range(7)]
cut_('f9');cut_('f10');M_(tu.tsuki,s('f10')+.4,.8,s('f12')-.05,4,92);[tyapu(s('f10')+.8+j*.49,.24) for j in range(8)];cut_('f11');shut('f12');cut_('f13');M_(tu.tsuki,s('f13')+.02,1.35,v('f14')-.1,4,104,fade=.5);[tyapu(s('f13')+.1+j*.49,.17) for j in range(6)];[(slide(s('f13')+3.3+j*.8,.6,300,560,.04),tyapu(s('f13')+3.95+j*.8,.2)) for j in range(3)];[tyapu(s('f13')+5.8+j*.62,.2) for j in range(5)];sparkle(s('f13')+5.7,9,.05);cut_('f14');boom(v('f14')-.05,.45);cut_('f15');thud(v('f15')+.05,.16);shut('f16')
# 8 冬まで
cut_('g0');crickets(s('g0'),e('g3')+.2,.03);M_(tu.matsu,s('g0')+.1,.8,v('g1')-.1,2);cut_('g1');cut_('g2');cut_('g3');cut_('g3a');wind(s('g3a'),e('g3c'),.05);M_(tu.matsu,s('g3a')+.05,.9,v('g3b')-.1,2,72);cut_('g3b');cut_('g3c');pop(v('g3c')-.1,560,.08);cut_('g4');M_(tu.matsu,s('g4')+.05,1.0,v('g5')-.1,4,70,fade=.4);wind(s('g4'),s('g4')+3.1,.06);wind(s('g4')+3.0,e('g4'),.11);[ding(s('g4')+4.4+j*1.1,2637-j*140,.02) for j in range(4)]
cut_('g5');wind(s('g5'),e('g7')+.2,.035);[tap(v('g5')+.2+j*.09,.10,2400,.03) for j in range(9)];cut_('g6');cut_('g7');cut_('g8');off('g8',s('g10')-.02);[ding(v('g8')+a,f,.03) for a,f in((.6,2349),(.75,2794))];cut_('g9');thud(v('g9')+.72,.22);cut_('g10');wind(s('g10'),e('g11'),.04);[squeak(s('g10')+1.5+j*.12,.08,2800,.02) for j in range(6)];tap(s('g10')+2.72,1.2,900,.12);boom(s('g10')+2.7,.35);[tap(s('g10')+3.7+j*.39,.6,900,.09) for j in range(6)];cut_('g11');shut('g12')
cut_('g13');M_(tu.koori,s('g13')+.02,1.3,v('g13a')-.1,4,96,fade=.4);[tap(s('g13')+.2+j*.45,.5,900,.09) for j in range(7)];add(fx,s('g13')+3.4,nz(2.9,1500,6000)*np.sin(np.pi*tt(2.9)/2.9),.05);sparkle(s('g13')+6.5,10,.04,2093);[tap(s('g13')+7.0+j*.35,.3,1300,.05) for j in range(7)];cut_('g13a');M_(tu.koori,v('g13a')-.1,.32,v('g14')-.1,2);gua(e('g13a')+.05,.08);shut('g14')
cut_('g15');[tap(s('g15')+j*.13,.6,900,.09) for j in range(5)];[squeak(s('g15')+.9+j*.4,.3,340+j*30,.07) for j in range(6)];shut('g16');cut_('g17');wind(s('g17'),e('g17')+.4,.03);tap(v('g17')-.05,.4,1500,.08)
# 9 春
cut_('h0');tori(s('h0'),e('h4'),.014);M_(tu.ike,s('h0')+.05,1.1,v('h1')-.1,4,100,fade=.4);nami(s('h0')+2.2,e('h4'),.022);wind(s('h0')+2.4,e('h0'),.06);gua(s('h0')+5.4,.07);cut_('h1');cut_('h2');off('h2',v('h3')-.1,.32);cut_('h3');cut_('h4');cut_('h5');nami(s('h5'),e('h8'),.022);[tap(s('h5')+a,.6,180,.1) for a in(.6,1.05)];thud(s('h5')+1.25,.6);slide(s('h5')+1.3,.8,320,820,.07);basya(s('h5')+2.1,.36);cut_('h6');cut_('h7');cut_('h8')
cut_('h9');M_(tu.hashi,s('h9')+.05,.62,v('h10')-.1,3,84,fade=.1);slide(s('h9')+.4,2.4,260,520,.04);sparkle(s('h9')+2.9,8,.05);cut_('h10');shut('h11');cut_('h12');thud(v('h12')+.05,.16);nami(s('h12'),e('h12'),.02);cut_('h12a');M_(tu.hashi,s('h12a')+.02,.9,v('h12b')-.08,3,120)
for j in range(5):tap(s('h12a')+.12+j*1.05,.9,1100,.15);scrib(s('h12a')+.5+j*1.05,s('h12a')+.9+j*1.05,.12,.7)
shut('h12b');cut_('h13');M_(tu.hashi,s('h13')+.02,1.1,v('h14')-.08,3,112,fade=.05);[tap(s('h13')+.4+j*.449,.6,260,.12) for j in range(11)];shut('h14')
cut_('h15');cues['stampT']=e('h15')+.4;thud(e('h15')+.4,1.2);M_(tu.ike,e('h15')+.6,.7,s('k0')-.02,2)
cut_('k0');M_(tu.ike,s('k0')+.02,.8,v('k1')-.1,2,104);[tap(s('k0')+.3+j*.35,.3,700,.05) for j in range(11)];gua(s('k0')+2.9,.09);cut_('k1');nami(s('k1'),e('k3')+.3,.02);cut_('k2');off('k2',v('k3')-.1);cut_('k3');gua(e('k3')+.25,.06)
cut_('fin');M_(tu.owari,s('fin')+.15,1.4,T-.2,5,fade=.4,fin=1.6);nami(s('fin'),T-1,.02);tori(s('fin')+1,s('fin')+6,.008);gua(s('fin')+4.2,.04)
eyecatch(7,lambda k:tu.hold(b+f'h{k}x',k))
