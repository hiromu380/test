sweep(marks["warp"] + .05, 200, 1800, .5, .2); sweep(marks["warp"] + .5, 1500, 60, .5, .2)
add(fx, S[6], ding(988), .16)
for k in range(3): click(marks["wait"] + .3 + k * .5, .4)                                       # 時計
d = S[11] - marks["come"] - .1; q = tt(d)
add(fx, marks["come"] + .1, noise(d, 50) * (q / d) ** 1.5, .7); sweep(marks["come"] + .1, 60, 150, d, .2)
mutes = [(marks["warp"], S[4]), (marks["wait"], S[9]), (marks["come"], S[11])]
