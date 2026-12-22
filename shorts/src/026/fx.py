def bub(at, f=420, g=.16): q = tt(.09); add(fx, at, np.sin(2*np.pi*(f*q + 2600*q*q)) * np.sin(np.pi*q/.09), g)
for k in range(9): bub(S[2] + .1 + k * .21, 360 + 60 * (k % 3))
sweep(marks["gill"] + .1, 300, 900, .3, .2); add(fx, marks["gill"] + .45, ding(1568), .2)
k = marks["suck"] - .5
while k < marks["samu"] - .3: q = tt(.2); add(fx, k, noise(.2, 9) * np.sin(np.pi*q/.2), .34); k += .24
for k in range(12): click(marks["samu"] + k * .07, .16)
add(fx, marks["st50"], ding(659), .2); thud(marks["st50"], .4)
sweep(marks["hot"] + .1, 180, 420, .9, .12)
for k in range(int((S[12] - marks["gasp"]) / .15)): bub(marks["gasp"] + k * .15, 420 + 70 * (k % 4), .2)
mutes = [(marks["suck"], S[5]), (marks["samu"] - .35, S[6]), (marks["gasp"], S[11])]
