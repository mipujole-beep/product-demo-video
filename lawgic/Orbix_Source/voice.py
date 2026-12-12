import numpy as np, wave, os
from kokoro_onnx import Kokoro
import onnxruntime as ort
opts=ort.SessionOptions()
opts.intra_op_num_threads=3
k=Kokoro.from_session(ort.InferenceSession("./models/full.onnx",sess_options=opts), "./models/voices-v1.0.bin")
def write(path,x):
 with wave.open(path,'wb') as f:
  f.setparams((1,2,24000,0,'NONE','NONE'));f.writeframes((x*32767).clip(-32767,32767).astype('<i2').tobytes())
v=np.load('./models/voices-v1.0.bin')
styles=[v['ef_dora']*.52+v['af_heart']*.33+v['if_sara']*.15,v['em_santa']*.68+v['am_michael']*.32,v['ef_dora']*.6+v['af_bella']*.4]
def say(t,i,speed=.91):
 x,sr=k.create(t,voice=styles[i],lang='es-419',speed=speed)
 return x
for i,l in enumerate(open("cues")):
 t=l.strip().split(" ",1)[1].replace("Orbix","Órbiks").replace("by","bai").replace("Hackathon de Lawgic 2026","jacatón de Lóyik dos mil veintiséis")
 x=say(t,0,.9)
 a=np.where(abs(x)>.009)[0];x=x[max(0,a[0]-1100):a[-1]+2300]
 print(i,round(len(x)/24000,2),flush=True)
 write('Orbix_Assets/voz/%d.wav'%i,x*.78/max(abs(x)))
