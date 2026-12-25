import sys;sys.path.insert(0,R+'/src/L06');sys.modules.pop('tunes',None);import tunes as tu
exec(open(R+'/src/long/sfx.py').read())
_c=[0]
def bk():_c[0]+=1;return f'{b}{_c[0]:02d}'
def M_(f,at,g,cut,*a,fade=.2,fin=0,**k):bgm(at,f(bk(),*a,**k),g,cut=cut,fade=fade,fin=fin)
of=music.office(b+'of');off=lambda k,to,g=.42:bgm(v(k)-.1,of,g,cut=to,fade=.08)
def tick(a,z,g=.22):   # 時計の音。時間が動いているときだけ鳴る
    q=a;i=0
    while q<z:tap(q,g*(1 if i%2 else .75),1500 if i%2 else 1150,-.35);q+=.5;i+=1
def stopS(at):thud(at,1.0);powerdown(at,.7,.22)      # 時間が止まる音
bubS=lambda at:(plop(at,420,.35),ding(at+.05,1318,.05))
# 先出し
M_(tu.alone,.1,.9,v('o2')-.2,2,fade=.3);cut_('o2');hei('o2');cut_('o3');boom(v('o3')-.05,.8);cut_('o4');whoosh(s('o4')+.1,1.6,.5);[tap(s('o4')+.2+q*.12,.22,900+q*20) for q in range(int((s('ttl')-s('o4')-.4)/.12))]
cut_('ttl');bgm(s('ttl')+.1,music.sting(b+'st'),.9,cut=s('a0')-.02,fade=.3);thud(s('ttl')+1.2,1.0);wind(s('ttl')+.1,s('a0'),.08)
# 1 夕方
M_(tu.eve,s('a0')+.1,.75,v('a1')-.15,2,fade=.2);cut_('a1');M_(tu.eve,v('a1')-.1,.40,v('a3')-.1,6,fade=.1);tick(s('a1')+.2,v('a3')-.1,.16);cut_('a3');boom(v('a3')-.05,.8);cut_('a4');M_(tu.eve,v('a4')-.1,.36,s('a5'),4,-5);scrib(s('a4')+.1,s('a4')+.4)
cut_('a5');ring(s('a5')+.1);ring(s('a5')+.95);tap(v('a5')-.12,.6,220,.2);off('a5',v('a6')-.05,.5);cut_('a6');boom(v('a6')-.05,.9);cut_('a7');off('a7',v('a8')-.05,.38);cut_('a8');boom(v('a8')-.05,.8);cut_('a9');off('a9',s('a10'),.38)
cut_('a10');M_(tu.run,s('a10')+.1,.42,m['p1']+.02,int((m['p1']-s('a10'))*168/240)+1);cut_('a11');[wind(v('a11')+j*.55,v('a11')+.4+j*.55,.12) for j in range(2)];cut_('a12');tick(s('a10')+.2,m['p1'],.2);stopS(m['p1'])
cut_('a14');off('a14',v('a15')-.05,.36);cut_('a15');pop(v('a15')-.05,300);cut_('a16');ding(v('a16')+.45,1568,.09);thud(v('a16')+.45,.5);cut_('a17');boom(v('a17')-.05,1.0);cut_('a18');hei('a18');cut_('a19');boom(v('a19')-.05,.8)
# 2 わたし以外（曲も止まる）
stopS(s('b0')+.1);[pop(v(k)-.1,300,.10) for k in('b1','b3')];slide(v('b2')+.2,.5,900,700,.04)
cut_('b4');[pop(v('b4')+.3,500),pop(m['b4b']+.3,440)];hei('b4');off('b6',e('b6')+.5,.34);cut_('b6');boom(v('b7')-.05,.6);cut_('b8');M_(tu.run,v('b8')-.1,.32,s('b9')+.4,2);sparkle(s('b9')+.5,9,.06);whoosh(s('b9')+.4,1.6,.4)
M_(tu.toy,s('b9')+1.6,.42,v('b10')-.1,2);cut_('b10');boom(v('b10')-.05,.9);cut_('b11');pop(v('b11')-.08,320);cut_('b12');boom(v('b12')-.05,.6);[creak(v('b12')+j*.42,.28,.22) for j in range(3)]
cut_('b13');off('b13',v('b15')-.05,.36);[pop(m['b13b']+j*.07,360+j*24,.07) for j in range(8)];cut_('b14');thud(s('b14')+.1,.9);cut_('b15');boom(v('b15')-.05,.8);cut_('b16');bubS(e('b16')-.3);cut_('b17');boom(v('b17')-.05,.8);bgm(v('b17')-.05,music.tag(b+'tg'),.6,cut=s('ec2'),fade=.03);[tap(s('b17')+.26+j*.52,.4,180) for j in range(3)]
# 3 止まった町
M_(tu.toy,s('c0')+.05,.75,v('c1')-.1,3);steps(s('c0')+.2,s('c0')+3.7,.48,.3,170);cut_('c1');M_(tu.toy,v('c1')-.1,.38,v('c3')-.1,3);cut_('c2');thud(s('c2')+.02,.4);off('c3',s('c3p')-.05,.36);cut_('c3');hei('c3')
cut_('c3p');M_(tu.toy,s('c3p')+.1,.42,v('c3q')-.05,3,2);cut_('c3q');tap(v('c3q')+.06,1.0,900,.2);boom(v('c3q'),.4);M_(tu.play,v('c3q')+.1,.38,s('c4'),2)
cut_('c4');M_(tu.toy,s('c4')+.1,.42,v('c5')-.05,3,2);cut_('c5');thud(v('c5')+.45,.9);squeak(v('c5')+.52,.3,1400,.06);cut_('c6');off('c6',v('c7')-.2,.36);[creak(m['c6b']+j*.5,.35,.2) for j in range(4)];cut_('c7');sparkle(e('c7')+.05,5,.05)
cut_('c8');M_(tu.toy,s('c8')+.05,.7,v('c9')-.05,4,3);[tap(s('c8')+.3+j*1.35+1.15,.6,240) for j in range(2)];cut_('c9');boom(v('c9')-.05,.8);sparkle(v('c9'),6,.06)
cut_('c10');d=(E_('c10')-s('c10')-.1)/4 if 'E_' in globals() else (nx('c10')-s('c10')-.1)/4;[tap(s('c10')+.1+(j+.9)*d,.45,300+j*50) for j in range(4)];M_(tu.toy,s('c10')+.1,.40,s('c11'),3,5)
cut_('c11');M_(tu.grand,s('c11')+.05,.95,v('c14')-.1,12,fade=.4);d=(nx('c11')-s('c11')-1.2)/8;[tap(s('c11')+.2+(j+.9)*d,.4,300+j*40) for j in range(8)];wind(s('c11')+1.,s('c14'),.09)
cut_('c14');boom(v('c14')-.05,1.);bgm(v('c14')-.05,music.tag(b+'t2'),.6,cut=nx('c14'),fade=.03)
# 4 あそびほうだい
M_(tu.play,s('d1')+.05,.55,v('d2')-.35,4);cut_('d2');tap(s('d2')+.12,1.0,2400,.2);tap(s('d2')+.14,.6,3100,.2);boom(v('d2')-.05,.5);cut_('d3');off('d3',v('d4')-.05,.38);hei('d3');cut_('d4');boom(v('d4')-.05,.8);cut_('d5');bubS(v('d5')+.4)
cut_('d6');M_(tu.play,s('d6')+.02,.8,s('d7'),5,2);[(crunch(s('d6')+.75+j*.85,3,.16,.5),pop(s('d6')+.25+j*.85,420+j*70)) for j in range(3)];cut_('d7');tap(v('d7')+.9,.7,500);M_(tu.play,v('d7')-.1,.32,v('d8')-.3,3,-3);cut_('d8');thud(s('d8')+.05,.5);cut_('d9');off('d9',s('d10'),.36);hei('d9');[beep(s('d9')+.3+j*.3,900+j*120,.09,.06) for j in range(3)];thud(v('d9')+.4,.5)
cut_('d10');[wind(v('d10')+j*.8,v('d10')+j*.8+.6,.10) for j in range(2)];cut_('d11');hei('d11');off('d11',v('d12')-.15,.36);steps(m['d11b']-.1,m['d11b']+1.1,.2,.35,170);cut_('d12');wind(v('d12')-.05,e('d12')+.2,.25);bubS(v('d12')-.1);M_(tu.play,v('d12')+.3,.36,s('d13'),2)
cut_('d13');M_(tu.lull,s('d13')+.1,.6,v('d14')-.5,3);cut_('d14');slide(s('d14')+.1,.5,900,1900,.05);cut_('d15');hei('d15');thud(v('d15')-.05,.5);cut_('d16');boom(v('d16')-.05,.8);cut_('d17');hei('d17');thud(v('d17')-.05,.6);[thud(v('d17')+.7+j*.18,.25) for j in range(3)]
# 5 夜をさがしに
boom(v('n1')-.05,.7);cut_('n2');M_(tu.toy,s('n2')+.1,.40,v('n4')-.1,4,-2);hei('n2');pop(v('n2')+.6,520);cut_('n3','n4');off('n4',v('n5')-.1,.38);pen(v('n4'),1.);pop(v('n4')+.35,420);pop(m['n4b'],480);steps(m['n4b'],e('n4'),.34,.22,190);hei('n4');cut_('n5');boom(v('n5')-.05,.9)
cut_('n6');M_(tu.sea,s('n6')+.02,.85,v('n7')-.2,3);steps(s('n6')+.1,s('n7')-.1,.48,.28,170);tap(s('n6')+1.2,.5,300);tap(s('n6')+2.4,.5,300);cut_('n7');cut_('n8');hei('n8');off('n8',v('n9')-.4,.36);cut_('n9');tap(v('n9')-.2,.7,260);boom(v('n9')-.05,.8);sparkle(v('n9'),6,.05)
M_(tu.sea,s('n10')+.02,1.0,v('n11')-.1,4);steps(s('n10')+.2,s('n11')-.1,.48,.2,210);cut_('n11');boom(v('n11')-.05,.8);cut_('n12');boom(v('n12')-.05,.5);slide(v('n12'),1.4,1100,260,.10);plop(v('n12')+1.5,300,.5);M_(tu.sea,v('n12')+1.6,.6,s('n13'),1)
M_(tu.sea,s('n13')+.02,1.0,v('n15')-.1,8,-2,fade=.5);steps(s('n13')+.2,s('n14')-.1,.48,.2,210);cut_('n15');off('n15',s('n16')-.1,.36);hei('n15');cut_('n16');M_(tu.lull,s('n16')+.05,1.0,s('n20')-.1,10,fade=.5);sparkle(s('n16')+.2,8,.05,2093)
cut_('n20');M_(tu.toy,s('n20')+.1,.42,v('n21')-.2,2);squeak(v('n20'),.3,900,.03);cut_('n21','n22');cut_('n23');off('n23',v('n24')-.1,.36);hei('n23');pen(v('n23')+.1,1.2);pop(v('n23')+.7,420);thud(m['n23b']+.5,.5);cut_('n24');boom(v('n24')-.05,.9)
# 6 200日目
M_(tu.alone,s('e0')+.1,1.0,v('e2')-.1,3);steps(s('e0')+.2,s('e0')+3.1,.48,.28,170);cut_('e1');pop(v('e1')-.05,320);cut_('e2');hei('e2');off('e2',v('e3')-.05,.36);thud(v('e2')-.05,.6);cut_('e3');boom(v('e3')-.05,.7);cut_('e4');off('e4',e('e4')+.4,.36);pop(v('e4')+.3,420);slide(m['e4b'],1.,500,900,.05);pop(m['e4b']+.3,480)
cut_('e5');cut_('e6');hei('e6');M_(tu.alone,s('e6')+.1,.5,v('e7')-.1,2,-3);[tap(v('e6')+.2+j*.6,.4,420) for j in range(2)];cut_('e7');boom(v('e7')-.05,1.)
cut_('e7a');M_(tu.toy,s('e7a')+.1,.40,v('e7c')-.1,6,-3);thud(s('e7a')+.15,.4);cut_('e7b');cut_('e7c');hei('e7c');off('e7c',e('e7c')+.5,.36);pen(v('e7c'),.6);pop(v('e7c')+.4,420);cut_('e7e');boom(v('e7e')-.05,.9)
cut_('e7p');M_(tu.play,v('e7p')-.1,.38,s('e7q'),3);cut_('e7q');M_(tu.play,s('e7q')+.02,.7,v('e7r')-.05,4,3)
for j in range(4):
    q=s('e7q')+j*1.25;pop(q+.03,420+j*60);whoosh(q+.15,.4,.3)
    if j<3:thud(q+.92,.55)
whoosh(s('e7q')+4.0,.7,.45);cut_('e7r');boom(v('e7r')-.05,1.);bgm(v('e7r')-.05,music.tag(b+'t3'),.6,cut=v('e7s')-.05,fade=.05);cut_('e7s');boom(v('e7s')-.05,.4)
cut_('e8');M_(tu.alone,s('e8')+.1,1.0,s('ec6')-.1,9,fade=.6)
# 7 365日目
M_(tu.alone,s('f0')+.1,1.0,v('f2')-.1,5,2,fade=.5);cut_('f2');wind(v('f2')-.05,e('f2')+.1,.22);cut_('f3','f4');hei('f4');cut_('f5');M_(tu.alone,s('f5')+.1,.8,v('f6')-.1,2,2);cut_('f6');hei('f6');cut_('f7','f8');hei('f8');off('f8',s('f9'),.36);pop(v('f8')+.5,420);cut_('f9');creak(e('f9')-.5,.6,.3)
q=s('f10');cut_('f10');M_(tu.slow,q+.05,1.3,s('f12')-.05,fade=.4);rumble(q+.2,q+5.8,.25);[tap(q+2*j,.35,200) for j in(1,2)];cut_('f11')
cut_('f12');M_(tu.run,s('f12')+.02,.6,s('f13')+.05,2);steps(s('f12')+.05,s('f13'),.16,.4,170);boom(s('f13')+.08,1.4);thud(s('f13')+.1,1.2);wind(s('f13')+.1,s('f13')+2.3,.4);rumble(s('f13')+.1,s('f13')+1.6,.6);cut_('f14');boom(v('f14')-.05,.8)
cut_('f15');off('f15',v('f16')-.05,.36);hei('f15');pop(v('f15')+1.,450);jetq=m['f15b'];whoosh(jetq-.1,1.,.5);pop(jetq+.4,480);cut_('f16');boom(v('f16')-.05,.8);cut_('f17');off('f17',e('f17')+.2,.36);cut_('f18');boom(v('f18')-.05,1.)
# 8 動かす
M_(tu.alone,s('g1')+.05,.7,v('g4')-.2,5,fade=.4);cut_('g2');hei('g2');cut_('g3');cut_('g4');thud(m['p2'],1.1);powerup(m['p2'],.8,.25)
cut_('g5');wind(v('g5')+.45,v('g5')+1.7,.12);thud(v('g5')+.35,1.1);tick(e('g5')+.5,v('g9')-.1,.2);cut_('g6');M_(tu.eve,v('g6')-.1,.38,v('g9')-.1,6,fade=.1);cut_('g8');cut_('g9');boom(v('g9')-.05,.8);tap(v('g9')+.1,.6,200);M_(tu.eve,e('g9')+.05,.42,v('g12')-.3,8,2,fade=.1);tick(e('g9')+.3,v('g12')-.3,.14);cut_('g11','g12');cut_('g12b')
q=s('g13');cut_('g13');M_(tu.grand,q+.05,1.05,v('g15')-.1,10,fade=.3);[tap(q+.78+j*.25,.6-.12*j,260) for j in range(3)];tap(q+1.85,.4,300);tap(q+3.7,.4,300);[bark(q+2.3+j*.45,.35) for j in range(2)];wind(q,s('g15'),.10);cut_('g15');boom(v('g15')-.05,.6);cut_('g16');M_(tu.eve,s('g16')+.05,.34,e('g16')+.1,2);hei('g16')
cut_('g18');thud(m['stamp0'],.0001);cues['stampT']=e('g18')+.25;thud(e('g18')+.25,1.1);cut_('g19');boom(v('g19')-.05,1.)
# 9 つぎの日
M_(tu.play,s('h0')+.05,.7,v('h0p')-.1,3);M_(tu.play,v('h0p')-.1,.36,s('h0q'),2);cut_('h0p');whoosh(s('h0q')+.2,.5,.35);whoosh(s('h0q')+.8,.7,.45);[tap(v('h0r')+j*.17,.35,1300+(j%2)*200,.3) for j in range(9)];sparkle(s('h0r'),7,.06);bgm(s('h0r'),music.tag(b+'t4'),.5,cut=v('h0s')-.05,fade=.05);cut_('h0s');M_(tu.play,v('h0s')-.1,.32,v('h0t')-.1,2,2);cut_('h0t');sparkle(v('h0t'),6,.05)
cut_('h1');M_(tu.eve,s('h1')+.1,.40,v('h6')-.15,12);tick(s('h1')+.2,v('h6')-.2,.13);hei('h2');cut_('h3','h4');cut_('h6');boom(v('h6')-.05,.9)
M_(tu.grand,s('fin')+.15,1.05,T-.3,8,fade=.5,fin=2.4);crickets(s('fin')+3,T-.6,.010);steps(s('fin')+.3,s('fin')+7.5,.48,.12,170);[pop(s('fin')+3+j*.55,500+60*j,.05) for j in range(6)]
eyecatch(8,lambda k:tu.hold(b+f'h{k}x',k))
