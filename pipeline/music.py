import numpy as np, soundfile as sf, json
from scipy.signal import butter, sosfilt, resample_poly
# Pet Court — bouncy comedy score + SFX + ducked mix -> mix.wav
L=json.load(open('lines.json')); ls=lambda i:L[i]['start']; le=lambda i:L[i]['end']
sr=44100; D=round(le(16)+1.9,3); n=int(D*sr); rng=np.random.default_rng(7)
def lp(x,f): return sosfilt(butter(2,f,'low',fs=sr,output='sos'),x)
def hp(x,f): return sosfilt(butter(2,f,'high',fs=sr,output='sos'),x)
def bp(x,a,b): return sosfilt(butter(2,[a,b],'band',fs=sr,output='sos'),x)
mus=np.zeros(n); sfx=np.zeros(n)
def add(buf,s0,sig,g=1.0):
    i=int(s0*sr)
    if i>=n or i<0: return
    L2=min(len(sig),n-i); buf[i:i+L2]+=sig[:L2]*g
def tone(f,dur,decay=4,harm=(1,.3,.1)):
    k=np.arange(int(dur*sr))/sr; return sum(a*np.sin(2*np.pi*f*(i+1)*k) for i,a in enumerate(harm))*np.exp(-k*decay)
def kick(): k=np.arange(int(.25*sr))/sr; return np.sin(2*np.pi*(50+90*np.exp(-k*30))*k)*np.exp(-k*14)
def snare(): k=np.arange(int(.2*sr))/sr; return (hp(rng.standard_normal(len(k)),1500)*.7+np.sin(2*np.pi*190*k)*.4)*np.exp(-k*22)
def clap(): k=np.arange(int(.18*sr))/sr; return bp(rng.standard_normal(len(k)),900,4000)*np.exp(-k*25)
def shaker(): k=np.arange(int(.06*sr))/sr; return hp(rng.standard_normal(len(k)),5000)*np.exp(-k*60)
NOTE=lambda m:440*2**((m-69)/12)
bpm=120; beat=60/bpm; bar=4*beat
# bouncy "tuba + pizzicato" comedy groove in F major
prog=[[65,69,72],[60,64,67],[62,65,69],[60,64,67,70]]; bass=[41,36,38,36]
def pizz(f,dur=.25): k=np.arange(int(dur*sr))/sr; return (np.sin(2*np.pi*f*k)+.4*np.sin(4*np.pi*f*k))*np.exp(-k*18)
def tuba(f,dur): k=np.arange(int(dur*sr))/sr; return lp(np.sign(np.sin(2*np.pi*f*k))*.5+np.sin(2*np.pi*f*k),600)*np.minimum(k/.02,1)*np.exp(-k*5)
def groove(a,b,e=1.0,drums=True,mel=True):
    tt=a;bi=0
    while tt<b-.01:
        ch=prog[bi%4]
        for q in range(4):
            if tt+q*beat>=b: break
            add(mus,tt+q*beat,tuba(NOTE(bass[bi%4]+(0 if q%2==0 else 7)),beat*.8),.22*e)
            for j,m in enumerate(ch): add(mus,tt+q*beat+beat/2,pizz(NOTE(m+12)),.05*e)
            if drums:
                add(mus,tt+q*beat,kick() if q%2==0 else clap(),(.4 if q%2==0 else .25)*e)
                add(mus,tt+q*beat+beat/2,shaker(),.1*e)
        if mel:
            ph=[[77,79,81,77],[76,74,72,0],[74,77,81,79],[76,72,70,72]][bi%4]
            for q,m in enumerate(ph):
                if m and tt+q*beat<b: add(mus,tt+q*beat,tone(NOTE(m),beat*.9,5,(1,.5,.25,.1)),.05*e)
        tt+=bar;bi+=1
def twinkle(a,b,g=1.0):
    tt=a;i=0
    while tt<b:
        m=[72,77,81,84,81,77][i%6]; add(mus,tt,tone(NOTE(m+12),1.0,3,(1,.4,.15)),.05*g)
        if i%8==0: add(mus,tt,tone(NOTE(bass[(i//8)%4]+12),bar,1.0,(1,.3)),.1*g)
        tt+=beat/2;i+=1
def suspense(a,b,g=1.0):
    tt=a
    while tt<b:
        add(mus,tt,tone(NOTE(38),beat*1.6,2,(1,.6,.3)),.2*g); add(mus,tt+beat,tone(NOTE(39),beat*.9,3,(1,.4)),.12*g); tt+=beat*2
def roll(a,b,g=.5):
    tt=a
    while tt<b: add(sfx,tt,snare(),g*(0.35+0.65*(tt-a)/(b-a))); tt+=max(.04,.11-(tt-a)*.05)
# --- arrangement
twinkle(0,ls(2))
groove(ls(2),ls(9),.8)
suspense(ls(9),ls(10)); roll(ls(10),ls(11)-.03,.4)
groove(ls(12),ls(15),.9)
twinkle(ls(15),D,1.0)
env=np.ones(n); i0=int((D-1.6)*sr); env[i0:]=np.linspace(1,0,n-i0); mus*=env
# ---- SFX
def whoosh(dur=.6): k=np.arange(int(dur*sr))/sr; return bp(rng.standard_normal(len(k)),400,3500)*np.sin(np.pi*k/dur)**2
def chime(): return sum(tone(NOTE(m),2.0,2.5,(1,.5,.25)) for m in (84,88,91,96))
def pop(): k=np.arange(int(.08*sr))/sr; return np.sin(2*np.pi*(900-500*k/.08)*k)*np.exp(-k*40)
def blip(f=1400): k=np.arange(int(.07*sr))/sr; return np.sin(2*np.pi*f*k)*np.exp(-k*40)
def thud(): k=np.arange(int(.4*sr))/sr; return np.sin(2*np.pi*(70+60*np.exp(-k*20))*k)*np.exp(-k*9)
def knock(): k=np.arange(int(.15*sr))/sr; return (bp(rng.standard_normal(len(k)),300,1800)*.8+np.sin(2*np.pi*220*k))*np.exp(-k*30)
def gavel(): return thud()*.8+np.pad(knock(),(0,int(.25*sr)))*1.0
def boing(): k=np.arange(int(.6*sr))/sr; f=180+120*np.sin(2*np.pi*9*k)*np.exp(-k*4); return np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-k*5)
def cheer(dur=2.5): k=np.arange(int(dur*sr))/sr; x=bp(rng.standard_normal(len(k)),400,3500)*(np.minimum(k/.3,1)*np.minimum((dur-k)/1.0,1)); return x*(1+.3*np.sin(2*np.pi*7*k))
def gasp(): k=np.arange(int(.9*sr))/sr; return bp(rng.standard_normal(len(k)),500,2500)*np.minimum(k/.08,1)*np.exp(-k*3)
def cricket(): k=np.arange(int(.12*sr))/sr; return np.sin(2*np.pi*4300*k)*(np.sin(2*np.pi*60*k)>0)*np.exp(-k*10)
def bloop(f=500): k=np.arange(int(.15*sr))/sr; return np.sin(2*np.pi*np.cumsum(f+1600*k)/sr)*np.exp(-k*25)
def sting(): return tone(NOTE(43),1.4,2,(1,.7,.4,.2))+tone(NOTE(50),1.4,2,(1,.5))*.6
G=[ls(1)+2.0,ls(4)+.12,ls(8)+.12,ls(14)+.12]
for g in G: add(sfx,g,gavel(),.7)
add(sfx,.2,chime(),.15)
for s0 in (ls(2)+.9,ls(5)+.85,ls(9)+.9): add(sfx,s0,whoosh(.4),.25); add(sfx,s0+.12,pop(),.3)
for s0 in (ls(3)+.02,ls(3)+1.57): add(sfx,s0,whoosh(.35),.25)
for s0 in (ls(3)+1.05,ls(3)+2.6): add(sfx,s0,thud(),.6); add(sfx,s0,boing(),.3)
add(sfx,ls(3)+1.4,blip(1700),.3); add(sfx,ls(3)+2.65,blip(1900),.3)
add(sfx,ls(4)+1.6,whoosh(.5),.3); add(sfx,ls(4)+1.35+1.7,boing(),.15)
for i in range(6): add(sfx,ls(6)+.2+i*.45,blip(2400),.12)
add(sfx,ls(7)+1.95+.9,sting(),.35)
for i in range(16): add(sfx,ls(8)+1.1+1.6*(i/16)**.5,blip(1200+i*40),.15)
add(sfx,ls(10)+.05,whoosh(1.0),.3)
add(sfx,ls(11),sting(),.45); add(sfx,ls(11),chime(),.12); add(sfx,ls(11)+.05,gasp(),.3)
for i in range(3): add(sfx,ls(12)+.05+i,whoosh(.35),.2); add(sfx,ls(12)+.2+i,pop(),.3)
for i in range(6): add(sfx,ls(13)+.3+i*.24,cricket(),.12)
add(sfx,ls(14)+.4,cheer(3.0),.3); add(sfx,ls(14)+.4,chime(),.12)
for s0 in (.85,1.55,2.45): add(sfx,ls(14)+s0,tone(NOTE(88),.6,6,(1,.3)),.15)
for i in range(5): add(sfx,ls(15)+2.1+i*.38,bloop(400+i*60),.2)
add(sfx,ls(16)+.1,chime(),.12)
# ---- mix with narration (duck)
v,vsr=sf.read('narration.wav'); v=resample_poly(v,147,80); v=np.pad(v,(0,max(0,n-len(v))))[:n]
envv=lp(np.abs(v),5); duck=1-0.45*np.clip(envv/0.04,0,1)
mix=(mus*duck*0.5+sfx*0.9*np.clip(duck+.3,0,1))+v*1.0
mix=np.tanh(mix*1.1); mix=mix/np.abs(mix).max()*0.95
sf.write('mix.wav',np.stack([mix,mix],1),sr); print('ok',D)
