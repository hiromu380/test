add(fx, marks["wing"] + .1, ding(1568), .2); sweep(marks["wing"] + .1, 500, 1200, .2, .16)
def flap(at, g=.3): q = tt(.2); add(fx, at, noise(.2, 14) * np.sin(np.pi*q/.2), g)
for k in range(5): flap(marks["flap"] + .1 + k * .22, .25)
sweep(marks["big"] + .1, 180, 620, .4, .2); thud(marks["big"] + .55, .5)
sweep(marks["musc"] + .1, 120, 460, .5, .22); thud(marks["musc"] + .65, .5)
k = marks["musc"] + .95
while k < marks["gate"]: flap(k, .35); k += .3
sweep(marks["fly"] - .1, 200, 1200, .8, .14)
thud(marks["bonk"] + .3, .8); thud(marks["bonk"] + .85, .6)
mutes = [(marks["flap"], S[5]), (marks["musc"], marks["fly"]), (marks["bonk"], S[10])]
