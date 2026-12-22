def ice(at, f=2300, g=.2): add(fx, at, ding(f, .25), g); click(at, g)
for k in range(4): ice(S[2] + .12 + k * .42, 2100 + 150 * (k % 3), .16)
for k in range(4): ice(marks["sink"] + .62 + k * .1, 1500 - 90 * k, .22)
for k in range(5): ice(marks["pond"] + .2 + k * .26, 1300 + 90 * (k % 3), .14)
for a in (.4, .95, 1.45, 1.9, 2.25): add(fx, marks["rise"] + a, noise(.3, 5) * np.exp(-tt(.3) * 16), .42)
sweep(marks["rise"] + .2, 90, 260, 2.3, .16)
k = S[7]
while k < S[8] - .1: add(fx, k, noise(.06, 6) * np.exp(-tt(.06) * 40), .35); k += .13
add(fx, marks["yon"], ding(988), .16)
mutes = [(marks["sink"], S[3]), (marks["rise"], S[7]), (marks["flop"], S[8])]
