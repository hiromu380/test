def squeak(at, f, d, g):   # 「キュッ」。レンズと地球で同じ形、地球は低く大きく
    q = tt(d); ph = 2*np.pi * (f*q + f*.9*q*q/d/2); e = np.minimum(1, q*60) * np.minimum(1, (d-q)*25)
    add(fx, at, (np.sin(ph) + .45*np.sin(2*ph) + .25*np.sin(3*ph)) * e, g); add(fx, at, noise(d, 3) * e, g * .5)
for k in (.45, 1.0): squeak(marks["kyu"] + k, 950, .26, .2)
for k, d in ((.2, .55), (1.0, .55), (2.05, 1.25)): squeak(marks["fuku"] + k, 520, d, .34)
for f in (2093, 2637, 3136): add(fx, marks["kyu"] + 1.35, ding(f, .5), .1); add(fx, marks["hare"] + 1.1, ding(f, .5), .05)
for k in (0, .09, .18): sweep(marks["sora"] + .1 + k, 500 + k * 2000, 900 + k * 2000, .12, .08)
for k in range(4): thud(S[7] + .82 + k * .25, .16)   # 足音
HOLD = S[8] - .4; T1 = marks["hare"] + .7; k = T1; n = 0   # 日なたのふち: のぼるほど高く。あごの下で止まると、音も止まる
while k < HOLD - .05:
    u = (k - T1) / (HOLD - T1); add(fx, k, ding(620 * 3.1 ** u, .35), .1 + .07 * u); k += .19 + .1 * u; n += 1
at0 = S[8] + .5   # シャーン（叫びの前に消える）
q = tt(.6); add(fx, at0, noise(.6, 2) * np.exp(-q * 8) * np.minimum(1, q * 30), .34)
for f in (1568, 2093, 3136): add(fx, at0, ding(f, .5), .15)
click(marks["sg"], .9); sweep(marks["sg"], 1400, 2600, .09, .22); click(marks["sg"] + .1, .7)   # スチャッ
mutes = [(marks["kyu"], S[4]), (marks["fuku"], S[7] + .6), (marks["hare"] + .1, S[-1])]
