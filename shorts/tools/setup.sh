#!/bin/bash
# まっさらな環境で動画を作れるようにする（フォント・声のエンジン）。何度実行してもよい。
cd "$(dirname "$0")/.." || exit 1
mkdir -p build
[ -d node_modules/@fontsource ] || npm ci --silent || exit 1
python3 -c "import numpy" 2>/dev/null || pip install -q --break-system-packages numpy || exit 1
for c in ffmpeg ffprobe montage node; do command -v $c >/dev/null || { echo "足りない道具: $c"; exit 1; }; done
if ! curl -s -m 3 http://127.0.0.1:50021/version >/dev/null; then
  docker info >/dev/null 2>&1 || (nohup dockerd >/tmp/dockerd.log 2>&1 &)
  for i in $(seq 40); do docker info >/dev/null 2>&1 && break; sleep 1; done
  docker start vv >/dev/null 2>&1 || { for i in 1 2 3; do docker pull -q voicevox/voicevox_engine:cpu-latest && break; sleep 10; done
    docker run -d --name vv -p 127.0.0.1:50021:50021 voicevox/voicevox_engine:cpu-latest >/dev/null || exit 1; }
  for i in $(seq 90); do curl -s -m 2 http://127.0.0.1:50021/version >/dev/null && break; sleep 1; done
fi
curl -s -m 5 http://127.0.0.1:50021/version >/dev/null && echo "準備できました" || { echo "声のエンジンが起動しません"; exit 1; }
