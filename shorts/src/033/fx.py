sweep(marks["bat"], 900, 200, .28, .2); thud(marks["bat"] + .28, 1.7); add(fx, marks["bat"] + .28, noise(.9, 30) * np.exp(-tt(.9) * 5), .8)
for k in range(5): add(fx, S[5] + .2 + k * .3, noise(.22, 40) * np.sin(np.pi * tt(.22) / .22), .4)
click(S[6] + .5, .7); add(fx, S[6] + .52, ding(1319, .5), .2)
q = tt(S[7] - marks["wait"]); add(fx, marks["wait"], np.sin(2*np.pi*100*q) * np.minimum(1, q*6) * np.minimum(1, (q[-1]-q)*8) * .5, .22)
k = marks["wait"] + .15
while k < marks["wait"] + 1.9: click(k, .25); k += .16
mutes = [(marks["bat"], S[3]), (marks["wait"], S[7])]
