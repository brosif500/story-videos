import json, numpy as np, soundfile as sf
from scipy.signal import resample_poly
from kokoro_onnx import Kokoro
k = Kokoro("/home/claude/tts/kokoro-v1.0.onnx", "/home/claude/tts/voices-v1.0.bin")
# Narrator C3 (0.75 fenrir + 0.25 onyx), Orpheus-style rework: a bit deeper/slower, 0.5 s lead-in
N = 0.75*k.get_voice_style("am_fenrir") + 0.25*k.get_voice_style("am_onyx")
FIX=[('pˈɜːsɪəs','pˈɜːsiəs')]
PITCH = 1.015
FAST = 1.08  # render faster then stretch -> ~4% deeper at the same pace
L = [
 ("One look at her eyes... and you turn to stone.",1.02,.4),
 ("Her name was Medusa. And her hair was made of snakes.",1.02,.45),
 ("A jealous king wanted Perseus gone, so he sent him to bring back her head.",1.08,.4),
 ("He had one rule. Never look at her face.",.95,.5),
 ("The gods gave him winged sandals... and a shield, polished like a mirror.",1.04,.45),
 ("Her cave was full of statues. Heroes who looked... just once.",.98,.5),
 ("Perseus walked in backwards, watching her in the shield.",1.0,.4),
 ("The snakes hissed. She whispered... look at me.",.94,.45),
 ("He almost did.",.9,.55),
 ("Instead, he swung... without ever looking.",.96,.4),
 ("And the cave went silent.",.92,.6),
 ("He flew home. The king laughed. So, where's my prize?",1.02,.4),
 ("Perseus opened the bag... and said, don't look.",.96,.5),
 ("The king looked.",.9,.7),
 ("Would YOU have looked?",.92,1.8),
]
sr=24000; t=.5; out=[np.zeros(int(t*sr),np.float32)]; lines=[]
for i,(txt,sp,p) in enumerate(L):
    
    ph=k.tokenizer.phonemize(txt,"en-us")
    for x,y in FIX: ph=ph.replace(x,y)
    a,sr=k.create(ph,voice=N,speed=sp*FAST/PITCH,lang="en-us",is_phonemes=True)
    a=resample_poly(a.astype(np.float64),1000,int(round(1000*PITCH))).astype(np.float32)
    nz=np.where(np.abs(a)>0.01)[0]; a=a[max(nz[0]-200,0):nz[-1]+800]
    lines.append({"who":"N","text":txt.replace('"',''),"start":round(t,3),"end":round(t+len(a)/sr,3)})
    p=p/1.05; out+=[a,np.zeros(int(p*sr),np.float32)]; t+=len(a)/sr+p
v=np.concatenate(out); v=v/np.abs(v).max()*0.9
sf.write("perseus_narration.wav",v,sr); json.dump(lines,open("perseus_lines.json","w"),indent=0)
for i,l in enumerate(lines): print(i,l['start'],l['end'],l['text'][:40])
print("total",round(t,2))
