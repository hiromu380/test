SW = marks["off"] + .3; cues = {"sw": SW}
click(SW); q = tt(.85); add(fx, SW, noise(.85, 4) * (.5 + .5 * np.sin(2*np.pi*38*q)) * np.minimum(1, (.85 - q) * 10), .4); sweep(SW, 90, 240, .85, .25)  # 掘削
thud(marks["fall"], .5); sweep(marks["fall"] + .25, 900, 180, 1.0, .12)                       # 床が開く → 落下
def wind(a, b, up): q = tt(b - a); u = q / (b - a); add(fx, a, noise(b - a, 12)[:len(q)] * (u if up else 1 - u) ** 1.5, .3)
wind(S[5], marks["ctr"], True); wind(marks["ctr"], marks["arr"], False)
add(fx, marks["ctr"], ding(988), .25); add(fx, marks["ctr"] + .08, ding(1319), .25); add(fx, marks["x30"], ding(1319), .2)
for k, f in enumerate((784, 988, 1175, 1568)): add(fx, marks["arr"] + k * .07, ding(f), .18)
sweep(marks["back"], 700, 160, 1.0, .14); thud(marks["ever"], .5)
q = tt(1.3); add(fx, marks["sea"], noise(1.3, 9) * np.minimum(1, q * 14) * np.exp(-q * 2.2), .5)   # 海水
mutes = [(marks["off"], S[3]), (marks["fall"] - .1, marks["fall"] + .2), (marks["beat2"], marks["back"]), (marks["hold"], S[10]), (marks["hold2"], S[11])]
