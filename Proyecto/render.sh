set -eo pipefail
cd "$(dirname "$0")"
for n in v 30 85; do
 case "$n" in
  85) f=Principal; d=85;;
  30) f=Breve; d=30;;
  v) f=Vertical; d=30;;
 esac
 node orbix.cjs "$n" | ffmpeg -v error -stats -y -f image2pipe -framerate 30 -vcodec mjpeg -i - -i "assets/mix$d.m4a" -map 0:v -map 1:a -c:a copy -threads 3 -c:v libx264 -crf 17 -preset veryfast -pix_fmt yuv420p -movflags +faststart "../Orbix_$f.mp4"
done
