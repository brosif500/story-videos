import json, numpy as np, soundfile as sf
from scipy.signal import resample_poly
from kokoro_onnx import Kokoro
k = Kokoro("/home/claude/tts/kokoro-v1.0.onnx", "/home/claude/tts/voices-v1.0.bin")
# Narrator C3 (0.75 fenrir + 0.25 onyx), Orpheus-style rework: a bit deeper/slower, 0.5 s lead-in
N = 0.75*k.get_voice_style("am_fenrir") + 0.25*k.get_voice_style("am_onyx")
FIX=[("mˈiːdəz","mˈaɪdəs")]
PITCH = 1.015
FAST = 1.08  # render faster then stretch -> ~4% deeper at the same pace
L = [
 ("He wished that everything he touched... would turn to gold.",.95,.6),
 ("King Midas already had the biggest palace in Greece. But it was never enough.",1.06,.4),
 ("So when a god offered him one wish, he didn't even think.",1.04,.5),
 ("He touched a rose. Gold.",.95,.45),
 ("His chair. Gold. His whole palace... gold!",.98,.45),
 ("Midas laughed. He was the richest man alive.",1.0,.55),
 ("Then he got hungry.",.95,.45),
 ("His bread turned to gold. His grapes turned to gold. Even his water.",1.02,.55),
 ("And then his little daughter ran in... and hugged him.",.95,.5),
 ("She didn't move.",.85,.9),
 ("Midas begged the god, \"Take it back! I'll give you everything!\"",1.0,.45),
 ("\"Wash your hands in the river,\" the god said.",.98,.45),
 ("He ran. He washed. And when he hugged her again... she hugged back.",.95,.6),
 ("To this day, they say that river still sparkles with gold.",.98,.6),
 ("What would you wish for?",.92,1.8),
]
sr=24000; t=.5; out=[np.zeros(int(t*sr),np.float32)]; lines=[]
for i,(txt,sp,p) in enumerate(L):
    print(k.tokenizer.phonemize(txt,"en-us")[:60]) if i in (1,5,10) else None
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
