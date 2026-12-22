#!/bin/sh
# swipepost: sh slides.sh <scene> <aantal> <map>  -> <scene>-n.jpg (4:5, Instagram/Facebook) en <scene>-n-tall.jpg (9:16, TikTok)
set -e; cd "$(dirname "$0")"; mkdir -p "$3"; node rec.js $1 $(seq 1 $2)
for n in $(seq 1 $2); do f=/tmp/r/d-$1/chk$((n-1)).jpg; cp $f "$3/$1-$n-tall.jpg"; ffmpeg -v error -y -i $f -vf crop=1080:1350:0:285 -q:v 2 "$3/$1-$n.jpg"; done
