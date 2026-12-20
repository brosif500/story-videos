import json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
k = Kokoro("/home/claude/tts/kokoro-v1.0.onnx", "/home/claude/tts/voices-v1.0.bin")
N = 0.75*k.get_voice_style("am_fenrir") + 0.25*k.get_voice_style("am_onyx")
V = {"N":N}
# Pet Court — narrator C3 (faster setup lines, slower dramatic beats)
L = [
 ("N","In this world, pets get one day a year to sue their owners.",1.1,.35),
 ("N","It's called Pet Court. And today... is Pet Court.",1.05,.45),
 ("N","First up: Biscuit the dog. The charge? Fake ball throws.",1.08,.3),
 ("N","Forty-seven of them. Biscuit ran into a wall. Twice.",1.02,.4),
 ("N","Guilty! The owner must throw a real ball. Forever.",1.05,.5),
 ("N","Next: Mittens the cat. The charge? The red dot.",1.08,.3),
 ("N","Six years she chased it. It was never real.",0.98,.45),
 ("N","The owner tried to explain lasers. But the judge... was also a cat.",1.05,.45),
 ("N","Guilty. Sentence: one thousand chin scratches.",1.02,.55),
 ("N","And finally... Bubbles the goldfish.",0.95,.35),
 ("N","The charge?",1.0,.45),
 ("N","Everything.",0.88,.5),
 ("N","Tiny bowl. Same plastic castle. Being named Bubbles.",1.05,.4),
 ("N","The owner had no defense.",1.0,.45),
 ("N","Bubbles won. A bigger tank. A new castle. And... the house.",1.0,.5),
 ("N","So now Bubbles lives in the house... and the owner lives in the bowl.",0.98,.6,"lives"),
 ("N","So... what would your pet sue you for?",0.95,1.4),
]
sr=24000; out=[np.zeros(int(.25*sr),np.float32)]; t=.25; lines=[]
NEXT_START={15:47.609}  # keep later timing fixed (shots already rendered)
for i,(who,txt,sp,p,*fix) in enumerate(L):
    if fix:  # force short-i "lives" (lɪvz, not laɪvz)
        ph=k.tokenizer.phonemize(txt,"en-us").replace("lˈaɪvz","lˈɪvz")
        a,sr=k.create(ph,voice=V[who],speed=sp,lang="en-us",is_phonemes=True)
    else:
        a,sr=k.create(txt,voice=V[who],speed=sp,lang="en-us")
    a=a.astype(np.float32)
    nz=np.where(np.abs(a)>0.01)[0]; a=a[max(nz[0]-200,0):nz[-1]+800]
    lines.append({"who":who,"text":txt,"start":round(t,3),"end":round(t+len(a)/sr,3)})
    if i in NEXT_START: p=NEXT_START[i]-(t+len(a)/sr)
    out+=[a,np.zeros(int(p*sr),np.float32)]; t+=len(a)/sr+p
v=np.concatenate(out); v=v/np.abs(v).max()*0.9
sf.write("narration.wav",v,sr); json.dump(lines,open("lines.json","w"),indent=0)
for i,l in enumerate(lines): print(i,l['start'],l['end'],l['text'][:40])
print("total",round(t,2))
