for k in range(3): sweep(marks["bird"] - .1 + k * .13, 900, 1300, .1, .14)                     # コケコッ
sweep(marks["rex"] + .08, 900, 160, .32, .18); thud(marks["rex"] + .42, 1.0)
def roar(at, d, g): q = tt(d); add(fx, at, (noise(d, 30) + .8 * np.sign(np.sin(2*np.pi*(95*q - 18*q*q)))) * np.sin(np.pi * np.minimum(1, q / d)) , g)
roar(S[7] - .55, .5, .22); roar(marks["run"] + .2, 1.0, .3)
for a in (marks["v27"], S[10]): add(fx, a, ding(988), .18)
k = marks["chase"]
while k < marks["hush"] + .8: thud(k, .32); k += .35
mutes = [(marks["bird"], S[3]), (marks["rex"], S[7]), (marks["look"], marks["chase"])]
