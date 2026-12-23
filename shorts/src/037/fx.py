for k in range(4): add(fx, S[2] + .3 + k * .45, ding(900 + 140 * (k % 2), .15), .14)
d = S[3] - marks["natsu"] + 1.6; q = tt(d); add(fx, marks["natsu"] + .1, noise(d, 2) * np.sin(2*np.pi*4200*q) * (.5 + .5*np.sin(2*np.pi*2.6*q)) * np.minimum(1, q*5) * np.minimum(1, (d-q)*4), .2)
sweep(S[4] + .5, 80, 200, .9, .2)
k = marks["y10"] + .3; i = 0
while k < marks["pile"] + 1.1: add(fx, k, noise(.2, 40) * np.exp(-tt(.2) * 14), .5); add(fx, k, ding(523 * 2 ** (i / 12), .2), .12); k += .3; i += 1
thud(marks["pile"] + 1.2, .8)
add(fx, marks["kome"] + .15, ding(330, .7), .2)
mutes = [(marks["natsu"], S[3]), (marks["pile"], S[7])]
