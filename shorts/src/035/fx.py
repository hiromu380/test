k = S[2]
while k < marks["tome"]: click(k + .1, .22); k += 1.05
thud(marks["off"] + .05, .6); add(fx, marks["off"] + .08, ding(1760, .8), .2)
d = 2.0; q = tt(d); add(fx, marks["dry"] + .1, noise(d, 20) * np.sin(np.pi*q/d) * (.7 + .3*np.sin(2*np.pi*2.2*q)), .6)
for k in range(9): click(marks["gomi"] + .1 + k * .07, .25)
k = marks["wip"] + .35; i = 0
while k < S[7] - .1: sweep(k, 300 + 120 * (i % 2), 420 - 120 * (i % 2), .42, .12); add(fx, k + .42, ding(2300, .08), .16); k += .507; i += 1
mutes = [(marks["off"], S[3]), (marks["dry"], S[5]), (marks["wip"], S[7])]
