"""auto/コメント.md → build/zap/workflow.ts（Zapier の自動コメント）。もう書いた回（001〜010・1224）は入れない"""
import re,json,os
short={};lng={}
for x in open('auto/コメント.md'):
    q=[c.strip() for c in x.strip().strip('|').split('|')]
    if len(q)==2 and q[0] not in('回','---','題名の言葉'):
        (short if re.fullmatch(r'\d{3,4}|E\d+',q[0]) else lng)[q[0]]=q[1]
for k in ['%03d'%i for i in range(1,11)]+['1224']:short.pop(k,None)
d=lambda m:json.dumps(m,ensure_ascii=False,indent=2)
s=open('tools/comment/zap.ts').read().replace('/*SHORT*/{}',d(short)).replace('/*LONG*/{}',d(lng))
os.makedirs('build/zap',exist_ok=True);open('build/zap/workflow.ts','w').write(s);print(len(short),len(lng),len(s))
