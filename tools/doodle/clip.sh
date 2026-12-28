#!/bin/sh
# sh clip.sh <scene> <video> <uit.mp4>          echte video onder het papier (gat() in de scene), stift eroverheen
# sh clip.sh <scene> <video> proef 1 3.5 8      proefbeelden naast elkaar in /tmp/w/<scene>.jpg
# De regel '// KNIP a-b a-b' in de scene zegt welke stukken van de video achter elkaar komen, '// SCHUIF 300' hoeveel pixels hij omlaag gaat (standaard 90). Geluid van de video wordt niet gebruikt.
set -e
cd "$(dirname "$0")"; n=$1; v=$2; uit=$3; mkdir -p /tmp/r /tmp/w; o=/tmp/r/clip-$n.mp4
d=$(sed -n 's/^\/\/ SCHUIF //p' scenes/$n.js); d=${d:-90}; f=""; k=0; m=""; for s in $(grep -m1 '^// KNIP' scenes/$n.js | cut -c9-); do f="$f[0:v]trim=${s%-*}:${s#*-},setpts=PTS-STARTPTS[a$k];"; m="$m[a$k]"; k=$((k+1)); done
if [ ! -f $o ] || [ scenes/$n.js -nt $o ]; then ffmpeg -y -v error -i "$v" -an -filter_complex "${f}${m}concat=n=$k:v=1,fps=24,scale=1080:1920:flags=lanczos,unsharp=5:5:.4,pad=1080:$((1920+d)):0:$d,crop=1080:1920:0:0,setsar=1[v]" -map '[v]' -c:v libx264 -preset veryfast -crf 14 -pix_fmt yuv420p $o; fi
if [ "$uit" = proef ]; then shift 3; rm -f /tmp/r/d-$n/chk*; ALFA=1 node rec.js $n "$@"; i=0; g=""; for t in "$@"; do ffmpeg -y -v error -ss $t -i $o -i /tmp/r/d-$n/chk$i.png -filter_complex "[0:v][1:v]overlay=format=auto" -frames:v 1 /tmp/r/d-$n/p$i.jpg 2>/dev/null; [ -s /tmp/r/d-$n/p$i.jpg ] || convert /tmp/r/d-$n/chk$i.png /tmp/r/d-$n/p$i.jpg; g="$g /tmp/r/d-$n/p$i.jpg"; i=$((i+1)); done; montage $g -tile ${COLS:-6}x -geometry 330x587+4+4 /tmp/w/$n.jpg; rm -f /tmp/r/d-$n/p*.jpg; exit; fi
rm -f /tmp/r/d-$n/f*; ALFA=1 node rec.js $n
python3 sound/${n}_sound.py /tmp/r/$n.wav
lu=$(ffmpeg -hide_banner -nostats -i /tmp/r/$n.wav -af ebur128 -f null - 2>&1 | grep 'I:' | tail -1 | awk '{print $2}')
af="volume=$(python3 -c "print(max(-6,min(8,-13.5-($lu))))")dB,alimiter=limit=0.93:level=false"
ffmpeg -y -loglevel error -i $o -framerate ${FPS:-24} -i /tmp/r/d-$n/f%04d.png -i /tmp/r/$n.wav -filter_complex "[0:v]tpad=stop_mode=clone:stop_duration=30[b];[1:v]fps=24[p];[b][p]overlay=format=auto:shortest=1[v];[2:a]$af[a]" -map '[v]' -map '[a]' -c:v libx264 -preset fast -crf 20 -maxrate 14M -bufsize 28M -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart "$uit"
ffprobe -v error -show_entries stream=codec_name,width,height,duration -of csv=p=0 "$uit"
