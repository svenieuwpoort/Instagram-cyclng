#!/bin/sh
# sh make.sh <scene> <uit.mp4>   beelden tekenen, geluid maken, video van 1080x1920
set -e
cd "$(dirname "$0")"; n=$1; uit=$2; mkdir -p "$(dirname "$uit")"
node rec.js "$n"
snd=sound/${n}.py; [ -f "$snd" ] || snd=../race3d/${n}_sound.py
python3 "$snd" /tmp/r/$n.wav
ffmpeg -y -loglevel error -framerate 12 -i /tmp/r/d-$n/f%04d.jpg -i /tmp/r/$n.wav -r 24 -c:v libx264 -preset fast -crf 21 -maxrate 14M -bufsize 28M -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart "$uit"
ffprobe -v error -show_entries stream=codec_name,width,height,duration -of csv=p=0 "$uit"
