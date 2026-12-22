thud(marks["b2"] - .5, .3); add(fx, marks["km5"], ding(988), .2); add(fx, marks["km5"] + .08, ding(1319), .2)
sweep(marks["zero"] + .1, 260, 620, .7, .2); add(fx, marks["zero"] + .85, ding(1568), .2)
for k in range(5): add(fx, S[9] + .1 + k * .07, ding([784, 988, 1175, 1568, 1976][k]), .14)
click(S[9] + 1.0, .7); click(marks["natsu"] - .3, .9); thud(marks["natsu"] - .28, .5)
mutes = [(marks["b2"], S[4]), (marks["zero"], S[9]), (marks["nao"], S[11])]
