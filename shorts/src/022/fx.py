k = marks["chase"] + .05
while k < marks["chase"] + 2.2: click(k + .28, .28); k += .29
d = S[10] + 1.6 - marks["hose"] - .3; q = tt(d); add(fx, marks["hose"] + .3, noise(d, 4) * np.minimum(1, q*8) * np.minimum(1, (d-q)*4), .09)
for k, f in enumerate((1047, 1319, 1568, 2093)): add(fx, marks["hose"] + .5 + k * .09, ding(f, .6), .14)
add(fx, marks["deg"], ding(988), .16); add(fx, marks["tonari"] + .1, ding(1319), .18)
add(fx, marks["grab"] + .05, noise(.5, 7) * np.exp(-tt(.5) * 9), .8)
mutes = [(marks["chase"] + 2.2, S[3]), (marks["grab"], S[9])]
