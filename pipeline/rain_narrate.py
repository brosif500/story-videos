import json, numpy as np, soundfile as sf
from scipy.signal import resample_poly
from kokoro_onnx import Kokoro
k = Kokoro("/home/claude/tts/kokoro-v1.0.onnx", "/home/claude/tts/voices-v1.0.bin")
# Narrator C3 (0.75 fenrir + 0.25 onyx), Orpheus-style rework: a bit deeper/slower, 0.5 s lead-in
N = 0.75*k.get_voice_style("am_fenrir") + 0.25*k.get_voice_style("am_onyx")
FIX=[]
PITCH = 1.015
FAST = 1.08  # render faster then stretch -> ~4% deeper at the same pace
L = [
 ("In this world... every time you lie, it rains. Just on you.",.95,.6),
 ("Little lies get a drizzle. Big lies get a thunderstorm.",1.02,.5),
 ("Sam thought he was way too smart to get wet.",1.02,.45),
 ("\"I didn't eat the cookies.\" Drizzle.",1.0,.45),
 ("\"I did my homework.\" Pouring rain.",1.0,.45),
 ("\"The dog ate it.\" Thunder.",1.0,.55),
 ("The dog looked very offended.",1.0,.5),
 ("His mom just handed him a towel.",1.0,.6),
 ("But one evening, Sam found his dad sitting on the porch... soaking wet.",.98,.45),
 ("\"I'm fine, buddy,\" Dad said. \"Everything's fine.\"",.95,.4),
 ("The storm got worse.",.92,.6),
 ("So Sam grabbed an umbrella... and sat down next to him.",.97,.45),
 ("\"You don't have to be fine, Dad.\"",.92,.6),
 ("Dad hugged him... and for the first time all week, the sun came out.",.95,.6),
 ("What lie would get YOU soaked?",.92,1.8),
]
sr=24000; t=.5; out=[np.zeros(int(t*sr),np.float32)]; lines=[]
for i,(txt,sp,p) in enumerate(L):
    print(k.tokenizer.phonemize(txt,"en-us")[:60]) if False else None
    ph=k.tokenizer.phonemize(txt,"en-us")
    for x,y in FIX: ph=ph.replace(x,y)
    a,sr=k.create(ph,voice=N,speed=sp*FAST/PITCH,lang="en-us",is_phonemes=True)
    a=resample_poly(a.astype(np.float64),1000,int(round(1000*PITCH))).astype(np.float32)
    nz=np.where(np.abs(a)>0.01)[0]; a=a[max(nz[0]-200,0):nz[-1]+800]
    lines.append({"who":"N","text":txt.replace('"',''),"start":round(t,3),"end":round(t+len(a)/sr,3)})
    p=p/1.05; out+=[a,np.zeros(int(p*sr),np.float32)]; t+=len(a)/sr+p
v=np.concatenate(out); v=v/np.abs(v).max()*0.9
sf.write("narration.wav",v,sr); json.dump(lines,open("lines.json","w"),indent=0)
for i,l in enumerate(lines): print(i,l['start'],l['end'],l['text'][:40])
print("total",round(t,2))
