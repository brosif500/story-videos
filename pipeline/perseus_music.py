import numpy as np, soundfile as sf, json
from scipy.signal import butter, sosfilt, resample_poly
# Perseus & Medusa - ominous lyre myth, cave tension + hiss, silence, stone crackle, heroic resolve; ducked mix -> mix.wav
L=json.load(open('perseus_lines.json')); ls=lambda i:L[i]['start']; le=lambda i:L[i]['end']
sr=44100; D=round(le(len(L)-1)+1.8,2); n=int(D*sr); rng=np.random.default_rng(11)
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


MYTH=[[50,53,57],[46,50,53],[48,52,55],[45,49,52]]     # Dm Bb C A
CAVE=[[50,53,57],[49,53,56],[48,51,55],[47,50,54]]     # chromatic descent
HERO=[[50,54,57],[55,59,62],[52,55,59],[57,61,64]]     # D G Em A
def whoosh(d=.6): k=np.arange(int(d*sr))/sr; x=rng.standard_normal(len(k)); return bp(x,300,2500)*np.sin(np.pi*k/d)**2
def hiss(d=.9): k=np.arange(int(d*sr))/sr; return bp(rng.standard_normal(len(k)),3500,9000)*np.minimum(k/.05,1)*np.exp(-k*2.5)*(1+.4*np.sin(2*np.pi*11*k))
def rumble(d): k=np.arange(int(d*sr))/sr; return lp(rng.standard_normal(len(k)),120)*np.minimum(k/.3,1)*np.minimum((d-k)/.2,1)
def crackle(d=1.2):
    x=np.zeros(int(d*sr))
    for _ in range(60):
        i=int(rng.random()*len(x)*.9); L2=int(.01*sr); x[i:i+L2]+=hp(rng.standard_normal(L2),1500)*np.exp(-np.arange(L2)/(.002*sr))*rng.random()
    return x+.6*rumble(d)
def shimmer(d=1.5): k=np.arange(int(d*sr))/sr; return sum(np.sin(2*np.pi*f*k)*np.exp(-k*2)*.3 for f in (1760,2217,2637,3520))*np.minimum(k/.02,1)
def laugh():
    x=np.zeros(int(1.0*sr))
    for j in range(4):
        k=np.arange(int(.14*sr))/sr; f=170-j*8; s=(np.sign(np.sin(2*np.pi*f*k))*.3+np.sin(2*np.pi*f*k))*np.sin(np.pi*k/.14); x[int(j*.19*sr):int(j*.19*sr)+len(k)]+=lp(s,1200)
    return x
def drum(a,b,step=.5,g=.2):
    t=a
    while t<b: add(mus,t,boom(),g); t+=step
# 0-10: ominous lyre + low drums; rule hits
chords(0,ls(4)-.1,MYTH,.055,2.4); arps(0,ls(4)-.1,MYTH,.045,.3,2.4); drum(0,ls(3),1.2,.18)
add(mus,ls(3)+.9,boom(),.5)
# journey: brighter lift for sandals/shield
chords(ls(4)-.1,ls(5),HERO,.05,1.8); arps(ls(4)-.1,ls(5),HERO,.045,.22,1.8)
# cave: dark descent, heartbeat speeding up
chords(ls(5)-.1,ls(9),CAVE,.05,2.0)
t=ls(5)
while t<wordT(9,'swung'):
    add(mus,t,kick(),.22); sp=.75-.4*(t-ls(5))/(wordT(9,'swung')-ls(5)); add(mus,t+.18,kick(),.12); t+=sp
# the swing: whoosh + shimmer, then silence until "silent" line ends
SW=wordT(9,'swung'); add(sfx,SW,whoosh(.5),.5); add(sfx,SW+.35,boom(),.5); add(sfx,SW+.4,shimmer(),.15)
# flight home + throne room
chords(ls(11)-.1,ls(12),MYTH,.05,1.6); arps(ls(11)-.1,ls(12),MYTH,.04,.25,1.6)
chords(ls(12),ls(13),CAVE,.05,1.2); t=ls(12)
while t<ls(13): add(mus,t,snare(),.04+.08*(t-ls(12))/(ls(13)-ls(12))); t+=.12
add(mus,ls(13)-.05,boom(),.55); add(sfx,ls(13),crackle(1.4),.45)
# resolve
chords(ls(14)-.5,D,HERO,.055,1.6); arps(ls(14)-.5,D,HERO,.04,.25,1.6)
for j,m in enumerate([74,78,81,86]): add(mus,ls(14)-.5+j*.12,chime(NOTE(m)),.05)
env=np.ones(n); i0=int((D-1.2)*sr); env[i0:]=np.linspace(1,0,n-i0); mus*=env
# sfx
add(sfx,wordT(1,'snakes'),hiss(1.0),.18)
add(sfx,ls(4)+.2,whoosh(.8),.25); add(sfx,wordT(4,'shield'),shimmer(1.0),.1)
add(sfx,ls(7),hiss(1.2),.28); add(sfx,ls(7)+.4,hiss(.8),.2)
add(sfx,ls(11)+.1,whoosh(1.0),.3); add(sfx,wordT(11,'laughed'),laugh(),.22)
add(sfx,wordT(12,'opened'),shimmer(1.2),.12)
v,vsr=sf.read('perseus_narration.wav'); v=resample_poly(v,147,80); v=np.pad(v,(0,max(0,n-len(v))))[:n]
envv=lp(np.abs(v),5); duck=1-0.45*np.clip(envv/0.04,0,1)
mix=(mus*duck*0.55+sfx*0.9*np.clip(duck+.3,0,1))+v*1.0
mix=np.tanh(mix*1.1); mix=mix/np.abs(mix).max()*0.95
sf.write('mix.wav',np.stack([mix,mix],1),sr); print('ok',D)
