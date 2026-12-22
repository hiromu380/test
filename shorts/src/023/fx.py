def crease(at, g=.4): add(fx, at, noise(.12, 3) * np.exp(-tt(.12) * 26), g)
for k in range(4): crease(S[2] + .2 + k * .5, .2)
for k in range(3): crease(marks["cnt"] + .42 * k, .5); add(fx, marks["cnt"] + .42 * k, ding(784 * 1.12 ** k, .25), .12)
sweep(marks["c10"] + .1, 120, 900, S[5] + .4 - marks["c10"], .16); add(fx, marks["tree"], ding(1319), .18)
sweep(S[7] - .1, 200, 1100, .6, .14)
sweep(marks["up"] + .05, 80, 1500, marks["moon"] - marks["up"] + .3, .18); q = tt(1.9); add(fx, marks["up"], noise(1.9, 40) * np.sin(np.pi*q/1.9), .5)
mutes = [(marks["uchu"] + .7, S[9]), (marks["up"], S[10])]
