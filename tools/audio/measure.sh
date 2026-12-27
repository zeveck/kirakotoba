#!/bin/bash
# length and number of separate sounds in each clip
for f in "$@"; do (d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f"); n=$(ffmpeg -hide_banner -i "$f" -af silencedetect=n=-35dB:d=0.12 -f null - 2>&1 | grep -oE 'silence_(start|end): [-0-9.]+' | tr '\n' ' '); echo "$(basename $f) ${d}s | $n") & done; wait
