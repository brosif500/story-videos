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
 ("She was given a beautiful box... and one rule. Never open it.",.95,.6),
 ("Pandora was the first woman on Earth. The gods gave her everything... a home, beauty, and a very curious mind.",1.06,.4),
 ("And one last gift, tied shut with a golden ribbon.",1.0,.5),
 ("Every night... she heard it whisper.",.9,.55),
 ("Just one peek. What could it hurt?",.98,.5),
 ("She lifted the lid...",.88,.4),
 ("And out flew every bad thing in the world.",.95,.45),
 ("Sickness. Anger. Jealousy. Fear.",.85,.5),
 ("They swarmed out the window, and spread across the whole world.",1.02,.5),
 ("She slammed the lid shut, crying.",.95,.7),
 ("But then... a tiny voice inside whispered, \"Let me out too.\"",.92,.5),
 ("Trembling, she opened it one last time.",.95,.45),
 ("And out flew a little glowing light.",.95,.5),
 ("Its name was Hope. And it's been with us ever since.",.92,.6),
 ("Would you have opened the box?",.92,1.8),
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
