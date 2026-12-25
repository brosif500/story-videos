import json, numpy as np, soundfile as sf
from scipy.signal import resample_poly
from kokoro_onnx import Kokoro
k = Kokoro("/home/claude/tts/kokoro-v1.0.onnx", "/home/claude/tts/voices-v1.0.bin")
# Narrator C3 (0.75 fenrir + 0.25 onyx), Orpheus-style rework: a bit deeper/slower, 0.5 s lead-in
N = 0.75*k.get_voice_style("am_fenrir") + 0.25*k.get_voice_style("am_onyx")
FIX=[("ˈaɪkɑːɹɹəs","ˈɪkəɹəs"),("aɪkɑːɹɹəs","ˈɪkəɹəs"),("dˈiːdæləs","dˈɛdələs")]
PITCH = 1.015
FAST = 1.08  # render faster then stretch -> ~4% deeper at the same pace
L = [
 ("His father built him wings... and gave him one warning.",.95,.55),
 ("Icarus and his dad, Daedalus, were trapped in a tower on the island of Crete, prisoners of a cruel king.",1.06,.35),
 ("So Daedalus gathered feathers, every single one the birds dropped... and stuck them together with wax.",1.03,.45),
 ("\"Not too low,\" he said. \"The sea will soak your wings.\"",1.0,.35),
 ("\"And never too high. The sun will melt the wax.\"",.95,.6),
 ("They jumped.",.95,.35),
 ("And they flew.",.9,.55),
 ("Over the waves, past the birds... for the first time in years, Icarus laughed.",1.0,.45),
 ("Higher. Just a little higher.",.92,.45),
 ("His father shouted his name... but the sky was so bright.",.98,.5),
 ("Then one feather fell. Then another.",.92,.4),
 ("The wax was melting.",.88,.65),
 ("Icarus fell into the sea... and his father flew on, alone.",.9,.8),
 ("He only had one rule.",.9,.6),
 ("Would you have flown higher?",.92,1.8),
]
sr=24000; t=.5; out=[np.zeros(int(t*sr),np.float32)]; lines=[]
for i,(txt,sp,p) in enumerate(L):
    print(k.tokenizer.phonemize(txt,"en-us")[:60]) if i in (1,2,7,12) else None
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
