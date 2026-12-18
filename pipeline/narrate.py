import json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
k = Kokoro("../swapday/tts/kokoro-v1.0.onnx", "../swapday/tts/voices-v1.0.bin")
N = 0.75*k.get_voice_style("am_fenrir") + 0.25*k.get_voice_style("am_onyx")
V = {"N":N,"MAX":k.get_voice_style("am_michael"),"NORA":k.get_voice_style("af_bella")}
L = [
 ("N","Every year, at exactly midnight on Swap Day, everyone on Earth switches bodies with whoever is standing closest to them.",1.1,.35),
 ("N","For twenty-four hours. No exceptions.",1.0,.5),
 ("N","So people got careful. Couples hold hands. Families huddle together.",1.08,.3),
 ("N","And nobody gets on an elevator at eleven fifty-nine.",1.0,.6),
 ("N","And of course, somebody turned it into a dating show.",1.05,.25),
 ("N","Swapped at First Sight!",0.95,.35),
 ("N","Two strangers. One tiny booth. At midnight they swap, and spend a whole day living each other's lives, on live TV.",1.1,.3),
 ("N","They can't meet face to face until the next midnight. Then they decide. Love... or never again.",1.05,.5),
 ("N","This year's contestants. Nora, a baker who cries at commercials.",1.05,.3),
 ("N","And Theo, who has never once been on time.",1.05,.3),
 ("N","Oh, and backstage, Biscuit. The show's mascot.",1.05,.5),
 ("N","The booth locks. The countdown starts.",1.05,.25),
 ("N","Three... two...",0.95,.2),
 ("N","Theo sneezes, and stumbles right out of the booth.",1.1,.45),
 ("N","Which makes the closest person to Nora... Max.",1.0,.25),
 ("N","The show's grumpy producer, who thinks love is fake.",1.05,.5),
 ("N","Midnight.",0.9,.6),
 ("N","Nora wakes up holding a clipboard. Max wakes up wearing an apron.",1.05,.35),
 ("N","The ratings explode.",1.0,.5),
 ("N","Max, stuck as Nora, has to run her bakery. He burns everything.",1.08,.25),
 ("N","And somehow, the customers love the burnt cookies.",1.05,.5),
 ("N","Nora, stuck as Max, has to run the show. She fires the rude host, and replaces him with Biscuit.",1.1,.5),
 ("N","They text all day. Insulting each other at first.",1.05,.3),
 ("N","Then... not so much.",0.92,.6),
 ("N","Max finds out Nora's bakery is about to close forever.",1.02,.35),
 ("N","Nora finds out Max only made the show because his parents met on Swap Day.",1.02,.6),
 ("N","Eleven fifty-nine P.M. The final reveal. The whole world is watching.",1.02,.3),
 ("N","They walk toward each other.",0.95,.5),
 ("N","Midnight. They swap back. And for the first time, Nora sees Max's real face.",1.0,.5),
 ("MAX","So... same time next year?",0.95,.35),
 ("NORA","How about tomorrow?",1.0,.7),
 ("N","Max's viewers lined up around the block, and saved the bakery.",1.05,.4),
 ("N","And Theo? Turns out, he swapped with the dog.",1.02,.3),
 ("N","He says it was the best day of his life.",1.0,1.4),
]
sr=24000; out=[np.zeros(int(.25*sr),np.float32)]; t=.25; lines=[]
for who,txt,sp,p in L:
    a,sr=k.create(txt,voice=V[who],speed=sp,lang="en-us"); a=a.astype(np.float32)
    nz=np.where(np.abs(a)>0.01)[0]; a=a[max(nz[0]-200,0):nz[-1]+800]
    if who!="N": a=a/np.abs(a).max()*0.8
    lines.append({"who":who,"text":txt,"start":round(t,3),"end":round(t+len(a)/sr,3)})
    out+=[a,np.zeros(int(p*sr),np.float32)]; t+=len(a)/sr+p
v=np.concatenate(out); v=v/np.abs(v).max()*0.9
sf.write("narration.wav",v,sr); json.dump(lines,open("lines.json","w"),indent=0)
for i,l in enumerate(lines): print(i,l['start'],l['end'],l['text'][:40])
