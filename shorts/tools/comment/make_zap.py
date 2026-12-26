"""auto/コメント.md と out/L*/youtube.md → build/zap/（Zapier の自動コメント。workflow.ts・lib/questions.ts・lib/credits.ts）
もう書いた回（001〜010・1224）は入れない。Zapier に入れたら、下書きの試し実行で creditsSha が下の表示と同じか見る"""
import re,json,os,glob
short={};lng={}
for x in open('auto/コメント.md'):
    q=[c.strip() for c in x.strip().strip('|').split('|')]
    if len(q)==2 and q[0] not in('回','---','題名の言葉'):
        (short if re.fullmatch(r'\d{3,4}|E\d+',q[0]) else lng)[q[0]]=q[1]
for k in ['%03d'%i for i in range(1,11)]+['1224']:short.pop(k,None)
d=lambda m:json.dumps(m,ensure_ascii=False,indent=2)
BY={"本日の苦情：「空を飛べない。羽つけて」":"019","本日の苦情：「地球が丸くて遠くが見えない」":"032","本日のご注文：「雲に乗りたい」":"E02"}
Q=f"""// 回の番号 → 最初のコメント。No.043・E04 からは説明欄の【窓口からの質問】を使う
export const SHORT: Record<string, string> = {d(short)};

// ロング：題名に入っている言葉 → 最初のコメント
export const LONG: Record<string, string> = {d(lng)};

// 題名が日付のまま公開されたとき用：説明欄の言葉 → 回の番号
export const BY_DESCRIPTION: Record<string, string> = {d(BY)};
"""
F='https://www.flickr.com/photos/';ph={};use={};full={}
for f in sorted(glob.glob('out/L*/youtube.md')):
    s=open(f).read();m=re.search(r'\n## (?:最初のコメントに入る写真の元ページ|固定コメント).*\n',s)
    if not m:continue
    t=s.split('## タイトル\n')[1].split('\n')[0];b=s[m.end():].strip().split('\n')
    assert b[0].startswith('▼写真の元ページ') and b[-1].endswith('/by/2.0/'),f
    k=next((k for k in lng if k in t),t.split('、')[0]);assert len(k)>5
    full[k]='\n'.join(b);use[k]=' '.join(str(ph.setdefault(l.replace(F,'~'),len(ph))) for l in b[1:-1])
H=next(iter(full.values())).split('\n')
assert all(v.split('\n')[0]==H[0] and v.split('\n')[-1]==H[-1] for v in full.values())
C=f"""import {{ createHash }} from "node:crypto";
import {{ SHORT, LONG, BY_DESCRIPTION }} from "./questions.ts";

// 写真1枚につき1行。~ は {F}
const PHOTOS = `{chr(10).join(ph)}`.split("\\n");

// ロング：題名に入っている言葉 → 使った写真の行番号（0から）
const USED: Record<string, string> = {d(use)};

const text = (key: string) =>
  [
    "{H[0]}",
    ...USED[key].split(" ").map((i) => PHOTOS[Number(i)].replace(" ~", " {F}")),
    "{H[-1]}",
  ].join("\\n");

export function findCredits(title: string): string {{
  const key = Object.keys(USED).find((k) => title.includes(k));
  return key ? text(key) : "";
}}

// 手元の元データと同じかを確かめる印
export const CREDITS_SHA = createHash("sha256")
  .update(Object.keys(USED).map((k) => `${{k}}\\n${{text(k)}}`).join("\\n\\n"))
  .update(JSON.stringify([SHORT, LONG, BY_DESCRIPTION]))
  .digest("hex")
  .slice(0, 16);
"""
assert '`' not in ''.join(ph) and '${' not in ''.join(ph) and '\\' not in ''.join(ph)
os.makedirs('build/zap/lib',exist_ok=True)
for n,x in(('workflow.ts',open('tools/comment/zap.ts').read()),('lib/questions.ts',Q),('lib/credits.ts',C)):open('build/zap/'+n,'w').write(x)
print(len(short),len(lng),len(ph),'枚',{k:len(v) for k,v in full.items()})
import subprocess
open('build/zap/t.mjs','w').write("import {findCredits,CREDITS_SHA} from './lib/credits.ts';console.log(JSON.stringify([CREDITS_SHA,findCredits(process.argv[2])]))")
for k,v in full.items():
    a=json.loads(subprocess.run(['node','--no-warnings','--experimental-strip-types','build/zap/t.mjs',k],capture_output=True,text=True,check=True).stdout);assert a[1]==v,k
print('creditsSha',a[0])
