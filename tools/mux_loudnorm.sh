#!/bin/sh
# Mux video + audio with -14 LUFS loudnorm WITHOUT -shortest frame truncation!
# Usage: sh tools/mux_loudnorm.sh <video_in.mp4> <audio_in.wav|mp3> <out.mp4>
set -e

if [ "$#" -lt 3 ]; then
  echo "Usage: sh tools/mux_loudnorm.sh <video_in.mp4> <audio_in.wav|mp3> <out.mp4>"
  exit 1
fi

VID="$1"
AUD="$2"
OUT="$3"

DUR=$(ffprobe -v error -select_streams v:0 -show_entries stream=duration -of default=nw=1:nk=1 "$VID")
echo "Muxing $VID (duration=${DUR}s) + $AUD -> $OUT (-14 LUFS, exact video frame count preserved)"

ffmpeg -y -hide_banner -loglevel warning \
  -i "$VID" -i "$AUD" \
  -map 0:v:0 -map 1:a:0 \
  -c:v copy \
  -af "apad,atrim=0:${DUR},loudnorm=I=-14:TP=-1.5:LRA=11" \
  -c:a aac -b:a 256k -ar 48000 -ac 2 \
  -movflags +faststart \
  "$OUT"

ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=width,height,r_frame_rate,nb_read_frames,duration -of default=noprint_wrappers=1 "$OUT"
