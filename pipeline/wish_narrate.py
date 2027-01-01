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
 ("In this world... at midnight on New Year's, every pet gets one wish.",.95,.6),
 ("Most pets wish for snacks.",1.02,.4),
 ("Mr. Whiskers wished to be the boss of the house.",1.02,.45),
 ("Biscuit wished for infinite tennis balls.",1.02,.35),
 ("He regrets nothing.",1.0,.6),
 ("But Max's dog, Pepper, was really old.",.95,.45),
 ("She slept all day... and her tail barely wagged anymore.",.95,.45),
 ("Max was scared this was their last New Year's together.",.93,.6),
 ("Three.",.85,.45),
 ("Two.",.85,.45),
 ("One.",.85,.5),
 ("Pepper looked at Max... and made her wish.",.93,.5),
 ("But nothing happened.",.92,.8),
 ("The next morning, there was a puppy at the door.",.98,.5),
 ("Pepper had wished... that Max would never be lonely.",.92,.6),
 ("And for the first time in months... Pepper's tail wagged.",.92,.7),
 ("What would YOUR pet wish for?",.92,1.8),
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
sf.write("wish_narration.wav",v,sr); json.dump(lines,open("wish_lines.json","w"),indent=0)
for i,l in enumerate(lines): print(i,l['start'],l['end'],l['text'][:40])
print("total",round(t,2))
