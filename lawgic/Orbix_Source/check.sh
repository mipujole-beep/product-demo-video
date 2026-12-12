set -e
cd ..
for f in Orbix_Product_Film_85s.mp4 Orbix_Social_9x16.mp4 Orbix_Product_Film_Subtitulado.mp4 Orbix_Product_Film_30s.mp4; do
 until ffprobe -v quiet "$f"; do sleep 3; done
 echo "$f"
 ffprobe -v error -show_entries stream=codec_name,width,height,channels,r_frame_rate,duration,nb_frames -of compact "$f"
 ffmpeg -nostdin -xerror -threads 2 -i "$f" -vf 'freezedetect=n=-55dB:d=6' -af ebur128=peak=true -f null - > /tmp/"$f".check 2>&1
 tail -16 /tmp/"$f".check|grep -E 'Peak:|I: '
done
