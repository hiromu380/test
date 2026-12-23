def clang(at, f, g): add(fx, at, sum(np.sin(2*np.pi*f*r*tt(.8)) for r in (1, 2.76, 5.4)) * np.exp(-tt(.8) * 7) / 3, g); click(at, g)
q = tt(.9); add(fx, marks["mag"] + .15, np.sign(np.sin(2*np.pi*(140*q + 90*q*q))) * (.9-q), .16)
sweep(marks["pan"] + .05, 1400, 500, .4, .12); clang(marks["pan"] + .45, 700, .9)
for a, f in ((.7, 1300), (.95, 950), (1.15, 1100)): clang(marks["pan"] + a, f, .35)
sweep(S[5] - .57, 900, 300, .45, .12); clang(S[5] - .12, 420, .9); thud(S[5] - .12, .7)
sweep(marks["car"] + .2, 700, 120, .55, .25); thud(marks["car"] + .75, 1.7); clang(marks["car"] + .75, 260, 1.0); add(fx, marks["car"] + .75, noise(.9, 12) * np.exp(-tt(.9) * 6), .8)
add(fx, marks["key"] + .05, ding(2093, .9), .2)
mutes = [(marks["pan"], S[4]), (marks["car"], S[6]), (marks["key"], S[9])]
