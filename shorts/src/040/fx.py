sweep(marks["near"] + .1, 140, 45, 1.2, .35); add(fx, marks["near"] + .1, noise(1.3, 60) * np.sin(np.pi * tt(1.3) / 1.3), .5); thud(marks["near"] + 1.0, .7)
for k in range(2): click(marks["near"] + .4 + k * .25, .3)
k = S[5] + .1
while k < marks["done"] + .25: click(k, .22); k += .05
chin(marks["done"] + .3)
k = marks["koko"]; g = .09
while k < S[8]: click(k, g); k += .1
sweep(marks["b30"] + .2, 180, 380, 2.2, .07)
mutes = [(marks["near"], S[3]), (marks["done"], S[6])]
