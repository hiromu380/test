for k in (.8, 2.15): sweep(S[3] + k, 300, 1300, .5, .16)                                       # 飛ばされる
sweep(marks["slow"] + .1, 420, 210, .9, .2)
for k in range(6): add(fx, S[5] + k * .5, ding(2600, .08), .05)
for k in range(12): click(marks["h16"] + k * .06, .35)                                         # 書類が積まれる
add(fx, S[9] + 1.2, ding(988), .2)
mutes = [(marks["fly"], S[4]), (marks["zz"], S[5]), (marks["h16"], S[8])]
