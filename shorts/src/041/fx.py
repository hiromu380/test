q = tt(.8); add(fx, marks["press"] + .2, noise(.8, 30) * (q / .8), .5); sweep(marks["press"] + .2, 160, 420, .8, .2); thud(marks["press"] + 1.0, 1.4); add(fx, marks["press"] + 1.0, noise(.5, 6) * np.exp(-tt(.5) * 9), .6)
for k in range(5): add(fx, marks["lift"] + .1 + k * .3, noise(.22, 40) * np.sin(np.pi * tt(.22) / .22), .4)
d = 1.9; sweep(marks["earth"] + .35, 70, 1200, d, .2); q = tt(d); add(fx, marks["earth"] + .35, noise(d, 40) * (q/d) * np.minimum(1, (d-q)*12), .6)
for k, a in enumerate((2.3, 2.5, 2.62)): add(fx, marks["earth"] + a, ding(2400, .3), .25 - k * .07)
sweep(marks["bh"] + 1.1, 700, 50, .5, .25); thud(marks["bh"] + 1.5, .8)
add(fx, marks["eye"] + .35, ding(1976, .5), .22); click(marks["eye"] + .35, .5); click(marks["eye"] + 1.05, .3)
mutes = [(marks["press"], S[3]), (marks["lift"], S[5]), (marks["earth"], S[7]), (marks["eye"], S[9])]
