sweep(marks["off"] + .1, 160, 700, .9, .18); add(fx, marks["off"] + 1.0, ding(1319), .18)
for k in range(4): sweep(S[3] - .05 + k * .14, 260, 420, .1, .16)                              # ごくごく
sweep(marks["fall"] + .1, 1100, 120, .75, .16); thud(marks["fall"] + .85, 1.0)
q = tt(1.1); add(fx, marks["fall"] + .85, noise(1.1, 3) * np.exp(-q * 3), .35)
click(S[9], .6); sweep(S[9], 240, 900, .16, .2); add(fx, marks["bld"], ding(988), .16)
mutes = [(marks["off"], S[3]), (marks["fall"], S[8])]
