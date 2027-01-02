import json, numpy as np, soundfile as sf
from scipy.signal import resample_poly
from kokoro_onnx import Kokoro
k = Kokoro("/home/claude/tts/kokoro-v1.0.onnx", "/home/claude/tts/voices-v1.0.bin")
# Narrator C3 (0.75 fenrir + 0.25 onyx), same settings as Medusa; Grandpa = bm_george (slow, lower), Mia = af_sky pitched up
N = 0.75*k.get_voice_style("am_fenrir") + 0.25*k.get_voice_style("am_onyx")
VO = {"N":(N,1.015,1.08),"G":(k.get_voice_style("bm_george"),.96,1.0),"M":(0.6*k.get_voice_style("af_sky")+0.4*k.get_voice_style("af_bella"),1.13,1.0)}
FIX=[("jˈuːzd","jˈuːst")]
L = [
 ("N","In this world... every night at eight, the floor turns into real lava.",.95,.55),
 ("N","Everyone gets ten seconds to get off the ground.",1.02,.4),
 ("N","Dad sleeps on the fridge.",1.0,.4),
 ("N","The cat thinks it's the best part of the day.",1.02,.4),
 ("N","And Mia always makes it to the couch first.",1.0,.6),
 ("N","But tonight... Grandpa was still in the kitchen.",.95,.4),
 ("N","And his knees don't jump anymore.",.93,.55),
 ("N","Mia didn't think. She jumped off the couch.",1.02,.3),
 ("N","She raced across the room...",1.04,.25),
 ("N","pushed a chair against the table... and helped him climb.",1.0,.35),
 ("N","Three.",.85,.42),
 ("N","Two.",.85,.42),
 ("N","One.",.85,.45),
 ("N","They made it. Just barely.",.95,.4),
 ("N","The whole floor glowed around them.",.95,.55),
 ("G","I used to carry you over this floor.",.88,.5),
 ("N","Mia squeezed his hand.",.98,.35),
 ("M","Now I carry you.",.92,.7),
 ("N","Where would YOU be at eight o'clock?",.92,1.8),
]
sr=24000; t=.5; out=[np.zeros(int(t*sr),np.float32)]; lines=[]
for i,(who,txt,sp,p) in enumerate(L):
    voice,PITCH,FAST=VO[who]
    ph=k.tokenizer.phonemize(txt,"en-us" if who!="G" else "en-gb")
    for x,y in FIX: ph=ph.replace(x,y)
    a,sr=k.create(ph,voice=voice,speed=sp*FAST/PITCH,lang="en-us" if who!="G" else "en-gb",is_phonemes=True)
    a=resample_poly(a.astype(np.float64),1000,int(round(1000*PITCH))).astype(np.float32)
    nz=np.where(np.abs(a)>0.01)[0]; a=a[max(nz[0]-200,0):nz[-1]+800]
    if who!="N": a=a*(.85 if who=="G" else .9)
    hop=sr//30; env=[round(float(np.sqrt(np.mean(a[j:j+hop]**2))),4) for j in range(0,len(a),hop)]
    d={"who":who,"text":txt.replace('"',''),"start":round(t,3),"end":round(t+len(a)/sr,3)}
    if who!="N": d["env"]=env
    lines.append(d)
    p=p/1.05; out+=[a,np.zeros(int(p*sr),np.float32)]; t+=len(a)/sr+p
v=np.concatenate(out); v=v/np.abs(v).max()*0.9
sf.write("lava_narration.wav",v,sr); json.dump(lines,open("lava_lines.json","w"))
for i,l in enumerate(lines): print(i,l['start'],l['end'],l['text'][:40])
print("total",round(t,2))
