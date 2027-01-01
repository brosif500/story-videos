import numpy as np, soundfile as sf, json
from scipy.signal import butter, sosfilt, resample_poly
# Midnight Wish - playful pets, soft sad pads, countdown ticks + fireworks, warm morning swell; ducked mix -> mix.wav
L=json.load(open('wish_lines.json')); ls=lambda i:L[i]['start']; le=lambda i:L[i]['end']
sr=44100; D=round(le(16)+1.8,2); n=int(D*sr); rng=np.random.default_rng(11)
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

HOOKFW=[-.4,.9,1.9,3.0]; MID=le(10)+.12; MIDFW=[MID,MID+.45,MID+.9,MID+1.5,MID+2.0]
WAG=wordT(15,'wagged')
bouncy(0,ls(5)-.1,POP,118,.045); bassline(0,ls(5)-.1,POP,118,.08); beat(ls(1)-.1,ls(5)-.1,118,.45,False)
chords(ls(5)-.2,ls(8),SHY,.05,2.4); arps(ls(6),ls(8),SHY,.03,.45,2.4)
chords(MID-.05,ls(12)+.3,SWEET,.05,2.0); arps(MID,ls(12),SWEET,.035,.25,2.0)
chords(ls(13)-.2,WAG,SWEET,.045,2.4); arps(ls(13)+.3,WAG,SWEET,.03,.4,2.4)
chords(WAG-.2,D,POP,.055,2.0); bouncy(WAG+.2,D,POP,118,.035); bassline(WAG+.2,D,POP,118,.06)
for j,m in enumerate([72,76,79,84,88]): add(mus,WAG-.1+j*.12,chime(NOTE(m)),.07)
env=np.ones(n); i0=int((D-1.2)*sr); env[i0:]=np.linspace(1,0,n-i0); mus*=env
def fwboom(): k=np.arange(int(1.4*sr))/sr; x=rng.standard_normal(len(k)); return (np.sin(2*np.pi*(55+40*np.exp(-k*9))*k)*np.exp(-k*5)+lp(x,1200)*np.exp(-k*7)*.6)
def crackle(dur=1.0):
    L2=int(dur*sr); x=np.zeros(L2)
    for _ in range(40):
        i=int(rng.uniform(0,.85)*L2); c=hp(rng.standard_normal(300),3000)*np.exp(-np.arange(300)/40); x[i:i+300]+=c[:max(0,min(300,L2-i))]
    return x*np.linspace(1,.3,L2)
def whistle(): k=np.arange(int(.55*sr))/sr; f=900+1400*k/.55; return np.sin(2*np.pi*np.cumsum(f)/sr)*np.sin(np.pi*k/.55)*.5
for t in HOOKFW:
    if t-.55>0: add(sfx,t-.55,whistle(),.05)
    if t>=0: add(sfx,t,fwboom(),.35); add(sfx,t+.15,crackle(),.08)
for t in MIDFW: add(sfx,t-.55,whistle(),.06); add(sfx,t,fwboom(),.45); add(sfx,t+.15,crackle(),.1)
def boing(): k=np.arange(int(.5*sr))/sr; f=220*(1+.6*np.sin(2*np.pi*9*k)*np.exp(-k*4))*np.exp(-k*1.2); return np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-k*4)
# tennis balls: boings while they rain down
for j in range(9): add(sfx,ls(3)+.5+j*.32,boing(),.07)
# clock ticks through the sad part, countdown hits
def tick(f=2400): k=np.arange(int(.04*sr))/sr; return np.sin(2*np.pi*f*k)*np.exp(-k*120)
t=ls(6)
while t<MID: add(sfx,t,tick(2600 if int((t-ls(6))/.5)%2 else 2000),.12); t+=.5
for i in (8,9,10): add(sfx,ls(i)-.02,boom(),.35); add(sfx,ls(i),chime(NOTE(84 if i<10 else 91),1.0),.06)
# wish sparkle
for j,m in enumerate([84,88,91,96,100,103]): add(sfx,wordT(11,'made')+j*.09,chime(NOTE(m),1.2),.04)
# morning: knock knock
def knock(): k=np.arange(int(.12*sr))/sr; return lp(rng.standard_normal(len(k)),700)*np.exp(-k*45)
for dt in (0,.2): add(sfx,ls(13)-.05+dt,knock(),.5)
v,vsr=sf.read('wish_narration.wav'); v=resample_poly(v,147,80); v=np.pad(v,(0,max(0,n-len(v))))[:n]
envv=lp(np.abs(v),5); duck=1-0.45*np.clip(envv/0.04,0,1)
mix=(mus*duck*0.55+sfx*0.9*np.clip(duck+.3,0,1))+v*1.0
mix=np.tanh(mix*1.1); mix=mix/np.abs(mix).max()*0.95
sf.write('mix.wav',np.stack([mix,mix],1),sr); print('ok',D)
