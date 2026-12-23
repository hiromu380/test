add(fx, marks["eq"] + .3, ding(1175, .8), .25); click(marks["eq"] + .75, .4); click(marks["eq"] + 1.0, .4)
add(fx, S[4] + .02, ding(1568, .4), .14)
d = 2.3; q = tt(d); sweep(marks["spin"] + .1, 90, 900, 2.2, .2); add(fx, marks["spin"] + .1, noise(d, 14) * (q / d) ** 1.5 * np.minimum(1, (d-q)*12), .6)
sweep(marks["spin"] + 2.3, 500, 900, .4, .12); add(fx, marks["spin"] + 2.35, ding(1760, 1.0), .22)
mutes = [(marks["eq"], S[3]), (marks["spin"], S[6])]
