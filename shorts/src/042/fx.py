def wind(at, d, g): q = tt(d); x = noise(d, 45); add(fx, at, x * (.6 + .4*np.sin(2*np.pi*.45*q)) * np.minimum(1, q*4) * np.minimum(1, (d-q)*4), g)
HIT = marks["hit"]; ARR = S[8]
for k in (.1, .75): sweep(S[2] + k, 420, 900, .2, .13); add(fx, S[2] + k + .5, noise(.12, 12) * np.exp(-tt(.12) * 30), .3)   # ぴょん、着地
sweep(marks["grow"] + .1, 80, 900, 2.3, .22); q = tt(2.4); add(fx, marks["grow"] + .1, noise(2.4, 30) * (q / 2.4) * np.minimum(1, (2.4-q)*12), .4)
wind(marks["grow"] + 2.4, HIT - marks["grow"] - 2.4, .3)
for k in (.0, .5): thud(marks["walk"] + .15 + (HIT - marks["walk"] - .15) * (.1 + .9 * k), .3 + .3 * k) if k else None   # 足音
thud(HIT, 1.5); add(fx, HIT, noise(.14, 4) * np.exp(-tt(.14) * 28), .9)   # ゴン
k = HIT + .5; n = 0   # 痛みがのぼる足音。上へ行くほど高い
while k < ARR - .15:
    u = (k - HIT) / (ARR - HIT); f = 380 * 4.2 ** u; q = tt(.05); quiet = marks["wait"] < k
    add(fx, k, np.sin(2*np.pi*f*q) * np.exp(-q * 70), (.34 if quiet else .13) * (1 if n % 2 else .75)); k += .085; n += 1
for f in (392, 494, 587, 784): add(fx, ARR - .13, ding(f, .5), .3)   # ジャーン
thud(ARR - .13, .9)
wind(marks["hush"], S[-2] - marks["hush"], .4)
sweep(marks["hush"] + 1.0, 700, 140, .8, .06)
mutes = [(marks["grow"], S[3]), (HIT, ARR)]
