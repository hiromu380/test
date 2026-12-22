sweep(marks["t1"] + .05, 300, 700, .3, .2)
for k, g in enumerate((.5, .3, .18)): thud(marks["t1"] + 1.1 + k * .17, g * .7)
sweep(marks["t2"] - .02, 2400, 200, .5, .3); q = tt(.7); add(fx, marks["t2"], noise(.7, 6) * np.exp(-q*6), .5)
sweep(marks["t2"] + .6, 500, 760, marks["fall"] - marks["t2"] - .6, .05); add(fx, marks["zutto"], ding(1319), .16)
k = marks["wait"] + .2
while k < marks["wait"] + 2.4: click(k, .3); k += .2
sweep(marks["hit"] - .3, 1600, 700, .6, .1); thud(marks["hit"] + .3, .9); add(fx, marks["hit"] + .3, ding(620, .8), .35)
mutes = [(marks["t2"], marks["fall"]), (marks["wait"], S[10])]
