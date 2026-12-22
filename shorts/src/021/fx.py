def wind(at, d, g=.3): q = tt(d); add(fx, at, noise(d, 26) * (.55 + .45*np.sin(2*np.pi*.7*q)) * np.minimum(1, q*4) * np.minimum(1, (d-q)*4), g)
wind(S[2], marks["fill"] + 1.0 - S[2], .34)
for k, f in enumerate((1047, 1319, 1568, 2093)): add(fx, marks["color"] + .1 + k * .11, ding(f, .7), .16)
sweep(marks["fill"] + .1, 700, 130, 1.6, .16)
sweep(marks["gai"] - .05, 200, 900, 1.1, .1); wind(marks["gai"], 1.6, .3)
for a in (0, .34, .68): add(fx, marks["cough"] + .05 + a, noise(.14, 8) * np.exp(-tt(.14) * 18), .4)
sweep(marks["dark"] + .1, 240, 50, 1.4, .24)
mutes = [(marks["fill"] + .2, S[5]), (marks["dark"], S[9])]
