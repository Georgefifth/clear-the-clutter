#!/bin/bash
set -eu
cd "$(dirname "$0")"
browser=$(node -p "require('playwright').chromium.executablePath()")
node_modules/.bin/remotion render index.jsx Lesson ../../submission/assets/demo.mp4 --browser-executable="$browser" --public-dir="$PWD/public" --concurrency=2 --timeout=100000 --offthreadvideo-threads=1 --offthreadvideo-cache-size-in-bytes=90000000 --codec=h264 --audio-codec=aac --overwrite
