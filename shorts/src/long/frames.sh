#!/bin/bash
# できあがった動画から、秒の一覧（標準入力、1行1つ）のコマを1枚の一覧にする: python3 src/long/at.py L03 a10 b16 | tr , '\n' | bash src/long/frames.sh L03 [列] [幅]
cd "$(dirname "$0")/../.."; F=$(ls build/venv/lib/python*/site-packages/imageio_ffmpeg/binaries/ffmpeg* 2>/dev/null | head -1); F=${F:-ffmpeg}; D=build/$1/fr; rm -rf $D; mkdir -p $D; i=0
while read x; do $F -nostdin -v error -ss $x -i ${V:-out/$1/long.mp4} -frames:v 1 -vf scale=${3:-560}:-1 $D/$(printf %03d $i).jpg -y; i=$((i+1)); done
C=${2:-5}; $F -nostdin -v error -y -i $D/%03d.jpg -vf "tile=${C}x$(( (i+C-1)/C ))" -frames:v 1 build/$1/frames.jpg; echo "$i 枚 build/$1/frames.jpg"
