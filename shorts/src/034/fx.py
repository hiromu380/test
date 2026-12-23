sweep(marks["go"] + .1, 120, 1500, 1.1, .2); add(fx, marks["go"] + .1, noise(1.6, 10) * np.sin(np.pi * tt(1.6) / 1.6), .45); add(fx, marks["go"] + 1.45, ding(1568, .7), .2)
sweep(S[4] + 1.0, 400, 1100, marks["blue"] - S[4] - .8, .07)
a = S[5]; d = S[6] - S[5]; add(fx, a, noise(d, 12) * np.minimum(1, tt(d) * 8) * np.minimum(1, (d - tt(d)) * 8), .28)
sweep(marks["lap"] + .55, 500, 1300, 1.4, .12); add(fx, marks["lap"] + 2.0, ding(1319), .2)
for a in (.05, .45): q = tt(.32); add(fx, marks["stop"] + a, np.sin(2*np.pi*2700*q + 6*np.sin(2*np.pi*38*q)) * np.minimum(1, (.32-q)*30), .2)
for k in range(3): click(marks["stop"] + .75 + k * .2, .3)
thud(marks["stop"] + 1.4, .4)
mutes = [(marks["go"], S[3]), (marks["stop"], S[7])]
