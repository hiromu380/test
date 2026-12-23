"""次に空いている公開日時を出す。python3 auto/slot.py 2027-01-02T09:00:00Z 2027-01-03T09:00:00Z …（Buffer で予約中・公開済みの dueAt を全部渡す）"""
import datetime as D, json, os, sys
s = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "state.json"), encoding="utf-8"))["settings"]
Z = D.timezone(D.timedelta(hours=9)); now = D.datetime.now(Z); h, m = map(int, s["post_time"].split(":"))
used = {D.datetime.fromisoformat(a.replace("Z", "+00:00")).astimezone(Z).date() for a in sys.argv[1:]}
day = max(now.date(), D.date.fromisoformat(s["first_day"]))
while day in used or D.datetime.combine(day, D.time(h, m), Z) < now + D.timedelta(hours=2): day += D.timedelta(1)
print(D.datetime.combine(day, D.time(h, m), Z).isoformat())
