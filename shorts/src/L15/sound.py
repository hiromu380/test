import sys;sys.path.insert(0,R+'/src/L15');sys.modules.pop('tunes',None);import tunes as tu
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
def tyapu(at,g=.2):plop(at,300,g);pisha(at+.03,g*.4)
def kane(at,g=.10):ding(at,1568,g);ding(at+.09,2093,g*.9)
def moeru(a,z,g=.03):d=z-a;q=tt(d);x=nz(d,60,420)*(.8+.2*np.sin(q*5.1+np.sin(q*2.3)));add(fx,a,x*np.minimum(1,np.minimum(q/.3,(d-q)/.3)),g)   # 太陽の ごうごう
def jyu(at,d=1.2,g=.16):q=tt(d);add(fx,at,nz(d,1800,9000)*np.exp(-q*3/d)*np.minimum(1,q*50),g)   # じゅわー
def koke(at,g=.10):   # コケコッコー
    for o,d,f0,f1 in((0,.16,620,760),(.2,.12,700,760),(.36,.2,760,980),(.6,.75,980,560)):
        q=tt(d);f=f0+(f1-f0)*q/d;ph=2*np.pi*np.cumsum(f)/SR;x=np.sin(ph)+.5*np.sin(2*ph)+.35*np.sin(3*ph)+.2*np.sin(5*ph);add(fx,at+o,x*np.sin(np.pi*np.minimum(1,q/d))**.4*(1+.2*np.sin(2*np.pi*31*q)),g*.5,.1)
def jiri(at,d=.7,g=.05):[ding(at+j*.05,2300+(j%2)*300,g) for j in range(int(d/.05))]   # 目覚まし
def kachi(a,z,d=.5,g=.09):[tap(a+j*d,g*(1 if j%2 else .7),1900,.02) for j in range(int((z-a)/d))]
def furu(a,z,g=.02):[tap(a+j*.055,g,2600,.02) for j in range(int((z-a)/.055))]   # ふるえ
def sya_(a,z,g=.05):  # カーテンの音
    slide(a,z-a,900,1500,g);[tap(a+j*.07,.10,2600,.03) for j in range(int((z-a)/.07))]
# 先出し
moeru(s('o0'),e('o0'),.04);M_(tu.mizu,s('o0')+.02,.8,v('o1')-.08,2,150,fade=.05);slide(s('o0'),1.25,200,420,.06);basya(s('o0')+1.2,.5);boom(s('o0')+1.25,1.0);jyu(s('o0')+1.3,1.0,.10);sparkle(s('o0')+1.5,6,.05);shut('o1');cut_('o2');shut('o3')
cut_('ttl');bgm(s('ttl')+.05,music.sting(b+'st'),.9,cut=s('a0')-.02,fade=.3);[plop(s('ttl')+.12+j*.1,280+j*55,.25) for j in range(4)];thud(s('ttl')+.95,.9)
# 1 朝
tori(s('a0'),e('a3'),.012);M_(tu.asa,s('a0')+.1,.95,v('a1')-.1,3);sparkle(s('a0')+3.1,7,.04);cut_('a1');cut_('a2');pop(s('a2')+.05,420,.12);cut_('a3');[tap(v('a3')+.5,.3,300,.12)];slide(v('a3')+.4,.6,300,200,.03);cut_('a4');jiri(s('a4'),.6,.045);thud(v('a4')+.52,.22);shut('a5');cut_('a6');off('a6',v('a8')-.1);cut_('a7');shut('a8')
cut_('a9');M_(tu.asa,s('a9')+.02,.75,v('a10')-.1,2,112);[tap(s('a9')+j*.22,.35,240,.10) for j in range(3)];[tap(s('a9')+a,.9,1500,.12) for a in(.9,1.5,2.0,2.4,2.8)];cut_('a10');boom(v('a10')-.05,.5);cut_('a11');wind(v('a11')+.9,e('a11')+.2,.09);cut_('a12');slide(v('a12'),1.5,300,900,.03);thud(v('a12')+.92,.26);cut_('a13');off('a13',v('a14')-.1);shut('a14')
# 2 放水
cut_('b1');M_(tu.hosya,s('b1')+.02,.42,s('b2')-.02,1,150,fade=.03);cut_('b2');M_(tu.hosya,s('b2')+.02,.9,v('b3')-.1,4,150,fade=.03);[beep(s('b2')+.1+j*.62,(960,770)[j%2],.6,.028) for j in range(7)];jet(s('b2')+.1,e('b2'),.12);whoosh(s('b2')+1.5,.5,.3);moeru(s('b2')+2.6,e('b3'),.05);cut_('b3');cut_('b4');moeru(s('b4'),e('b4'),.02);off('b4',v('b5')-.1);[tap(v('b4')+.3+j*.05,.10,600+j*30,.04) for j in range(28)];thud(v('b4')+1.02,.3);cut_('b5')
cut_('b6');M_(tu.hosya,s('b6')+.02,.7,v('b7')-.1,3,150,fade=.03);jet(s('b6')+.1,e('b6'),.14);jyu(s('b6')+.6,2.4,.13);cut_('b7');jyu(s('b7'),1.6,.04);cut_('b8');jyu(s('b8'),2.0,.04);boom(v('b8')-.05,.45);shut('b9');cut_('b10');moeru(s('b10'),e('b14') if 0 else e('b11'),.03);whoosh(s('b10')+.35,.7,.35);slide(s('b10')+.4,1.1,300,900,.05);jyu(s('b10')+1.52,.35,.14);cut_('b11');boom(v('b11')-.05,.5);shut('b12');cut_('b13');off('b13',v('b14')-.1);cut_('b14');boom(v('b14')-.05,.35)
# 3 海ぜんぶ
cut_('c0');nami(s('c0'),s('c0')+1.2,.03);M_(tu.tameshi,s('c0')+.05,.8,v('c1')-.1,3,126);jet(s('c0')+.8,s('c0')+3.7,.10);awa(s('c0')+1.0,s('c0')+3.6,.05);slide(s('c0')+.9,2.7,500,140,.06);[pop(s('c0')+3.62,260,.3)];thud(s('c0')+3.7,.4);shut('c1');cut_('c2');[drip(s('c2')+j*.41,.05) for j in range(9)];[tyapu(s('c2')+.3+j*.9,.05) for j in range(4)];cut_('c3');off('c3',v('c4')-.1);poko(v('c3')+.15,.10,520);thud(v('c3')+1.22,.26);cut_('c4');moeru(s('c4'),e('c4'),.02)
cut_('c5');moeru(s('c5'),e('c7'),.02);M_(tu.mizu,s('c5')+.02,.8,s('c5')+2.75,2,120,fade=.04);whoosh(s('c5')+.35,.6,.4);slide(s('c5')+.5,2.2,300,1500,.05);tap(s('c5')+2.85,.4,2600,.05);cut_('c6');cut_('c7');[tap(v('c7')+.1+j*.09,.10,2400,.03) for j in range(6)];cut_('c8');off('c8',v('c9')-.1);squeak(s('c8')+.15,.4,300,.05);thud(v('c8')+1.32,.3);shut('c9')
cut_('c10');off('c10',v('c11')-.1);moeru(s('c10'),e('c11'),.02);tap(v('c10')+1.62,1.0,1100,.12);tap(v('c10')+1.8,1.0,1000,.12);cut_('c11');cut_('c12');off('c12',v('c13')-.1);glass(v('c12')+.98,.07) if 'glass' in globals() else ding(v('c12')+.98,2637,.05);slide(v('c12')+1.5,.6,600,200,.03);cut_('c13');cut_('c14');off('c14',s('c16')-.02);[tap(s('c14')+.3+j*.55,.45,140,.13) for j in range(7)];cut_('c15');whoosh(v('c15')+.45,.6,.08);boom(v('c15')+1.08,.25);sparkle(v('c15')+1.1,7,.02)
cut_('c16');moeru(s('c16'),e('c16'),.05);M_(tu.mizu,s('c16')+.02,1.0,v('c17')-.08,2,132,fade=.04);[ding(s('c16')+.2+j*.22,(1568,2093,1760,2349)[j%4],.045) for j in range(17)];cut_('c17');boom(v('c17')-.05,.5);[tap(s('c17')+j*.35,.4,170,.07) for j in range(int((e('c18')-s('c17'))/.35))];cut_('c18');M_(tu.oshi,s('c18')+.02,.34,s('c19')-.02,2,171)
cut_('c19');cut_('c20');jet(s('c20')+.1,s('c20')+1.4,.10);M_(tu.tameshi,s('c20')+.02,.7,s('ec3')-.02,2,132);awa(s('c20')+.2,s('c20')+1.4,.06);[(slide(s('c20')+1.1+d,.5,400,800,.04),tyapu(s('c20')+1.1+d,.2),tyapu(s('c20')+2.2+d,.25)) for d in(0,.35,.6)]
# 4 太陽と同じ大きさの水
shut('d1');cut_('d2');rumble(s('d2'),e('d2')+.2,.05);[squeak(s('d2')+.2+j*.5,.3,240,.03) for j in range(5)];cut_('d3');M_(tu.mizu,s('d3')+.02,.95,v('d4')-.08,3,100,fade=.1);rumble(s('d3'),s('d3')+1.7,.14);thud(s('d3')+1.6,.9);[tap(s('d3')+1.85+j*.3,.8,500,.1) for j in range(2)];shut('d4')
cut_('d5');M_(tu.mizu,s('d5')+.02,1.3,s('d5')+4.3,4,112,fade=.5);rumble(s('d5')+.2,s('d5')+4.2,.24);slide(s('d5')+.2,2.0,120,300,.08);basya(s('d5')+1.95,1.0,2.0);boom(s('d5')+2.0,1.2);jyu(s('d5')+2.0,3.4,.22);cut_('d6');wind(s('d6'),e('d6'),.03);cut_('d7');rumble(s('d7'),e('d7'),.14);slide(s('d7')+.1,2.1,200,1500,.07);sparkle(s('d7')+1.2,12,.06);boom(s('d7')+1.3,1.0);shut('d8');cut_('d9');moeru(s('d9'),e('d9'),.03);off('d9',v('d10')-.1);shut('d10')
cut_('d11');off('d11',v('d12')-.1);[poko(v('d11')+a,.11,f) for a,f in((.25,420),(.35,480))];[tap(v('d11')+a+j*.08,.10,2400,.03) for a in(1.3,1.65) for j in range(4)];cut_('d12');cut_('d13');[poko(s('d13')+.2+j*.29,.07,300+(j%5)*40) for j in range(9)];boom(v('d13')-.05,.5);thud(v('d13')+.52,.25);shut('d14');cut_('d15');off('d15',s('d16b')-.02);[tap(s('d15')+.2+j*.36,.5,130,.12) for j in range(9)];cut_('d16');[plop(v('d16')+j*.2,300+j*60,.10) for j in range(6)];thud(v('d16')+1.22,.3)
cut_('d16b');M_(tu.asa,s('d16b')+.02,.8,v('d16c')-.1,2,132);[tyapu(s('d16b')+1.3+j*.36,.13) for j in range(7)];slide(s('d16b')+.8,2.4,700,200,.04);shut('d16c');cut_('d17');M_(tu.asa,s('d17')+.02,.8,v('d18')-.08,2,132);tap(s('d17')+.4,.5,300,.15);[tap(s('d17')+1.8+j*.5,.3,260,.12) for j in range(5)];shut('d18');shut('d19');kane(v('d19')+.75,.05);cut_('d20');M_(tu.tameshi,s('d20')+.02,.6,v('d21')-.1,2,100);jyu(s('d20')+1.6,1.5,.05);[drip(s('d20')+1.4+j*.28,.06) for j in range(6)];cut_('d21');[drip(s('d21')+j*.3,.05) for j in range(5)]
# 5 軽くする
cut_('e1');off('e1',v('e2')-.1);cut_('e2');kane(v('e2')+.62,.05);shut('e3');cut_('e4');kane(s('e4')+.02,.06);cut_('e5');M_(tu.otama,s('e5')+.02,1.0,v('e6')-.1,3,116);moeru(s('e5'),e('e5'),.025);[(slide(s('e5')+.35+j*1.613,.35,240,520,.09),jyu(s('e5')+.6+j*1.613,.4,.08),poko(s('e5')+1.45+j*1.613,.4,240)) for j in range(3)];cut_('e6');cut_('e7');M_(tu.aka,s('e7')+.02,.42,v('e8')-.1,2,84);cut_('e8');thud(v('e8')+.82,.26);cut_('e9');off('e9',v('e10')-.1)
cut_('e10');slide(s('e10'),.7,700,200,.06);cut_('e11');M_(tu.aka,s('e11')-.3,.42,v('e13')-.1,2);cut_('e12');cut_('e13');off('e13',v('e15')-.1);cut_('e14');thud(v('e14')+.42,.26);shut('e15');cut_('e16');rumble(s('e16')+.4,e('e21')+.2,.10);[tap(s('e16')+.5+j*.13,.25,1200,.05) for j in range(22)];M_(tu.kurai,s('e16')+.1,.9,v('e21')-.1,2,84);cut_('e21');cut_('e22');whoosh(s('e22'),1.2,.12);boom(v('e22')-.05,.5);shut('e23')
cut_('e24');off('e24',v('e25')-.1);[whoosh(s('e24')+.2+j*.8,.5,.06) for j in range(3)];pop(s('e24')+2.76,500,.16);slide(s('e24')+2.76,.8,500,1300,.04);cut_('e25');cut_('e25b');boom(v('e25b')-.05,.5);cut_('e26');M_(tu.tobu,s('e26')+.02,1.0,v('e26b')-.08,5,144,fade=.05);[whoosh(s('e26')+a,.8,.35) for a in(1.4,2.6,3.4)];wind(s('e26'),e('e26'),.05);rumble(s('e26')+3.6,e('e26')+1,.10);cut_('e26b');M_(tu.tobu,s('e26b')+.02,.38,v('e26c')-.1,2,144);cut_('e26c');cut_('e26d');wind(s('e26c'),e('e26d'),.02);boom(v('e26d')-.05,.45);shut('e27')
# 6 中だけ
cut_('f1');off('f1',s('f2')-.02);cut_('f2');moeru(s('f2'),s('f2')+2.7,.05);[ding(s('f2')+.1+j*.2,(1568,2093,1760,2349)[j%4],.03) for j in range(13)];M_(tu.tameshi,s('f2')+.02,.7,s('f2')+2.68,2,132,fade=.02);whoosh(s('f2')+.7,.7,.2);boom(s('f2')+2.7,1.0);tap(s('f2')+2.7,1.3,600,.15);cut_('f3');cut_('f4');M_(tu.matsu,s('f4')+.3,.6,v('f5')-.1,1);cut_('f5');cut_('f6');off('f6',v('f7')-.1);moeru(s('f6'),e('f6'),.02);poko(v('f6')+.52,.12);cut_('f7');cut_('f8');thud(v('f8')+.12,.24);boom(v('f8')-.05,.4);cut_('f9')
# 7 ぱっと
shut('g1');cut_('g2');cut_('g3');moeru(s('g3'),s('g3')+1.5,.05);slide(s('g3')+1.0,.45,300,700,.06);pop(s('g3')+1.5,700,.7);tap(s('g3')+1.5,1.2,1600,.1);cut_('g4');tori(s('g4'),e('g4'),.014);M_(tu.asa,s('g4')+.05,.7,v('g5')-.1,1,104);shut('g5');cut_('g6');off('g6',v('g7')-.1);[ding(v('g6')+j*.42,1760+j*90,.025) for j in range(7)];thud(v('g6')+.72,.26);cut_('g7');cut_('g8');boom(v('g8')-.05,.5);cut_('g9')
cut_('g10');M_(tu.matsu,s('g10')+.02,1.0,v('g10b')-.1,5,112);[squeak(s('g10')+3.0+j*.98,.25,360,.03) for j in range(3)];[tap(s('g10')+5.8+j*.449,.35,240,.10) for j in range(6)];cut_('g10b');kachi(s('g10b'),e('g10c'),.5,.05);cut_('g10c');cut_('g10d');M_(tu.matsu,s('g10d')+.02,1.0,v('g11')-.1,4,136);[tap(s('g10d')+.3+j*.628,.6,200,.14) for j in range(4)];thud(s('g10d')+2.72,.5);cut_('g11');[tap(v('g11')+a,.35,500,.05) for a in(0,.75,1.45)]
cut_('g12');tori(s('g12'),s('g12')+1.0,.014);boom(s('g12')+1.1,1.1);tap(s('g12')+1.1,1.4,500,.18);rumble(s('g12')+1.12,s('g12')+1.7,.05);shut('g13');cut_('g13b');pop(s('g13b')+.35,600,.14);cut_('g13c');off('g13c',s('g13d')-.02);slide(v('g13c')+.6,.6,400,700,.03);slide(v('g13c')+1.3,.4,700,400,.03);cut_('g13d');M_(tu.hosi,s('g13d')-.35,.55,s('g14')-.02,3,72);sparkle(s('g13d')+.2,8,.03);cut_('g13e');cut_('g14');M_(tu.owari,s('g14')+.02,.36,v('g14')+1.6,1,80)
cut_('g15');M_(tu.kurai,s('g15')+.1,1.3,v('g16')-.1,2);wind(s('g15')+1.2,e('g15'),.09);[ding(s('g15')+2.6+j*.42,2637+(j*313)%700,.03) for j in range(7)];furu(s('g15')+4.2,e('g15'),.035);cut_('g16');furu(s('g16'),e('g16'),.018);wind(s('g16'),e('g18'),.03);cut_('g17');off('g17',v('g19')-.1);slide(v('g17')+.2,1.3,700,420,.04);thud(v('g17')+.72,.22);cut_('g18');slide(v('g18'),1.4,420,140,.05);thud(v('g18')+.92,.22);shut('g19');furu(s('g19'),e('g19'),.02)
cut_('g20');wind(s('g20'),e('g20b'),.04);furu(s('g20'),e('g20'),.02);cut_('g20b');boom(v('g20b')-.05,.45);cut_('g21');M_(tu.kurai,s('g21')+.02,1.0,v('g22')-.1,2,84);wind(s('g21'),e('g22'),.05);[thud(s('g21')+.63+j*.625,.45) for j in range(4)];furu(s('g21')+3.2,e('g21'),.035);cut_('g22');cut_('g23');pop(s('g23')+.12,420,.3);sparkle(s('g23')+.3,8,.05);moeru(s('g23'),e('g23'),.03);cut_('g24');kachi(s('g24')+.3,e('g24'),.5,.11);cut_('g25');boom(v('g25')-.05,.4);cut_('g26');shut('g27');furu(s('g27'),e('g27'),.02)
# 8 カーテン
cut_('j1');tori(s('j1'),e('j2'),.010);off('j1',v('j3')-.1);cut_('j2');shut('j3');cut_('j4');off('j4',v('j5')-.1);sya_(v('j4')+.55,v('j4')+1.0,.04);thud(v('j4')+1.72,.26);shut('j5');cut_('j6');M_(tu.mizu,s('j6')+.02,1.0,v('j7')-.1,3,92,fade=.1);moeru(s('j6'),s('j6')+3.4,.03);sya_(s('j6')+1.5,s('j6')+4.2,.10);boom(s('j6')+4.2,1.0);thud(s('j6')+4.65,.6);cut_('j7');M_(tu.owari,s('j7')+.02,.36,e('j7')+.6,1,76)
cut_('j8');crickets(s('j8'),e('j10'),.02);kachi(s('j8')+.2,s('j8')+2.0,.5,.10);[squeak(s('j8')+2.1+a,.12,700+a*300,.05) for a in(0,.2)];cut_('j9');off('j9',v('j11')-.1);cut_('j10');[pop(v('j10')+.3+j*.25,460+j*90,.08) for j in range(2)];shut('j11');cut_('j11b');sya_(s('j11b')+.1,s('j11b')+1.0,.10);tori(s('j11b')+1,e('j11b'),.02);M_(tu.hosya,s('j11b')+1.0,.55,v('j12')-.1,2,132,fade=.1);koke(s('j11b')+1.25,.26);cut_('j12');off('j12',s('j13')-.02);thud(v('j12')+.82,.26)
cut_('j13');M_(tu.asa,s('j13')+.05,.9,s('j13')+3.7,2,100,fade=.1);whoosh(s('j13')+.3,.8,.15);sya_(s('j13')+2.2,s('j13')+3.6,.12);tap(s('j13')+3.62,.8,600,.12);cut_('j14');cut_('j15');boom(v('j15')-.05,.45)
# 9 夜
cut_('k0');cut_('k1');kachi(s('k1'),e('k2')+.3,.5,.13);M_(tu.kurai,s('k1')+.4,.55,v('k2')-.1,2,80);[tap(s('k1')+a,.3,260,.14) for a in(2.0,3.7)];cut_('k2');cut_('k3');off('k3',s('k4')-.02);cut_('k4');[tap(s('k4')+.2+j*.35,.35,220,.10) for j in range(4)];sya_(s('k4')+1.7,s('k4')+2.4,.12);M_(tu.hosi,s('k4')+2.3,.8,v('k5')-.08,2,76,fade=.2);sparkle(s('k4')+2.5,7,.04);shut('k5');cut_('k6');off('k6',v('k7')-.1);slide(v('k6')+.3,2.3,520,200,.04);shut('k7');shut('k8')
cut_('k9');cues['stampT']=e('k9')+.4;thud(e('k9')+.4,1.2);M_(tu.asa,e('k9')+.6,.7,s('m0')-.02,2,100)
cut_('m0');crickets(s('m0'),e('m3')+.4,.02);M_(tu.owari,s('m0')+.05,.8,v('m1')-.1,2,76);cut_('m1');cut_('m2');off('m2',v('m3')-.1);thud(v('m2')+.52,.22);cut_('m3')
cut_('fin');M_(tu.owari,s('fin')+.1,1.5,T-.2,5,80,fade=.4,fin=1.6);crickets(s('fin'),s('fin')+3.5,.02);tori(s('fin')+5.2,s('fin')+9.6,.014);sparkle(s('fin')+7.2,7,.035);tap(s('fin')+9.0,.3,300,.1);sya_(s('fin')+9.5,s('fin')+10.6,.10)
eyecatch(6,lambda k:tu.hold(b+f'h{k}x',k))
