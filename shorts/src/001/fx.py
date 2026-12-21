impact = marks['imp']
SW = marks["off"] + .35; add(fx, SW, noise(.08, 3) * np.exp(-tt(.08) * 40), .7); q = tt(.8); add(fx, SW, np.sin(2*np.pi*(500*q - 260*q*q)) * np.exp(-q*4), .25)
add(fx, S[9] + .1, noise(.08, 3) * np.exp(-tt(.08) * 40), .7); q = tt(.6); add(fx, S[9] + .1, np.sin(2*np.pi*(250*q + 300*q*q)) * np.exp(-q*4), .25)
for at in (marks["m3"], marks["m9"]): add(fx, at, ding(988), .25); add(fx, at + .08, ding(1319), .25)
d = impact - S[4]; q = tt(d)   # 落下の風切り音
add(fx, S[4], noise(d, 12)[:len(q)] * (q / d) ** 2, .3)
add(fx, marks["x2"], ding(660), .2); add(fx, marks["p500"], ding(1319), .2); thud(impact, .9);
cues = {"sw": SW, "impact": impact}
mutes = [(marks["off"], S[3]), (impact - .28, S[7]), (E[8] - .5, S[9])]
