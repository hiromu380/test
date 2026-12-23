for n in "$@"; do f=out/$n/short.mp4
i=$(ffprobe -v error -show_entries stream=codec_name,width,height,duration -of csv=p=0 $f | tr '\n' ' ')
ffmpeg -hide_banner -nostats -i $f -af "ebur128=peak=true,silencedetect=n=-45dB:d=0.9" -vf "scale=270:-1,blackdetect=d=0.2:pix_th=0.05,freezedetect=n=0.0003:d=1.3" -f null - 2> build/$n/chk.log
echo "$n $i| $(grep -E '^ +I:|Peak:' build/$n/chk.log | tr -s ' \n' ' ')"
grep -oE "silence_(start|end): [0-9.]+|black_start:[0-9.]+ black_end:[0-9.]+|freeze_(start|duration): [0-9.]+" build/$n/chk.log | tr '\n' ' '; echo; done
