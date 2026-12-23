def thunder(at, g, d, low=60, crack=0):
    q = tt(d); r = noise(d, low) * np.exp(-q * 2.6 / d) * (.6 + .4*np.sin(2*np.pi*3.1*q + 1)); add(fx, at, r * np.minimum(1, q*30), g)
    add(fx, at, np.sin(2*np.pi*(42*q + 5*np.sin(3*q))) * np.exp(-q * 3.4 / d), g * .7)
    if crack: add(fx, at, noise(.6, 2) * np.exp(-tt(.6) * 9), crack)
def zap(at, g=.2): add(fx, at, noise(.1, 2) * np.exp(-tt(.1) * 40), g)
zap(S[2] + .35, .15); thunder(S[2] + 3.35, .3, 1.2)
for d in (.36, .56, .74, 1.0): click(marks["near"] + d, .25)
for d in (-.42, -.05): click(S[7] - .5 + d, .22)
for k in range(5): click(S[9] + .07 + k * .137, .22)
zap(marks["f3"] + .15); [click(marks["f3"] + 1.15 + k, .4) for k in range(2)]; thunder(marks["f3"] + 3.15, .5, 1.6)
zap(marks["f1"] + .15, .3); thunder(marks["f1"] + 1.15, .9, 1.6, 40, .4)
thunder(marks["f0"] + .12, 1.5, 2.2, 24, 1.3)
mutes = [(marks["near"], marks["f3"] + 3.9), (marks["f1"], S[8]), (marks["f0"], S[11])]
