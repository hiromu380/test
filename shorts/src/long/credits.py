"""python3 src/long/credits.py L03 → 説明欄に貼る写真の作者一覧（素材.md から。英数字の作者名だけにし、同じ用途と元ページは1回だけ）"""
import sys,re
o=[]
for l in open(f'src/{sys.argv[1]}/素材.md'):
    q=[x.strip() for x in l.strip().strip('|').split('|')]
    if len(q)>=4 and q[-1].startswith('http') and q[-1] not in ' '.join(o):o.append(f'{q[0]}：{q[-2]} {q[-1]}')
print('\n'.join(o))
