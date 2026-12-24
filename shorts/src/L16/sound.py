import sys;sys.path.insert(0,R+'/src/L16');sys.modules.pop('tunes',None);import tunes as tu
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
# 先出し
jara(s('o0'),s('o0')+1.9,.05);M_(tu.tsubu,s('o0')+.02,.8,v('o1')-.08,2,150,fade=.05);slide(s('o0')+.2,1.7,900,120,.10);boom(s('o0')+2.0,1.2);rumble(s('o0')+2.0,e('o0')+.1,.10);shut('o1');cut_('o2');boom(v('o2')+.12,.28);shut('o3');koin_(v('o3')+.82,.10)
cut_('ttl');bgm(s('ttl')+.05,music.sting(b+'st'),.9,cut=s('a0')-.02,fade=.3);[koin_(s('ttl')+.12+j*.1,.08) for j in range(4)];thud(s('ttl')+1.05,.9);jara(s('ttl')+1.3,s('ttl')+3.2,.02,.07)
# 1 アイス屋
M_(tu.shogatsu,s('a0')+.05,.9,v('a1')-.1,3);aruku(s('a0')+.1,s('a0')+3.3);cut_('a1');cut_('a2');cut_('a3');koin_(s('a3')+.65,.13);koin_(s('a3')+1.65,.10);cut_('a4');off('a4',v('a5')-.1);cut_('a5');boom(v('a5')-.05,.4);cut_('a6');cut_('a7');off('a7',v('a8')-.1);cut_('a8')
cut_('a9');M_(tu.bai,s('a9')+.02,.5,v('a10')-.1,3,170);[koin_(v('a9')+.5+i*.32+j*.03,.05) for i in range(4) for j in range(1<<i)];cut_('a10');cut_('a11');wind(s('a11'),s('a11')+.7,.08);cut_('a12');slide(s('a12')+.5,.8,1200,500,.04);koin_(s('a12')+1.32,.16);sparkle(s('a12')+1.4,6,.03);cut_('a13');thud(v('a13')-.05,.3);off('a13',v('a14')-.1);cut_('a14')
cut_('a15');[koin_(v('a15')+j*.12,.08) for j in range(2)];cut_('a16');cut_('a17');[koin_(v('a17')+j*.09,.08) for j in range(4)];shut('a18')
# 2 ふえる
cut_('b1');M_(tu.bai,s('b1')+.05,.85,v('b2')-.08,3,144,1);[(tap(s('b1')+.3+j*.55,.35,900,.06),[koin_(s('b1')+.34+j*.55+m*.02,.045) for m in range(min(10,2<<j))]) for j in range(7)];cut_('b2');cut_('b3');thud(v('b3')+.65,.4);koin_(v('b3')+.7,.06);cut_('b4');cut_('b5');off('b5',v('b6')-.1);cut_('b6')
cut_('b7');M_(tu.bai,s('b7')+.02,.95,v('b8')-.1,4,168);[(tap(s('b7')+.2+j*.42,.35,900,.06),plop(s('b7')+.24+j*.42,220-j*9,.14+.02*j)) for j in range(9)];cut_('b8');[squeak(s('b8')+.05+j*.28,.2,260,.04) for j in range(2)];cut_('b9');koin_(v('b9')+.32,.10);pop(v('b9')+1.0,520,.10);cut_('b10');cut_('b11');thud(v('b11')+.95,.5);shut('b12');cut_('b13')
cut_('b14');M_(tu.kazo,s('b14')+.05,1.0,v('b15')-.1,4,132);[koin_(s('b14')+.12+j*.25,.045) for j in range(24)];crickets(s('b14')+3.8,s('b14')+5.4,.018);tori(s('b14')+5.4,e('b14'),.018);cut_('b15');cut_('b16');kachi(s('b16'),e('b16'),.5,.05);thud(v('b16')+1.05,.4);cut_('b17');whoosh(s('b17'),.5,.12);cut_('b18');jara(s('b18')+.1,s('b18')+2.2,.09);rumble(s('b18')+.1,s('b18')+2.2,.06);shut('b19')
# 3 お店ごと
cut_('c0');deru(s('c0'),s('c0')+1.2,.16);M_(tu.truck,s('c0')+.05,.75,v('c1')-.08,2,126);jara(s('c0')+1.2,s('c0')+2.8,.09);rumble(s('c0')+1.2,s('c0')+2.7,.08);thud(s('c0')+2.7,.4);shut('c1');cut_('c2');thud(v('c2')+1.55,.5);cut_('c3');cut_('c4');pop(v('c4')+.5,400,.14);off('c4',v('c5')-.1);cut_('c5');cut_('c6');[tap(v('c6')+.1+j*.13,.4,1500,.06) for j in range(5)];shut('c7')
cut_('c8');M_(tu.umaru,s('c8')+.05,1.0,s('c8')+4.75,2,96,fade=.04);[(plop(s('c8')+j*1.05,150,.3),jara(s('c8')+j*1.05,s('c8')+j*1.05+.5,.05)) for j in range(1,5)];[squeak(s('c8')+1.4+j*.8,.35,170,.05) for j in range(4)];rumble(s('c8')+1.0,s('c8')+4.7,.08);boom(s('c8')+4.75,1.3);tap(s('c8')+4.75,1.4,300,.2);jara(s('c8')+4.8,e('c8'),.07);shut('c9');cut_('c10');[thud(v('c10')+1.0+j*.22,.24) for j in range(3)]
cut_('c11');deru(s('c11'),e('c11'),.10);cut_('c12');deru(s('c12'),e('c12'),.12);M_(tu.truck,s('c12')+.02,1.0,v('c13')-.1,3,140);aruku(s('c12')+.1,e('c12'),.35,.08);cut_('c13');cut_('c14');thud(v('c14')+.55,.5);shut('c15');cut_('c16');[koin_(v('c16')-.15+j*.02,.03) for j in range(20)];koin_(v('c16')+.35,.09);slide(v('c16')+1.3,.5,900,300,.06);cut_('c17')
cut_('c18');M_(tu.ginko,s('c18')+.02,.9,v('c19')-.1,2,104);jara(s('c18')+.6,s('c18')+2.6,.07);cut_('c19a','c19');off('c19',v('c20')-.1);thud(v('c19')+.85,.6);cut_('c20');cut_('c21');slide(v('c21')-.1,.5,300,700,.05);thud(v('c21')+.55,.35);shut('c22');cut_('c23');cut_('c24');off('c24',s('ec3')-.02);boom(v('c24')-.05,.45)
# 4 いらない
cut_('d1');M_(tu.umaru,s('d1')+.05,1.0,s('d1')+3.2,2,120,fade=.06);jara(s('d1')+.1,s('d1')+2.9,.10);rumble(s('d1')+.1,s('d1')+2.9,.12);pop(s('d1')+3.22,380,.4);[koin_(s('d1')+3.3+j*.08,.05) for j in range(6)];cut_('d2');cut_('d3');off('d3',s('d4')-.02);boom(v('d3')+1.85,.4)
cut_('d4');M_(tu.yama,s('d4')+.02,1.0,v('d5')-.08,3,152);jara(s('d4'),e('d4'),.07);wind(s('d4'),e('d4'),.06);shut('d5');cut_('d5a');cut_('d5b');M_(tu.yama,s('d5b')+.02,.5,s('d5b')+.6,1,152,fade=.03);slide(s('d5b')+.6,.88,500,1100,.07);boom(s('d5b')+1.5,1.3);tap(s('d5b')+1.5,1.4,900,.12);[koin_(s('d5b')+1.55+j*.11,.07*(1-j*.09)) for j in range(9)];cut_('d5c');koin_(v('d5c')+.6,.03)
cut_('d6');cut_('d7');off('d7',v('d8')-.1);jara(v('d7')-.2,v('d7')+.2,.04);jara(v('d7')+.7,v('d7')+1.3,.06);cut_('d8');cut_('d9');[(thud(s('d9')+.12+j*.385,.26),koin_(s('d9')+.16+j*.385,.05)) for j in range(4)];cut_('d10');boom(v('d10')-.05,.45);cut_('d11');jara(v('d11')+.6,e('d11'),.03);off('d11',v('d12')-.1);cut_('d12');cut_('d13');boom(v('d13')-.05,.35);cut_('d14')
cut_('d15');M_(tu.mise,s('d15')+.02,.8,v('d16')-.1,2,120);[(tap(s('d15')+.1+j*.36,.3,800,.05),koin_(s('d15')+.12+j*.36,.05)) for j in range(6)];cut_('d16');thud(v('d16')+.45,.5);shut('d17');cut_('d18');off('d18',v('d19')-.1);slide(v('d18')+1.3,.9,250,900,.05);[pop(v('d18')+1.35+j*.24,420+j*90,.08) for j in range(4)];cut_('d19');cut_('d20');M_(tu.mise,s('d20')+.02,.8,v('d21')-.1,2,150);jara(s('d20')+.3,e('d20'),.08);cut_('d21');thud(v('d21')-.02,.5);shut('d22')
cut_('d23');cut_('d24');off('d24',v('d25')-.1);[ding(s('d24')+.2+j*.4,(1568,2093,1760,2349)[j%4],.025) for j in range(4)];thud(v('d24')+1.7,.5);cut_('d25')
# 5 うまる
cut_('e1');M_(tu.umaru,s('e1')+.05,1.1,v('e2')-.1,3,132);rumble(s('e1')+.3,s('e1')+3.7,.18);jara(s('e1')+.3,s('e1')+3.6,.05);thud(s('e1')+3.7,.6);cut_('e2');thud(v('e2')+1.25,.5);cut_('e3');cut_('e4');M_(tu.yama,s('e4')+.02,1.0,v('e5')-.1,2,168);jara(s('e4'),e('e4'),.07);wind(s('e4'),e('e4'),.06);[thud(s('e4')+.4+j*.7,.4) for j in range(4)];cut_('e5');off('e5',v('e6')-.1)
cut_('e6');[ding(s('e6')+.2+j*.42,(1568,2093,1760,2349)[j%4],.02) for j in range(5)];jara(v('e6')+.9,v('e6')+2.4,.05);thud(v('e6')+2.05,.5);cut_('e7');cut_('e8');slide(v('e8')+.1,.9,200,520,.05);thud(v('e8')+.55,.5);cut_('e9');off('e9',s('e10')-.02);cut_('e10');M_(tu.umaru,s('e10')+.05,1.1,v('e11')-.08,2,112);jara(s('e10')+.2,s('e10')+3.4,.09);rumble(s('e10')+.2,s('e10')+3.4,.14);shut('e11')
cut_('e12');cut_('e13');off('e13',v('e14')-.1);cut_('e14');whoosh(s('e14'),.6,.10);cut_('e15');M_(tu.truck,s('e15')+.05,.9,s('ec5')-.02,3,150);wind(s('e15')+.3,s('e15')+3.8,.14);jara(s('e15')+.4,s('e15')+3.8,.09);slide(s('e15')+.4,3.3,200,900,.06);pop(s('e15')+3.8,600,.2)
# 6 宇宙
cut_('f1');M_(tu.haru,s('f1')+.05,.8,v('f2')-.1,2,100);aruku(s('f1')+.05,s('f1')+1.2,.36);cut_('f2');cut_('f3');boom(v('f3')-.05,.4);cut_('f4');off('f4',v('f5')-.1);jara(v('f4')+.3,v('f4')+1.6,.03);cut_('f5');cut_('f6');[slide(s('f6')+.2+j*.5,.45,700,1500,.03) for j in range(4)]
cut_('f7');M_(tu.uchu,s('f7')+.05,1.2,v('f8')-.1,2,108);[plop(s('f7')+.02+j*.7,170-j*12,.3+.05*j) for j in range(6)];shut('f8');cut_('f9');squeak(v('f9')+.9,.6,240,.05);thud(v('f9')+1.5,.6);cut_('f10');squeak(v('f10')+1.0,.6,220,.05);thud(v('f10')+1.6,.42);cut_('f11');M_(tu.uchu,s('f11')+.02,1.2,v('f12')-.1,2,96);slide(s('f11')+.2,3.8,300,460,.03);cut_('f12');cut_('f13');off('f13',s('f14')-.02);boom(v('f13')-.05,.4)
cut_('f14');M_(tu.tsubu,s('f14')+.05,1.1,v('f15')-.08,2,104);[plop(s('f14')+.02+j*.38,(150-j*6) if j<4 else 110+j*14,.32) for j in range(12)];slide(s('f14')+1.6,2.8,220,700,.05);shut('f15');cut_('f16');[tap(v('f16')+.1+j*.1,.4,220,.08) for j in range(8)];slide(v('f16')+.4,1.4,500,220,.05);cut_('f17');off('f17',v('f18')-.1);cut_('f18');squeak(v('f18')+1.1,.6,200,.05);thud(v('f18')+1.7,.38)
cut_('f19');boom(v('f19')-.05,.4);cut_('f19a');cut_('f19b');slide(v('f19b')+.2,.5,900,300,.05);boom(v('f19b')+.7,.42);cut_('f19c');off('f19b',v('f19c')-.1);shut('f20');cut_('f21');boom(v('f21')-.05,.55)
# 7 113日目
cut_('g1');M_(tu.ana,s('g1')+.05,1.0,s('g1')+3.7,1,60,fade=.02);hum(s('g1'),s('g1')+1.6,.03,70);plop(s('g1')+1.62,140,.4);rumble(s('g1')+1.7,s('g1')+3.7,.22);slide(s('g1')+1.7,2.0,500,60,.14);wind(s('g1')+1.7,s('g1')+3.68,.16);boom(s('g1')+3.7,1.5);rumble(s('g1')+5.0,e('g1')+.05,.10);M_(tu.ana,s('g1')+5.0,.7,v('g2')-.1,1,60,fade=.6);shut('g2');cut_('g3');off('g3',v('g4')-.1)
cut_('g4');boom(v('g4')+1.0,.32);rumble(s('g4'),e('g8')+.6,.04);cut_('g5');off('g5',v('g6')-.1);cut_('g6');[slide(v('g6')+.2+j*.55,.5,700,300,.03) for j in range(4)];cut_('g7');cut_('g8');boom(v('g8')-.05,.5);cut_('g9');koin_(v('g9')+.5,.07);slide(v('g9')+.55,.75,1500,120,.05);cut_('g10');cut_('g11');[tap(v('g11')+.5+j*.045,.25,1700,.03) for j in range(33)];thud(v('g11')+.12,.3);shut('g12')
cut_('g13');cut_('g14');off('g14',s('g15')-.02);cut_('g15');rumble(s('g15'),s('g15')+.4,.10);thud(s('g15')+.45,1.2);powerdown(s('g15')+.5,1.6,.20);cut_('g16');cut_('g17');boom(v('g17')-.05,.4);shut('g18');cut_('g19');off('g19',s('h0')-.02)
# 8 1日目の 1円
cut_('h0');wind(s('h0'),e('h1'),.05);tori(s('h0')+.8,e('h0'),.014);M_(tu.haru,s('h0')+.4,.5,v('h1')-.1,2,72,fade=.3);cut_('h1');cut_('h2');[tap(s('h2')+.2+j*.45,.35,900,.08) for j in range(3)];pop(s('h2')+2.4,480,.2);koin_(s('h2')+3.05,.16);sparkle(s('h2')+3.1,8,.05);cut_('h3');sparkle(s('h3'),5,.03)
cut_('h4');M_(tu.haru,s('h4')+.02,1.0,v('h5')-.1,2,112);aruku(s('h4'),e('h4'),.37);tori(s('h4'),e('h4'),.014);cut_('h5');cut_('h6');off('h6',v('h7')-.1);cut_('h7');koin_(v('h7')+.2,.10);koin_(v('h7')+.4,.09);koin_(v('h7')+1.45,.16);sparkle(v('h7')+1.5,7,.04);cut_('h8');kane(v('h8')+.6,.05)
cut_('h9');M_(tu.haru,s('h9')+.05,1.1,v('h10')-.08,3,100);whoosh(s('h9')+.2,.5,.08);[(tap(s('h9')+a,.9,2300,.05),tap(s('h9')+a+.04,.6,900,.08)) for a in(1.8,3.0)];[tap(s('h9')+2.1+j*.22,.25,1500,.04) for j in range(3)];shut('h10');cut_('h11');off('h11',v('h12')-.1);cut_('h12');cues['stampT']=e('h12')+.4;thud(e('h12')+.4,1.2);M_(tu.mise,e('h12')+.6,.8,s('m0')-.02,2,132)
# おまけ
cut_('m0');M_(tu.haru,s('m0')+.02,1.0,v('m1')-.1,2,104);[tap(s('m0')+.3+j*.45,.7,2300,.05) for j in range(4)];cut_('m1');kane(v('m1')+.4,.07);cut_('m2');cut_('m3');wind(s('m3'),s('m3')+.6,.07);cut_('m4');M_(tu.bai,s('m4')+.02,1.0,v('m5')-.08,3,172,1);[plop(s('m4')+.62*j,300+j*60,.3) for j in range(1,7)];[pop(s('m4')+.62*j+.04+m*.03,500+m*30,.05) for j in range(2,7) for m in range(min(10,1<<j))];shut('m5');cut_('m6');off('m6',s('fin')-.02)
cut_('fin');M_(tu.owari,s('fin')+.1,1.4,T-.2,5,80,fade=.4,fin=1.8);tori(s('fin')+.3,s('fin')+3.5,.012);[tap(s('fin')+.5+j*.62,.35,2300,.04) for j in range(11)];crickets(s('fin')+5.2,T-1.5,.018);sparkle(s('fin')+6.0,7,.03);pop(s('fin')+8.62,420,.22);[squeak(s('fin')+10.7+a,.14,420,.03) for a in(0,.45)];slide(s('fin')+11.6,.5,600,260,.04)
eyecatch(6,lambda k:tu.hold(b+f'h{k}x',k))
