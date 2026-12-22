#!/bin/sh
# sh sheet.sh <scene> t1 t2 ...   proefbeelden naast elkaar in /tmp/w/<scene>.jpg
cd "$(dirname "$0")"; n=$1; shift; mkdir -p /tmp/w; rm -f /tmp/r/d-$n/chk*.jpg; node rec.js $n "$@" || exit 1
k=$#; f=""; i=0; while [ $i -lt $k ]; do f="$f /tmp/r/d-$n/chk$i.jpg"; i=$((i+1)); done; montage $f -tile ${COLS:-6}x -geometry 330x587+4+4 /tmp/w/$n.jpg
