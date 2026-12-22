#!/bin/sh
# bundelt een scene: sh build.sh race  (three en esbuild staan in $W3/node_modules)
cd "$(dirname "$0")"; W3=${W3:-/home/claude/w3}; NODE_PATH=$W3/node_modules $W3/node_modules/.bin/esbuild $1.js --bundle --format=iife --outfile=/tmp/r/$1.bundle.js --log-level=error
