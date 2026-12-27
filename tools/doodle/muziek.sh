#!/bin/sh
# sh muziek.sh <scene> <in.mp4> <uit.mp4>   nieuw geluid onder een bestaande video, beeld blijft precies gelijk (paar seconden werk)
set -e; cd "$(dirname "$0")"; w=$(mktemp -d); python3 sound/$1_sound.py $w/a.wav
lu=$(ffmpeg -hide_banner -nostats -i $w/a.wav -af ebur128 -f null - 2>&1 | grep 'I:' | tail -1 | awk '{print $2}')
af="volume=$(python3 -c "print(max(-6,min(10,-13.5-($lu))))")dB,alimiter=limit=0.93:level=false"
ffmpeg -y -loglevel error -i "$2" -i $w/a.wav -map 0:v -map 1:a -c:v copy -af "$af" -c:a aac -b:a 192k -ar 44100 -shortest -map_metadata -1 -movflags +faststart "$3"
echo "$1 $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$2") $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$3") wav $(ffprobe -v error -show_entries format=duration -of csv=p=0 $w/a.wav)"
