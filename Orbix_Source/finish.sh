set -e
cd ..
for n in "$@"; do
 d=$n
 out=Orbix_Product_Film_${n}s
 if [ "$n" = vertical ]; then d=30; out=Orbix_Social_9x16; fi
 ffmpeg -v error -y -i "base$n.mp4" -i "audio$d.m4a" -map 0:v -map 1:a -vf "trim=start_frame=1,tpad=start=1:start_mode=clone,settb=1/30,setpts=N" -r 30 -c:v libx264 -threads 3 -crf 16 -preset veryfast -pix_fmt yuv420p -c:a copy -t "$d" -movflags +faststart "$out.mp4"
 if [ "$n" = 85 ]; then
 ffmpeg -v error -y -threads 3 -i "base85.mp4" -i audio85.m4a -map 0:v -map 1:a -vf "trim=start_frame=1,tpad=start=1:start_mode=clone,settb=1/30,setpts=N,subtitles=Orbix_Subtitulos_ES.srt:fontsdir=Orbix_Source/Orbix_Assets:force_style='FontName=Instrument Sans,FontSize=13,PrimaryColour=&H00EEF5F9,OutlineColour=&H003B2129,BorderStyle=3,Outline=2,Shadow=0,MarginV=22'" -c:v libx264 -threads 3 -crf 16 -preset veryfast -pix_fmt yuv420p -c:a copy -movflags +faststart submix.mp4
 ffmpeg -v error -y -i submix.mp4 -c copy -bsf:v setts=duration=512:pts=PTS:dts=DTS -movflags +faststart Orbix_Product_Film_Subtitulado.mp4
 fi
done
