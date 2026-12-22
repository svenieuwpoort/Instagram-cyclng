#!/bin/sh
# swipepost: sh slides.sh <scene> <aantal beelden> <map>   beeld n staat in de scene op t = n
# geeft <map>/<scene>-n.jpg (4:5, Instagram en Facebook) en <map>/<scene>-n-tall.jpg (9:16, TikTok)
set -e; cd "$(dirname "$0")"; mkdir -p /tmp/r "$3"; sh build.sh $1; node rec3.js $1 $(seq 1 $2)
for n in $(seq 1 $2); do f=/tmp/r/$1/chk$((n-1)).jpg; cp $f "$3/$1-$n-tall.jpg"; ffmpeg -v error -y -i $f -vf crop=1080:1350:0:285 -q:v 2 "$3/$1-$n.jpg"; done; ls "$3"
