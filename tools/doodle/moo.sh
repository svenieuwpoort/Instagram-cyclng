#!/bin/sh
# The Weekly Moo: sh moo.sh <editie> <map> [test]   -> moo-<editie>.jpg (voorpagina) en moo-<editie>.mp4. Met test alleen proefbeelden in /tmp/w/moovideo.jpg
set -e; cd "$(dirname "$0")"; export EDITION=$1; mkdir -p "$2"
SIZE=1500x2120 SCALE=2 node rec.js moo 0 .17 .34
d=/tmp/r/d-moo; export IMGS=$d/chk0.jpg,$d/chk1.jpg,$d/chk2.jpg
if [ -n "$3" ]; then COLS=5 sh sheet.sh moovideo .1 .7 2 3.9 5 7 9 11 12.6 14.4 15.6 17; exit; fi
convert $d/chk0.jpg -resize 50% -quality 92 "$2/moo-$1.jpg"; sh make.sh moovideo "$2/moo-$1.mp4"
