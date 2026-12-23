q = tt(1.7); add(fx, marks["go"] - .1, noise(1.7, 14) * np.minimum(1, q*6) * np.exp(-q*1.3), .6); sweep(marks["go"] + .3, 200, 2000, 1.3, .16)
k = S[4]
while k < marks["y70"]: click(k, .18); k += .5
k = marks["y70"] + .15
while k < marks["y70"] + 2.6: click(k, .22); k += .085
add(fx, marks["y70"] + 2.6, ding(1319), .2)
q = tt(1.3); add(fx, marks["home"] + .1, noise(1.3, 14) * (1 - q/1.3), .45); thud(marks["home"] + 1.35, .5)
for k in range(7): click(marks["friend"] + .43 + k * .227, .3)
for k in range(3): add(fx, marks["tomo"] + .3 + k * .12, ding(988 + 130 * k, .5), .18)
sweep(marks["hush"] + .2, 420, 150, .8, .2)
mutes = [(marks["friend"], S[9]), (marks["tomo"], S[10])]
