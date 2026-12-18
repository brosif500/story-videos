import numpy as np, soundfile as sf, json
from scipy.signal import butter, sosfilt, resample_poly
sr=44100; D=116.2; n=int(D*sr); t=np.arange(n)/sr; rng=np.random.default_rng(5)
L=json.load(open('lines.json')); ls=lambda i:L[i]['start']; le=lambda i:L[i]['end']
def lp(x,f): return sosfilt(butter(2,f,'low',fs=sr,output='sos'),x)
def hp(x,f): return sosfilt(butter(2,f,'high',fs=sr,output='sos'),x)
def bp(x,a,b): return sosfilt(butter(2,[a,b],'band',fs=sr,output='sos'),x)
mus=np.zeros(n); sfx=np.zeros(n)
def add(buf,s0,sig,g=1.0):
    i=int(s0*sr); 
    if i>=n: return
    L2=min(len(sig),n-i); buf[i:i+L2]+=sig[:L2]*g
def pluck(f,dur=1.2,b=.996):
    N=int(sr/f); buf=rng.uniform(-1,1,N); out=np.zeros(int(dur*sr))
    for i in range(len(out)):
        out[i]=buf[i%N]; buf[i%N]=b*.5*(buf[i%N]+buf[(i+1)%N])
    return out*np.linspace(1,0,len(out))**.5
pc={}
def P(f,dur=1.0):
    key=(round(f,1),dur)
    if key not in pc: pc[key]=pluck(f,dur)
    return pc[key]
def tone(f,dur,decay=4,harm=(1,.3,.1)):
    k=np.arange(int(dur*sr))/sr; return sum(a*np.sin(2*np.pi*f*(i+1)*k) for i,a in enumerate(harm))*np.exp(-k*decay)
def kick(): k=np.arange(int(.25*sr))/sr; return np.sin(2*np.pi*(50+90*np.exp(-k*30))*k)*np.exp(-k*14)
def snare(): k=np.arange(int(.2*sr))/sr; return (hp(rng.standard_normal(len(k)),1500)*.7+np.sin(2*np.pi*190*k)*.4)*np.exp(-k*22)
def clap(): k=np.arange(int(.18*sr))/sr; x=bp(rng.standard_normal(len(k)),900,4000)*np.exp(-k*25); return x
def shaker(): k=np.arange(int(.06*sr))/sr; return hp(rng.standard_normal(len(k)),5000)*np.exp(-k*60)
NOTE=lambda m:440*2**((m-69)/12)
# chord progression C G Am F (midi roots)
prog=[[60,64,67],[55,59,62,67],[57,60,64],[53,57,60,65]]
bass=[36,43,45,41]
bpm=112; beat=60/bpm; bar=4*beat
def section_pop(a,b,energy=1.0,drums=True,melody=True):
    tt=a; bi=0
    while tt<b-.01:
        ch=prog[bi%4]
        for st in range(8): # eighth strums
            s0=tt+st*beat/2
            if s0>=b: break
            for j,m in enumerate(ch): add(mus,s0+j*.012,P(NOTE(m+12),.5),.09*energy*(1 if st%2==0 else .6))
        add(mus,tt,tone(NOTE(bass[bi%4]),bar*.9,1.2,(1,.5,.2)),.22*energy)
        add(mus,tt+2*beat,tone(NOTE(bass[bi%4]+7),bar*.4,2,(1,.5,.2)),.15*energy)
        if drums:
            for bt in range(4):
                if bt in (0,2): add(mus,tt+bt*beat,kick(),.5*energy)
                if bt in (1,3): add(mus,tt+bt*beat,clap(),.35*energy)
                for h in range(2): add(mus,tt+bt*beat+h*beat/2,shaker(),.12*energy)
        if melody:
            mel=[[76,74,72,74],[74,71,67,71],[72,76,79,76],[77,76,74,72]][bi%4]
            for q,m in enumerate(mel): add(mus,tt+q*beat,tone(NOTE(m),beat*1.2,3.5,(1,.2,.05)),.07*energy)
        tt+=bar; bi+=1
def section_soft(a,b,g=1.0):
    tt=a;bi=0
    while tt<b-.01:
        ch=prog[(bi+2)%4]
        for j,m in enumerate(ch): add(mus,tt+j*.35,tone(NOTE(m),bar*1.1,.8,(1,.15)),.07*g)
        add(mus,tt,tone(NOTE(bass[(bi+2)%4]),bar,0.6,(1,.3)),.14*g)
        tt+=bar;bi+=1
def magic(a,b,g=1.0): # twinkly music-box arpeggios
    tt=a;i=0
    while tt<b:
        m=[72,76,79,84,79,76][i%6]+(0 if (i//12)%2==0 else -3)
        add(mus,tt,tone(NOTE(m+12),1.2,3,(1,.4,.15)),.06*g); tt+=beat/2;i+=1
    section_soft(a,b,.8*g)
def roll(a,b,g=.5):
    tt=a
    while tt<b:
        add(sfx,tt,snare(),g*(0.4+0.6*(tt-a)/(b-a))); tt+=max(.045,.12-(tt-a)*.03)
# --- arrangement
magic(0,9.9)
section_pop(9.9,17.7,.55,drums=False,melody=True)
section_pop(17.7,44.3,1.0)
roll(44.4,47.6,.45)
section_pop(50.6,56.6,.6,drums=False,melody=False)
section_pop(58.0,76.8,1.0)
section_soft(76.8,90.4,1.2)
roll(93.0,97.05,.45)
section_soft(90.4,97.0,1.0)
magic(97.05,105.7,1.0)
section_pop(105.7,116.2,1.0)
# fade music ending
env=np.ones(n); i0=int(114.8*sr); env[i0:]=np.linspace(1,0,n-i0); mus*=env
# ---- SFX
def whoosh(dur=1.2): k=np.arange(int(dur*sr))/sr; x=bp(rng.standard_normal(len(k)),300,3000)*np.sin(np.pi*k/dur)**2; return x
def chime(): return sum(tone(NOTE(m),2.5,2,(1,.5,.25)) for m in (84,88,91,96))
def bell(): return tone(392,3,1.2,(1,.6,.4,.25,.15))
def ding(): return tone(NOTE(88),1.2,3,(1,.3))+tone(NOTE(84),1.2,3,(1,.3))*.0
def pop(): k=np.arange(int(.08*sr))/sr; return np.sin(2*np.pi*(900-500*k/.08)*k)*np.exp(-k*40)
def blip(f=1400): k=np.arange(int(.09*sr))/sr; return np.sin(2*np.pi*f*k)*np.exp(-k*35)
def cheer(dur=2.5): k=np.arange(int(dur*sr))/sr; x=bp(rng.standard_normal(len(k)),400,3500)*(np.minimum(k/.3,1)*np.minimum((dur-k)/1.0,1)); x*=1+.3*np.sin(2*np.pi*7*k+rng.uniform(0,6)); return x
def thud(): k=np.arange(int(.4*sr))/sr; return np.sin(2*np.pi*(70+60*np.exp(-k*20))*k)*np.exp(-k*9)
def sizzle(dur): k=np.arange(int(dur*sr))/sr; return hp(rng.standard_normal(len(k)),3000)*.6*np.minimum(k/.5,1)*np.minimum((dur-k)/.5,1)
for s0 in (3.2,ls(6)+3.0,ls(16)+.05,ls(28)+.15):
    add(sfx,s0-.5,whoosh(1.4),.35); add(sfx,s0,chime(),.12)
add(sfx,3.15,bell(),.25); add(sfx,ls(16),bell(),.3); add(sfx,ls(28),bell(),.3)
add(sfx,14.15,ding(),.2)
add(sfx,ls(5),cheer(2.4),.22); add(sfx,ls(5)-.05,chime(),.12)
for s0 in (ls(8)+1.6,ls(9)+.35,ls(10)+.9,ls(14)+2.1): add(sfx,s0,pop(),.3)
for s0 in (ls(12),ls(12)+.5): add(sfx,s0,thud(),.4)
add(sfx,ls(11),whoosh(.6),.2)
a,asr=sf.read('achoo.wav'); a=resample_poly(a,147,80); add(sfx,ls(13)+.02,a/np.abs(a).max(),.55)
add(sfx,ls(13)+1.85,thud(),.45)
add(sfx,ls(17)-.1,whoosh(.8),.12)
for i in range(6): add(sfx,ls(18)+i*.12,tone(NOTE(84+i*2),.3,10,(1,.3)),.12)
add(sfx,ls(18),cheer(1.6),.15)
add(sfx,ls(19)+.5,sizzle(6),.07)
add(sfx,ls(20)+1.6,chime(),.1)
add(sfx,ls(21)+3.0,thud(),.6); add(sfx,ls(21)+4.6,cheer(2.2),.2)
for s0 in [ls(22)+.2,ls(22)+1.0,ls(22)+1.9,ls(23)+.1,ls(23)+.7,ls(23)+1.3]: add(sfx,s0,blip(1500),.25)
add(sfx,ls(20)+1.0,pop(),.2)
add(sfx,ls(28)+.6,cheer(3.5),.25)
add(sfx,le(30)+.1,cheer(2.5),.2)
add(sfx,ls(31),cheer(2.5),.15)
add(sfx,ls(33),tone(NOTE(79),.5,6,(1,.4)),.0)
# ---- mix with narration (duck)
v,vsr=sf.read('narration.wav'); v=resample_poly(v,147,80); v=np.pad(v,(0,max(0,n-len(v))))[:n]
envv=lp(np.abs(v),5); duck=1-0.45*np.clip(envv/0.04,0,1)
mix=(mus*duck*0.5+sfx*0.9*np.clip(duck+.3,0,1))+v*1.0
mix=np.tanh(mix*1.1); mix=mix/np.abs(mix).max()*0.95
sf.write('mix.wav',np.stack([mix,mix],1),sr); print('ok')
