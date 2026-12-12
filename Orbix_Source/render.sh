set -e
for n in "$@"; do
 python3 build.py "$n"
 hyperframes check
 hyperframes render --workers 3 --no-browser-gpu --fps 30 -o "../base$n.mp4"
done
