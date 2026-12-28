#!/bin/sh
# sh make.sh <scene> <uit.mp4>   beelden tekenen, geluid maken, video van 1080x1920
set -e
cd "$(dirname "$0")"; n=$1; uit=$2; mkdir -p "$(dirname "$uit")"
rm -f /tmp/r/d-$n/f*.jpg; node rec.js "$n"
python3 sound/${n}_sound.py /tmp/r/$n.wav
# overal even hard: gemiddeld -13.5 LUFS, pieken afgetopt
lu=$(ffmpeg -hide_banner -nostats -i /tmp/r/$n.wav -af ebur128 -f null - 2>&1 | grep 'I:' | tail -1 | awk '{print $2}')
af="volume=$(python3 -c "print(max(-6,min(8,-13.5-($lu))))")dB,alimiter=limit=0.93:level=false"
ffmpeg -y -loglevel error -framerate ${FPS:-24} -i /tmp/r/d-$n/f%04d.jpg -i /tmp/r/$n.wav -r 24 -c:v libx264 -preset fast -crf 21 -maxrate 14M -bufsize 28M -pix_fmt yuv420p -af "$af" -c:a aac -b:a 192k -shortest -movflags +faststart "$uit"
ffprobe -v error -show_entries stream=codec_name,width,height,duration -of csv=p=0 "$uit"
