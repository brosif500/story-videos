import numpy as np, soundfile as sf, json
from scipy.signal import butter, sosfilt, resample_poly
# The Floor Is Lava - bouncy hook, tense ticking countdown, lava rumble + bubbling, warm grandpa theme; ducked mix -> mix.wav
L=json.load(open('lava_lines.json')); ls=lambda i:L[i]['start']; le=lambda i:L[i]['end']
sr=44100; D=round(le(18)+1.8,2); n=int(D*sr); rng=np.random.default_rng(11)
def lp(x,f): return sosfilt(butter(2,f,'low',fs=sr,output='sos'),x)
def hp(x,f): return sosfilt(butter(2,f,'high',fs=sr,output='sos'),x)
def bp(x,a,b): return sosfilt(butter(2,[a,b],'band',fs=sr,output='sos'),x)
mus=np.zeros(n); sfx=np.zeros(n)
def add(buf,s0,sig,g=1.0):
    i=int(s0*sr)
    if i>=n or i<0: return
    L2=min(len(sig),n-i); buf[i:i+L2]+=sig[:L2]*g
NOTE=lambda m:440*2**((m-69)/12)
def lyre(f,dur=1.2): k=np.arange(int(dur*sr))/sr; return (np.sin(2*np.pi*f*k)+.5*np.sin(4*np.pi*f*k)+.2*np.sin(6*np.pi*f*k))*np.exp(-k*3.5)*np.minimum(k/.004,1)
def pad(f,dur,att=.6):
    k=np.arange(int(dur*sr))/sr; x=sum(np.sin(2*np.pi*f*(1+d)*k+ph) for d,ph in ((0,0),(.003,1),(-.003,2)))
    x+= .35*sum(np.sin(4*np.pi*f*(1+d)*k) for d in (.002,-.002)); env=np.minimum(k/att,1)*np.minimum((dur-k)/.6,1); return lp(x,2500)*env
def boom(): k=np.arange(int(1.6*sr))/sr; return np.sin(2*np.pi*(40+30*np.exp(-k*6))*k)*np.exp(-k*2.2)
def chords(a,b,prog,g=.06,bar=2.4,oct=0):
    t=a;i=0
    while t<b-.05:
        d=min(bar,b-t)+.5
        for m in prog[i%len(prog)]: add(mus,t,pad(NOTE(m+oct),d),g)
        t+=bar;i+=1
def arps(a,b,prog,g=.07,step=.3,bar=2.4):
    t=a;i=0
    while t<b-.05:
        ch=prog[int((t-a)//bar)%len(prog)]; m=[ch[0]+12,ch[1]+12,ch[2]+12,ch[1]+24][i%4]; add(mus,t,lyre(NOTE(m)),g); t+=step;i+=1
POP=[[48,52,55],[45,48,52],[41,45,48],[43,47,50]]      # C Am F G
SHY=[[45,48,52],[41,45,48],[43,47,50],[40,44,47]]
DANCE=[[45,48,52],[41,45,48],[48,52,55],[43,47,50]]
SWEET=[[53,57,60],[48,52,55],[50,53,57],[55,59,62]]
def chime(f,dur=1.4): k=np.arange(int(dur*sr))/sr; return (np.sin(2*np.pi*f*k)+.4*np.sin(2*np.pi*f*2.76*k)+.2*np.sin(2*np.pi*f*5.4*k))*np.exp(-k*3)
def kick(): k=np.arange(int(.3*sr))/sr; return np.sin(2*np.pi*(50+90*np.exp(-k*30))*k)*np.exp(-k*9)
def snare(): k=np.arange(int(.2*sr))/sr; return bp(rng.standard_normal(len(k)),1500,7000)*np.exp(-k*18)
def hat(): k=np.arange(int(.05*sr))/sr; return hp(rng.standard_normal(len(k)),7000)*np.exp(-k*80)
def pluck(f,dur=.35): k=np.arange(int(dur*sr))/sr; return (np.sign(np.sin(2*np.pi*f*k))*.4+np.sin(2*np.pi*f*k))*np.exp(-k*9)
def beat(a,b,bpm=118,g=1.0,full=True):
    q=60/bpm;t=a;i=0
    while t<b:
        if i%4 in (0,2) or full and i%8==5: add(mus,t,kick(),.35*g)
        if i%4 in (1,3): add(mus,t,snare(),.12*g)
        add(mus,t,hat(),.05*g); add(mus,t+q/2,hat(),.035*g); t+=q;i+=1
def bassline(a,b,prog,bpm=118,g=.12):
    q=60/bpm;t=a;i=0
    while t<b:
        ch=prog[int((t-a)//(q*4))%len(prog)]; add(mus,t,pluck(NOTE(ch[0]-12),.3),g); t+=q/2 if i%2 else q/2;i+=1
def bouncy(a,b,prog,bpm=118,g=.05):
    q=60/bpm;t=a;i=0
    while t<b:
        ch=prog[int((t-a)//(q*4))%len(prog)]; m2=[ch[0]+24,ch[1]+24,ch[2]+24,ch[1]+24][i%4]; add(mus,t,pluck(NOTE(m2),.25),g); t+=q/2;i+=1
def wordT(i,word):
    l=L[i]; ws=[w for w in l['text'].replace('...','…').split(' ') if w]; tot=sum(len(w)+1.5 for w in ws); t=l['start']
    for w in ws:
        if ''.join(c for c in w.lower() if c.isalpha() or c=="'").startswith(word): return t
        t+=(l['end']-l['start'])*(len(w)+1.5)/tot
    return l['start']


LAVA=le(12)+.08; LEAPC=wordT(4,'couch')+.1
TENSE=[[45,48,52],[44,48,51],[41,45,48],[40,44,47]]
# hook: bouncy pop
bouncy(0,ls(5)-.1,POP,124,.045); bassline(0,ls(5)-.1,POP,124,.08); beat(ls(1)-.1,ls(5)-.2,124,.45,False)
# tonight: tense pads + rising pulse
chords(ls(5)-.2,LAVA,TENSE,.05,2.0); arps(ls(6),LAVA,TENSE,.03,.25,2.0)
q=.5;t=ls(6)
while t<LAVA-.05: add(mus,t,kick(),.22+.25*(t-ls(6))/(LAVA-ls(6))); t+=q if t<ls(10) else .25
# after: warm sweet theme
chords(LAVA+.6,D,SWEET,.05,2.4); arps(ls(15)-.3,D,SWEET,.03,.4,2.4)
for j,m in enumerate([72,76,79,84]): add(mus,ls(17)+.9+j*.12,chime(NOTE(m)),.06)
env=np.ones(n); i0=int((D-1.2)*sr); env[i0:]=np.linspace(1,0,n-i0); mus*=env
# SFX
def tick(f=2400): k=np.arange(int(.04*sr))/sr; return np.sin(2*np.pi*f*k)*np.exp(-k*120)
def beep(f=1800,d=.12): k=np.arange(int(d*sr))/sr; return np.sign(np.sin(2*np.pi*f*k))*.5*np.minimum(1,(d-k)/.01)
def rumble(d): k=np.arange(int(d*sr))/sr; x=lp(rng.standard_normal(len(k)),140); return x*np.minimum(k/.3,1)
def bubbles(d,rate=7):
    x=np.zeros(int(d*sr))
    for _ in range(int(d*rate)):
        i=int(rng.uniform(0,d-.15)*sr); k=np.arange(int(.09*sr))/sr; f=rng.uniform(180,420)*(1+k*6); b=np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-k*40); x[i:i+len(b)]+=b*rng.uniform(.4,1)
    return x
def whoosh(d=.9): k=np.arange(int(d*sr))/sr; return bp(rng.standard_normal(len(k)),300,3000)*np.sin(np.pi*k/d)**2
def boing(): k=np.arange(int(.45*sr))/sr; f=260*(1+.6*np.sin(2*np.pi*9*k)*np.exp(-k*4))*np.exp(-k*1.2); return np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-k*4)
def step(): k=np.arange(int(.06*sr))/sr; return lp(rng.standard_normal(len(k)),900)*np.exp(-k*60)
def scrape(d=.9): k=np.arange(int(d*sr))/sr; return bp(rng.standard_normal(len(k)),500,1800)*(.6+.4*np.sin(2*np.pi*23*k))*np.sin(np.pi*k/d)
def snore(d): k=np.arange(int(d*sr))/sr; return lp(rng.standard_normal(len(k)),300)*np.clip(np.sin(2*np.pi*.55*k),0,1)**2
def meow(): k=np.arange(int(.5*sr))/sr; f=600+250*np.sin(np.pi*k/.5); return (np.sin(2*np.pi*np.cumsum(f)/sr)+.3*np.sin(4*np.pi*np.cumsum(f)/sr))*np.sin(np.pi*k/.5)
# lava ambience: hook (on), off for ls(1)..ls(2), on, spreads on the couch leap, off at ls(5), on at LAVA
for a,b in [(0,ls(1)-.1),(ls(2)-.1,ls(4)-.1),(LEAPC,ls(5)-.1),(LAVA,D)]:
    add(sfx,a,rumble(b-a)*np.linspace(1,1,int((b-a)*sr)),.35); add(sfx,a,bubbles(b-a),.05)
add(sfx,LEAPC-.3,whoosh(1.2),.25); add(sfx,LAVA-.1,whoosh(1.3),.35); add(sfx,LAVA,boom(),.5)
# alarm beeps: shot 1 and the countdown
t=ls(1)
while t<ls(2)-.2: add(sfx,t,beep(1800),.06); t+=.4
t=ls(6)
while t<ls(10)-.1: add(sfx,t,tick(2600 if int((t-ls(6))/.5)%2 else 2000),.1); t+=.5
for i in (10,11,12): add(sfx,ls(i)-.02,beep(1400,.25),.1); add(sfx,ls(i)-.02,boom(),.25)
add(sfx,ls(2)-.05,snore(1.6),.25); add(sfx,ls(14),snore(1.6),.15); add(sfx,ls(3)+1.0,meow(),.05)
add(sfx,ls(4)+.1,boing(),.08); add(sfx,wordT(7,'jumped')+.55,boing(),.07)
for j in range(9): add(sfx,ls(8)+j*.15,step(),.25)
add(sfx,ls(9),scrape(1.0),.12)
for tt in (wordT(9,'helped')+.5,ls(10)+.5,ls(11)+.4,ls(12)+.35): add(sfx,tt,step(),.35)
v,vsr=sf.read('lava_narration.wav'); v=resample_poly(v,147,80); v=np.pad(v,(0,max(0,n-len(v))))[:n]
envv=lp(np.abs(v),5); duck=1-0.45*np.clip(envv/0.04,0,1)
mix=(mus*duck*0.55+sfx*0.9*np.clip(duck+.3,0,1))+v*1.0
mix=np.tanh(mix*1.1); mix=mix/np.abs(mix).max()*0.95
sf.write('mix.wav',np.stack([mix,mix],1),sr); print('ok',D)
