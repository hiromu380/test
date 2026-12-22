add(fx, marks["start"] + .1, ding(784), .25); click(marks["start"] + .5, .6)
q = tt(marks["modo"] - S[4]); add(fx, S[4], noise(len(q) / SR, 4) * np.minimum(1, q * 5), .1)     # 雨
for a in (S[4], marks["moon"], marks["grav"], marks["slip"], S[6], marks["rex"]): add(fx, a, ding(1175, .3), .16)
thud(S[6] + .4, .5); sweep(marks["roar"] + .05, 900, 160, .3, .18); thud(marks["roar"] + .36, 1.0)
q = tt(.7); add(fx, marks["roar"] + .75, (noise(.7, 30) + .8 * np.sign(np.sin(2*np.pi*(95*q - 18*q*q)))) * np.sin(np.pi*q/.7), .3)
k = S[7]
while k < marks["reset"]: thud(k, .3); k += .35
sweep(marks["reset"] + .1, 1500, 80, .7, .22); click(marks["reset"] + .8, .8)
mutes = [(marks["start"], S[4]), (marks["roar"], S[7]), (marks["reset"], S[11])]
