import sys;sys.path.insert(0,R+'/src/L04');sys.modules.pop('tunes',None);import tunes as tu
exec(open(R+'/src/long/sfx.py').read())
_c=[0]
def bk():_c[0]+=1;return f'{b}{_c[0]:02d}'
def M_(f,at,g,cut,*a,fade=.2,fin=0,**k):bgm(at,f(bk(),*a,**k),g,cut=cut,fade=fade,fin=fin)
of=music.office(b+'of');off=lambda k,to,g=.42:bgm(v(k)-.1,of,g,cut=to,fade=.08)
# 先出し（まっくら）
M_(tu.blind,.1,.8,v('o2')-.1,v('o2'),fade=.4);boom(v('o2')-.05,.6);cut_('o4');whoosh(s('o4'),1.1,.5);whoosh(s('o4')+1.1,1.,.35)
for q in np.arange(s('o4')+.2,s('ttl')-.1,.22):tap(q,.2,700)
cut_('ttl');bgm(s('ttl')+.2,music.sting(b+'st'),.9,cut=s('a1')-.05,fade=.3)
for j in range(7):tap(s('ttl')+.36+j*.12,.55-.05*j,150+j*70,-.4+j*.13)
powerdown(s('ttl')+1.9,1.0,.12)
# 1 星が3こ
hum(s('a1'),TMF:=m['frz'],.012);cut_('a1');M_(tu.town,s('a1')+.1,.72,v('a2')-.1,8,fade=.4,fin=.3);boom(v('a2')+.5,.4)
for k in range(3):ding(v('a2')+.55+k*.3,1568+k*200,.08)
cut_('a3');ring(s('a3')+.1);ring(s('a3')+.95);tap(v('a3')-.12,.6,220,.2);off('a3',v('a4')-.05,.5);cut_('a4','a5','a6','a7');M_(tu.town,v('a5')-.1,.42,v('a8')-.1,8,2)
pop(v('a5')+.2);whoosh(v('a7')+.3,.8,.3);sparkle(m['a7b'],5,.05)
cut_('a8');sparkle(v('a8'),8,.06);boom(m['a8b']-.05,.8);cut_('a9');M_(tu.allof,v('a9')+.35,.6,m['frz'],max(1,m['frz']-v('a9')),fade=.02);cut_('a10');powerdown(m['frz']-.02,.55,.3)
pop(v('a11')-.1,300);hum(v('a12')-.05,s('b0')+3.4,.012);powerup(v('a12')-.1,.5,.14);cut_('a13');boom(v('a13')-.05,.6)
cut_('a14','a15','a16','a17');off('a14',v('a15')-.05);pop(v('a14')+.4);slide(v('a14')+.9,.5,500,1500,.06);boom(v('a15')-.05,.6);M_(tu.town,v('a16')-.1,.42,v('a18')-.1,8);hei('a16');pop(v('a17')+.4)
cut_('a18','a19');M_(tu.soft,v('a18')-.1,.55,s('a20')+.1,4,fade=.3);cut_('a20');creak(s('a20')+.1,.5,.2);thud(s('a20')+.45,.5)
cut_('a21');bgm(v('a21')-1.2,music.heist(b+'he',5,4),.55,cut=e('a21')+.03,fade=.03)
thud(e('a21')+.06,1.1);tap(e('a21')+.02,.9,300)
for k in range(9):thud(s('b0')+.35+k*(2.95/9)+.16,.95-.03*k);tap(s('b0')+.35+k*(2.95/9)+.16,.5,420-k*25,-.6+k*.15)
powerdown(s('b0')+3.1,1.6,.32)
# 2 1秒後
crickets(s('b1')+.3,s('b13')-.1,.012);cut_('b2');pop(v('b2')+.6,260,.12);cut_('b3');boom(v('b3')-.05,.4);cut_('b5','b6');off('b5',v('b6')-.05,.4);hei('b5')
for q in np.arange(s('b7')+.2,nx('b7')-.1,.16):tap(q,.22,650+90*(int(q*6)%2))
cut_('b8','b9');M_(tu.creep,v('b9')-.2,.75,v('b13')-.15,12,fade=.1);steps(e('b9')+.05,s('b10'),.42,.35,120);cut_('b11');boom(v('b11')-.05,.5);cut_('b12');slide(v('b12')+.4,1.6,700,120,.08);slide(m['b12b']+.2,1.,400,90,.10);cut_('b13');boom(v('b13')-.05,.7)
whoosh(s('b14'),.5,.4);thud(v('b14')-.1,.4);tap(v('b14')+.45,.8,900);ding(v('b14')+.5,2093,.06);M_(tu.creep,v('b15')-.1,.45,nx('b16')-.05,4,3)
# 3 1時間後
crickets(s('c0'),v('c4')-.1,.014);cut_('c0');M_(tu.candle,s('c0')+.1,.95,v('c1')-.05,4,fade=.2);sparkle(v('c1')-.1,8,.07);cut_('c1','c2');M_(tu.candle,v('c1')+.2,.6,s('c3')+.4,6,2,fade=.4)
q=tt(2.6);slide(s('c3')+.2,2.2,240,880,.09);cut_('c4');boom(v('c4')-.05,.9);ding(v('c4')-.05,2637,.08)
M_(tu.glare,v('c5')-.1,.6,v('c12')-.15,20,fade=.15);cut_('c5','c6','c7','c8','c9','c10','c11');hei('c6');boom(v('c7')-.05,.5);pen(v('c8')+.3,.5);pen(v('c8')+1.3,.5);boom(v('c9')-.05,.6);hei('c10')
cut_('c12');off('c12',v('c13')-.2);[pop(v('c12')+.6+k*.7,400+k*60) for k in range(3)];cut_('c13','c14');boom(v('c14')-.05,.7);[drip(e('c14')+.1+k*.35) for k in range(3)];cut_('c15');boom(v('c15')-.05,.7);steps(e('c15')-.1,s('c16')+.1,.11,.35)
cut_('c16');creak(s('c16')+.05,.4,.25);M_(tu.glare,v('c16')-.1,.45,v('c21')-.1,14,-3);thud(s('c17')+.05,.6);hei('c17')
for k in('c18','c19'):creak(s(k)+.05,.35,.25);wind(v(k)+.3,v(k)+1.4,.12);thud(e(k)+.05,.5) if k=='c18' else 0
cut_('c20');wind(v('c20'),e('c20')+.3,.14);cut_('c21');boom(v('c21')-.05,.9);cut_('c22');fire(s('c22'),s('c28'),.05);M_(tu.party,s('c22')+.05,.62,v('c27')-.1,20,fade=.25);crunch(e('c26')+.0,5,.17,.35);cut_('c26','c27');q=tt(1.);rumble(v('c27')-.3,v('c27')+.5,.2);cut_('c28')
[tap(v('c28')-.1+k*.05,.35,600+k*50,-.4+k*.07) for k in range(12)]
# 4 1日後
cut_('d0');M_(tu.farm,s('d0')+.1,.5,v('d1')-.1,3,5,fade=.3);cut_('d1');creak(v('d1')-.35,.25,.3);creak(v('d1')-.05,.25,.3);[drip(e('d1')+.1+k*.3) for k in range(2)]
cut_('d2');off('d2',v('d3')-.05);slide(v('d2')+.8,1.2,200,700,.07);cut_('d3','d4');[pop(v('d4')-.3+k*.09,300+k*50,.10) for k in range(8)]
cut_('d5');M_(tu.climb,s('d5')+.05,.9,s('d6')-.02,132,4);M_(tu.climb,s('d6')+.02,.75,s('d7')-.02,84,3,0);M_(tu.climb,s('d7')+.02,.75,s('d8')-.02,56,3,0);steps(s('d5')+.1,s('d6'),.23,.35);steps(s('d6')+.1,s('d7'),.42,.4,130);steps(s('d7')+.1,s('d8'),.9,.5,110)
sparkle(v('d8')-.05,8,.07);bgm(v('d8')-.05,music.tag(b+'tg'),.7,cut=v('d9')-.02,fade=.03);z=nx('d9')
k=e('d9')+.35;i=0
while k<z:tap(k,.7,260+60*(i%3),.4-.1*i);plop(k+.05,500+60*i,.25);k+=.19;i+=1
cut_('d10');whoosh(s('d10')-.05,.7,.7);boom(s('d10')+.02,.7);[drip(s('d10')+.5+k*.4) for k in range(5)];cut_('d11');boom(v('d11')-.05,.8)
cut_('d12');off('d12',e('d12')-.02,.5);beep(e('d12'),440,.12,.10);[beep(e('d12')+.35+k*.5,480,.25,.05) for k in range(4)];cut_('d14','d15');M_(tu.thread,v('d15')-.1,.5,v('d16')-.1,4);pop(v('d15')+1.4,250);cut_('d16');pop(v('d16')+.4)
cut_('d17');slide(s('d17')+.2,3.2,300,1700,.05);M_(tu.thread,s('d17')+.05,.95,e('d20')+1.2,12,2,fade=.5);cut_('d18','d19','d20');pop(v('d18')-.1);ding(m['d20b'],2093,.06);tap(e('d20')+.5,.6,1100);ding(e('d20')+.5,1760,.08)
# 5 3日後
cut_('e0');M_(tu.farm,s('e0')+.05,.85,v('e1')-.15,3,fade=.1);moo(v('e1')-.05,e('e1')-v('e1')+.4,.4);boom(v('e1')-.05,.7);cut_('e2');boom(v('e2')-.05,.5)
cut_('e3');M_(tu.farm,v('e3')-.1,.42,v('e6')-.1,14);hei('e3');pop(m['e3b']+.2,300);cut_('e4');[(plop(s('e5')+.25+k*.35,700,.3),tap(s('e5')+.25+k*.35,.35,900)) for k in range(8)];cut_('e6');boom(v('e6')-.05,.8);sparkle(v('e6'),6,.06)
cut_('e7');off('e7',v('e8')-.05);[tap(v('e7')+.6+k*.07,.35,1100+20*k,-.3+k*.025) for k in range(25)];cut_('e8');boom(v('e8')-.05,.8);cut_('e9','e10','e11');M_(tu.farm,v('e9')-.1,.42,v('e11')-.2,8,-2);[plop(e('e10')+.15+k*.22,260,.4) for k in range(5)]
[plop(v('e11')+.1+k*.35,180,.35,-.2) for k in range(4)];cut_('e12');hei('e12');moo(v('e13')-.05,e('e13')-v('e13')+.5,.42);moo(v('e13')+.25,1.5,.2);boom(v('e13')-.05,.7);cut_('e14');boom(v('e14')-.05,.9)
cut_('e15');whoosh(s('e15'),.5,.4);thud(v('e15')+.5,.7);cut_('e16');steps(s('e16')+.05,v('e18')-.4,.18,.3,170);M_(tu.run,s('e16')+.05,.8,v('e18')-.35,14,168,fade=.08);powerup(s('e16')+.7,1.5,.10)
powerdown(v('e18')-.35,.5,.14);cut_('e19');hei('e19');cut_('e20');M_(tu.tired,v('e20')-.4,.7,v('e21')-.1);cut_('e20a');hei('e20a');pop(v('e20a')+1.7);ding(m['e20b']+.1,1568,.06);cut_('e20c');boom(v('e20c')-.05,.7);cut_('e21');off('e21',v('e21')+1.6);M_(tu.run,v('e21')+1.65,.5,v('e22')-.05,8,190);[tap(v('e21')+1.7+k*.3,.3,900) for k in range(9)];cut_('e22');boom(v('e22')-.05,.8);cut_('e23');steps(s('e23')+.05,nx('e23'),.24,.25,170);off('e23',nx('e23')-.05)
cut_('e24','e25');off('e25',nx('e25')-.05);hei('e25');steps(s('e26')+.05,nx('e26')-.4,.17,.3,170);cut_('e26');M_(tu.run,s('e26')+.05,.8,nx('e26')-.45,16,176,2,fade=.05);[beep(nx('e26')-.5+k*.13,2000,.09,.10) for k in range(3)]
cut_('e27');sparkle(v('e27'),8,.07);bgm(v('e27')-.05,music.tag(b+'t2'),.7,cut=e('e27')+.5,fade=.1);crunch(e('e27')+.5,8,.15,.42,0);cut_('e28');M_(tu.tired,v('e28')-.3,.6,v('e29')-.1,-2);cut_('e29');hei('e29');cut_('e30');boom(v('e30')-.05,.9)
# 6 1週間後
cut_('f0');M_(tu.blind,s('f0')+.2,1.0,s('f5')-.05,s('f5')-s('f0'),fade=.6);crickets(s('f0')+.3,s('f11'),.012);hei('f2')
M_(tu.milky,s('f5')+.25,1.15,v('f11')-.1,fade=.5);sparkle(s('f5')+3.2,8,.03,1046)
_m=lambda at,g=.09:(slide(at,.55,2600,900,g),sparkle(at+.05,6,.035,2093));_m(s('f11')+.05);boom(v('f12')-.05,.6);cut_('f12','f13');M_(tu.soft,v('f12')+.5,.5,v('f14')-.1,3);cut_('f14');boom(v('f14')-.05,.8)
cut_('f15');off('f15',v('f16')-.05);tap(v('f15')+.7,.6,900);ding(v('f15')+.72,1568,.06);cut_('f16');boom(v('f16')-.05,.7);cut_('f17');M_(tu.rush,v('f17')-.1,.6,e('f17')+.05,max(1.2,e('f17')-v('f17')),fade=.05);[pop(v('f17')+.1+k*.45) for k in range(3)];cut_('f18');hei('f18');cut_('f18a')
cut_('f19');M_(tu.soft,v('f19')-.1,.62,s('f25')+.02,16,fade=.1);crickets(s('f18'),s('f25'),.012);_m(s('f25')+.1,.11);boom(v('f25')-.05,.6);M_(tu.rush,v('f25')-.1,.42,e('f25')+.1,max(1.2,e('f25')-v('f25')),fade=.05);sparkle(e('f25')+.2,8,.07);M_(tu.soft,v('f26')-.3,.6,nx('f27')-.05,5,3,fade=.3)
# 7 つける
cut_('g1');M_(tu.town,v('g1')-.1,.0001,e('g1'),2) if 0 else None;[(thud(e('g1')+.27+k*.55,.6),tap(e('g1')+.27+k*.55,.8,400)) for k in range(3)];cut_('g3');boom(v('g3')-.05,.7)
cut_('g4');M_(tu.think,v('g4')-.1,.55,v('g7')-.1,14);pen(v('g4')+.2,.5);pen(v('g4')+.9,.5);cut_('g5','g6');boom(v('g6')+.35,.5);cut_('g7');boom(v('g7')-.05,.9)
cut_('g8');surf(s('g8'),nx('g8'),.10);M_(tu.think,v('g8')-.1,.4,v('g9')+.6,6,3);hei('g8');pop(m['g8b']+.2);cut_('g9','g10');steps(s('g10')+.05,s('g10')+2.6,.13,.35,170);M_(tu.run,s('g10')+.03,.8,s('g10')+2.62,8,196,3,fade=.03);powerup(s('g10')+.3,2.3,.16);surf(s('g10')+2.6,nx('g11'),.30);rumble(s('g10')+2.5,s('g10')+4.0,.5);boom(s('g10')+2.6,.9)
for i,k in enumerate(('g11','g12','g13')):thud(v(k)-.05,.5);powerup(v(k)+.2,.8,.08);M_(tu.grid,s(k)+.02,[.75,.7,.65][i],s(['g12','g13','g14'][i])+.0,i,5,fade=.03)
cut_('g14');M_(tu.grid,s('g14')+.02,.5,e('g14')+.4,3,2,fade=.02);thud(e('g14')+.4,.9);sparkle(e('g14')+.42,5,.06);hum(e('g14')+.42,e('g14')+1.42,.03);powerdown(e('g14')+1.42,1.0,.35);thud(e('g14')+1.45,1.0)
hei('g15');cut_('g16');boom(v('g16')-.05,.8);cut_('g17');off('g17',v('g18')-.1);[tap(v('g17')+.6+k*.12,.4,500+40*k) for k in range(8)];creak(v('g17')+.7,.9,.25);cut_('g18');boom(v('g18')-.05,.7);whoosh(e('g18')-.2,1.2,.3)
for q in[.25,1.0,1.7,2.3,2.8,3.2]:tap(s('g20')+q,.55,1200);ding(s('g20')+q,1318,.05)
r5=np.random.default_rng(9)
for q in 3.2+3.*np.sqrt(r5.random(60)):tap(s('g20')+q,.12+.1*r5.random(),float(900+900*r5.random()),float(r5.uniform(-.7,.7)))
M_(tu.lights,s('g20')+.3,.85,nx('g24')-.05,fade=.6);hum(s('g20')+3.2,nx('g24'),.010);whoosh(m['g23b'],1.1,.25);sparkle(m['g23b']+.2,8,.04)
# 8 ほんとうのお願い
hum(s('h1'),s('h5')+.35,.008);cut_('h1');M_(tu.lull,s('h1')+.1,.7,v('h4')-.35,8,-2,fade=.3);cut_('h4');thud(m['stamp']-.62,1.1);cues['stampT']=m['stamp']-.62
cut_('h5');tap(s('h5')+.35,1.0,700);tap(s('h5')+.38,.7,250);powerdown(s('h5')+.36,.4,.10);crickets(s('h5')+.6,nx('fin')if 0 else T-.6,.010);ding(v('h6')-.35,2093,.06);sparkle(v('h6')-.3,3,.035,2093);M_(tu.lull,v('h6')-.35,1.0,T-.3,7,fade=2.2)
eyecatch(6,lambda k:tu.hold(b+f'h{k}x',k))
