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
 ("In this world... your shadow does what you secretly want to do.",.95,.6),
 ("Most shadows are harmless. The principal's shadow eats cake. The coach's shadow takes naps.",1.04,.45),
 ("But Leo had a problem.",.95,.45),
 ("Leo was the shyest kid in school.",1.0,.4),
 ("And his shadow... was not shy at all.",.95,.5),
 ("Every time Mia walked by, his shadow danced.",1.0,.4),
 ("It waved. It flexed. It blew kisses.",.95,.45),
 ("Everyone could see it. Including Mia.",.98,.55),
 ("Leo wanted to disappear.",.9,.6),
 ("At the school dance, Leo stood alone by the wall... while his shadow danced like a superstar.",1.02,.45),
 ("Then Mia walked right up to him.",.98,.4),
 ("\"Your shadow's a great dancer,\" she said. \"What about you?\"",1.0,.5),
 ("Leo took a deep breath... and for once, he danced too.",.95,.55),
 ("And Mia's shadow? It was holding his hand.",.92,.6),
 ("What would your shadow do?",.92,1.8),
]
sr=24000; t=.5; out=[np.zeros(int(t*sr),np.float32)]; lines=[]
for i,(txt,sp,p) in enumerate(L):
    print(k.tokenizer.phonemize(txt,"en-us")[:60]) if i in (1,) else None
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
