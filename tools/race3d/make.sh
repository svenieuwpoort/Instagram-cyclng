#!/bin/sh
# alles in een keer: sh make.sh <scene> <uit.mp4>
set -e; cd "$(dirname "$0")"; mkdir -p /tmp/r; sh build.sh $1; python3 $1_sound.py /tmp/r/$1.wav; node rec3.js $1
ffmpeg -v error -y -framerate 12 -i /tmp/r/$1/f%04d.jpg -i /tmp/r/$1.wav -r 24 -c:v libx264 -preset fast -crf 21 -maxrate 14M -bufsize 28M -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart "$2"
ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height -of csv=p=0 "$2" | tr '\n' ' '; echo "$2"
