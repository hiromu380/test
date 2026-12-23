add(fx, S[2] + 1.0, ding(988), .16)
sweep(marks["flat"] + .1, 700, 160, .8, .2); thud(marks["flat"] + .95, .7)
for k in range(6): click(S[4] + .5 + k * .08, .2)
q = tt(2.4); add(fx, marks["umi"] + .4, noise(2.4, 10) * np.sin(np.pi*q/2.4), .4)
q = tt(2.0); add(fx, marks["sea"] - .1, noise(2.0, 14) * (.55 + .45*np.sin(2*np.pi*.9*q)) * np.minimum(1, q*3) * np.minimum(1, (2.0-q)*1.6), .5)
k = S[6] + .3
while k < marks["slope"] + 2.2: click(k + .16, .28); k += .45 if k < S[6] + 1.6 else .33
sweep(marks["slope"], 200, 620, 2.2, .08)
d = marks["roll"] + 1.0 - S[7]; q = tt(d); add(fx, S[7], noise(d, 8) * np.minimum(1, q*4), .3); sweep(S[7] + .1, 1000, 180, d - .1, .16)
add(fx, marks["roll"] + 1.05, noise(1.0, 9) * np.exp(-tt(1.0) * 4), 1.0)
mutes = [(marks["sea"], S[5]), (marks["slope"], marks["roll"] + 1.9)]
