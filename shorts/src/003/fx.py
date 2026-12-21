SW = marks["off"] + .3; cues = {"sw": SW}
sweep(SW - .2, 900, 300, .2, .12); thud(SW, .5); add(fx, SW + .05, ding(1319), .2)            # 2個目の月を置く
add(fx, marks["b2"], ding(988), .2); add(fx, marks["b2"] + .08, ding(1319), .2)
sweep(marks["half"] + .1, 140, 320, .7, .2)                                                   # 近づく
q = tt(1.6); add(fx, marks["x8"], noise(1.6, 9) * np.minimum(1, q * 6) * np.exp(-q * 1.8), .5); thud(marks["x8"], .4)  # 海
sweep(S[7] + .5, 90, 200, 1.6, .2)
d = marks["hold"] - marks["str"]; q = tt(d)                                                   # 引きのばされてきしむ
add(fx, marks["str"], np.sin(2*np.pi*(120*q + 60*q*q/d)) * (.5 + .5*np.sign(np.sin(2*np.pi*(9 + 14*q/d)*q))) * (q / d), .16)
thud(marks["brk"], 1.0); q = tt(1.1); add(fx, marks["brk"], noise(1.1, 2) * np.exp(-q * 5), .4)
for k in range(9): add(fx, marks["brk"] + .12 + k * .09, ding(1500 + 400 * rnd.random(), .25), .07)
for k, f in enumerate((784, 988, 1175, 1568)): add(fx, marks["ring"] + k * .09, ding(f), .16)
def plop(at, g): sweep(at, 420, 170, .16, g)
plop(marks["beat2"] + .3, .1); plop(marks["beat2"] + 1.4, .16)                                  # 無言の浮き沈み（小さな水音だけ）
for k in range(5): sweep(marks["beat2"] + 1.72 + k * .15, 240 + 60 * (k % 3), 420 + 60 * (k % 3), .07, .06)
q = tt(.6); add(fx, marks["beat2"] + 2.52, noise(.6, 6) * np.minimum(1, q * 40) * np.exp(-q * 6), .4)
mutes = [(marks["off"], S[3]), (marks["beat2"], marks["again"]), (marks["hold"], S[9])]
