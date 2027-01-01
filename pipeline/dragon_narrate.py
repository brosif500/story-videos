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
 ("In this world... every kid gets a dragon on their tenth birthday.",1.0,.45),
 ("And it grows as big as your courage.",.96,.5),
 ("Brad's dragon was the size of a bus.",1.02,.4),
 ("Jay's dragon flew him to school.",1.02,.45),
 ("Nora's dragon... was the size of a hamster.",.96,.45),
 ("It sneezed sparks... and hid in her hoodie.",1.0,.5),
 ("Nora was scared of everything.",.95,.4),
 ("Especially Brad.",.95,.6),
 ("Then one day, Brad took her little brother's kite.",.98,.4),
 ("And he started to cry.",.93,.55),
 ("Nora's hands were shaking... but she said, give it back.",.92,.5),
 ("And her dragon started to grow.",.95,.35),
 ("And grow.",.9,.35),
 ("And GROW.",.85,.7),
 ("Brad's dragon... hid behind Brad.",1.0,.6),
 ("Turns out, being brave doesn't mean you're not scared.",.93,.6),
 ("How big would YOUR dragon be?",.92,1.8),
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
sf.write("dragon_narration.wav",v,sr); json.dump(lines,open("dragon_lines.json","w"),indent=0)
for i,l in enumerate(lines): print(i,l['start'],l['end'],l['text'][:40])
print("total",round(t,2))
