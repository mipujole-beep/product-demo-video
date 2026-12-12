from pathlib import Path
import subprocess as sp,sys
def ff(*args):
 sp.run(['ffmpeg','-hide_banner','-loglevel','error','-y',*args],check=True)
def mix(d,hits):
 args=['-i','Orbix_Assets/music.mp3']
 fx=f'[0:a]atrim=duration={d},volume=0.44,afade=t=in:d=0.7,afade=t=out:st={d-1.4}:d=1.4'
 if d==90: fx+=",volume='if(between(t,14.4,15.6),0.24,1)':eval=frame"
 fx+='[music];'
 ins='[music]'
 for i,h in enumerate(hits,1):
  args+=['-i','Orbix_Assets/'+('bong' if h<0 else 'drop')+'_001.ogg']
  fx+=f'[{i}:a]volume=0.36,adelay={round(abs(h)*1000)}:all=1[h{i}];'
  ins+=f'[h{i}]'
 fx+=ins+f'amix=inputs={len(hits)+1}:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=10,aresample=48000[a]'
 ff(*args,'-filter_complex',fx,'-map','[a]','-c:a','aac','-b:a','192k','-t',str(d),f'../mix{d}.m4a')
