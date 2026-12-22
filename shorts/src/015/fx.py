def zap(at, d=.22, g=.4): q = tt(d); add(fx, at, noise(d, 2) * np.sign(np.sin(2*np.pi*95*q)) * np.exp(-q * 9), g)
zap(S[2] + .75, .3, .45); zap(marks["keshi"] - .5, .12, .3)
sweep(marks["off"] + .1, 900, 200, .5, .16); add(fx, marks["off"] + .7, ding(1319), .18)
sweep(marks["zero"] + .15, 700, 50, .9, .22)
for k in range(22): click(marks["zero"] + .75 + k * .05, .28 * (1 - k / 30))
for k in range(12): click(marks["door"] + .9 + k * .05, .25)
zap(marks["stamp"] - .02, .45, .6)
mutes = [(marks["off"], S[5]), (marks["zero"], S[10])]
