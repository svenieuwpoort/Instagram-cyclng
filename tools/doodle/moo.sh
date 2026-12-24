#!/bin/sh
# The Weekly Moo: sh moo.sh <editie> <map> [test]   -> moo-<editie>.jpg (voorpagina) en moo-<editie>.mp4. Met test alleen proefbeelden in /tmp/w/moovideo.jpg
set -e; cd "$(dirname "$0")"; export EDITION=$1; mkdir -p "$2"
SIZE=1500x2120 SCALE=2 node rec.js moo 0; convert /tmp/r/d-moo/chk0.jpg -resize 50% -quality 92 "$2/moo-$1.jpg"
if [ -n "$3" ]; then COLS=7 sh sheet.sh moovideo 0 .3 .9 1.2 2.5 3.9 4.8 6 7.4 8.6 9.6 11 12 13.1 14 15.5 16 16.6 17.6 19.4 19.75 20.2; exit; fi
sh make.sh moovideo "$2/moo-$1.mp4"
