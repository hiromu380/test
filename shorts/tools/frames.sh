# 完成した動画から1秒ごとのコマを並べる。bash tools/frames.sh 042 → build/042/frames.jpg（左上から0秒、1秒、…。1段8コマ）
ffmpeg -v error -y -i "out/$1/short.mp4" -vf "fps=1,scale=240:-1,tile=8x$(( ($(ffprobe -v error -show_entries format=duration -of csv=p=0 "out/$1/short.mp4" | cut -d. -f1) + 8) / 8 ))" -frames:v 1 -q:v 3 "build/$1/frames.jpg" && echo "build/$1/frames.jpg"
