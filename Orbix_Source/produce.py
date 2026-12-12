from music import *
import textwrap,wave,numpy as np
def stamp(t):
 return '00:%02d:%02d,%03d'%(int(t//60),int(t%60),round(t*1000)%1000)
def audio(D):
 lines=[l.strip().split(' ',1)[1] for l in open('cues')]
 times=[.3,6.63,13.37,17.12,21.13,25.05,27.99,34.1,38.04,42.23,45.53,52.23,57.26,61.88,66.81,71.18,76.38,78.19,80.75,85]
 ids=range(19)
 hits=[-1.8,3.6,-12.95,-17.2,24.96,30.4,31.67,39.7,-42,46.96,-49,56.85,64.57,65.96,-71,-76.5,80.65,-83.7]
 if D==30:
  ids=[0,3,4,7,8,16,17,18];times=[.15,6.1,10.06,13.9,17.7,21,22.8,25.56,30];hits=[-1.8,3.6,-6.08,13.76,19.71,-21,25.49,-28.97]
 srt=[];voice=np.zeros(D*24000)
 for j,i in enumerate(ids):
  st=times[j];p=int(st*24000)
  with wave.open('Orbix_Assets/voz/%s.wav'%i) as f:x=np.frombuffer(f.readframes(f.getnframes()),'<i2')/32768.
  x=x/(np.mean(x*x)**.5)*.092
  n=min(len(x),int((times[j+1]-st-.14)*24000))
  if n<len(x):
   import subprocess
   x=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-f','f32le','-ar','24000','-i','-','-af','atempo='+str(len(x)/n),'-f','f32le','-'],input=x.astype('f').tobytes()),'f')
  voice[p:p+len(x)]=x
  parts={0:['Cuando una empresa crece,','también crece la complejidad de administrar su información corporativa.'],1:['Actas, poderes, accionistas y vencimientos','quedan dispersos entre documentos, correos y hojas de cálculo.'],6:['Identifica sus datos principales','y accede a los documentos que respaldan la información.']}.get(i,[lines[i]])
  a=st
  for part in parts:
   b=a+len(x)/24000*len(part)/sum(map(len,parts))
   srt.append(f'{len(srt)+1}\n{stamp(a)} --> {stamp(b)}\n'+textwrap.fill(part,46)+'\n');a=b
 name='../Orbix_Voz_Femenina_LATAM.wav' if D==85 else '../voz30.wav'
 if D==85:Path('../Orbix_Subtitulos_ES.srt').write_text('\n'.join(srt))
 with wave.open(name,'wb') as f:
  f.setparams((1,2,24000,0,'NONE','NONE'));f.writeframes((voice*31500/max(abs(voice))).astype('<i2').tobytes())
 mix(D,hits)
 fx='[1:a]apad=pad_dur=1,highpass=f=64,equalizer=f=280:t=q:w=1:g=-1.5,equalizer=f=3200:t=q:w=1:g=1.3,acompressor=threshold=0.18:ratio=2.2:attack=12:release=130:makeup=1.24,aresample=48000,pan=stereo|c0=c0|c1=c0,asplit[v][sc];[0:a]apad=pad_dur=1,volume=0.34[m];[m][sc]sidechaincompress=threshold=0.027:ratio=2.1:attack=14:release=400:mix=0.64[bed];[bed][v]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-14:LRA=8:TP=-1.9,aresample=48000[a]'
 ff('-i',f'../mix{D}.m4a','-i',name,'-filter_complex',fx,'-map','[a]','-c:a','aac','-b:a','224k','-t',str(D),f'../audio{D}.m4a')
for d in [85,30]:audio(d)
