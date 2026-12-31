import numpy as np, soundfile as sf, json
from scipy.signal import butter, sosfilt, resample_poly
# Midas - regal lyre/strings, sparkle gold hits, comic hunger, sad freeze, warm reunion; SFX; ducked mix -> mix.wav
L=json.load(open('lines.json')); ls=lambda i:L[i]['start']; le=lambda i:L[i]['end']
sr=44100; D=round(le(14)+1.8,2); n=int(D*sr); rng=np.random.default_rng(11)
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
CALM=[[50,54,57],[47,50,54],[43,47,50],[45,49,52]]     # D Bm G A
EERIE=[[45,48,52],[46,50,53],[45,48,52],[44,47,51]]
DARK=[[40,43,47],[36,40,43],[38,41,45],[35,39,42]]
HOPE=[[50,54,57],[43,47,50],[47,50,54],[45,49,52]]
def chime(f,dur=1.4): k=np.arange(int(dur*sr))/sr; return (np.sin(2*np.pi*f*k)+.4*np.sin(2*np.pi*f*2.76*k)+.2*np.sin(2*np.pi*f*5.4*k))*np.exp(-k*3)
def shimmer(t0,g=.06,n=8,base=84):
    for j in range(n): add(mus,t0+j*.05,chime(NOTE(base+[0,4,7,12,16,19,24,28][j%8])),g)
def whisper(dur): k=np.arange(int(dur*sr))/sr; return bp(rng.standard_normal(len(k)),1500,5000)*(.5+.5*np.sin(2*np.pi*3.3*k))*np.minimum(k/.3,1)*np.minimum((dur-k)/.3,1)
arps(0,ls(3),CALM,.06,.3); chords(0,ls(3),CALM,.035)
shimmer(ls(2)+.4,.05)
chords(ls(3)-.1,ls(6),EERIE,.045,2.0); add(mus,ls(3),whisper(ls(5)-ls(3)),.06)
k=np.arange(int((ls(6)-ls(5))*sr))/sr; add(mus,ls(5),hp(rng.standard_normal(len(k)),2000)*(k/k[-1])**2,.12)
add(mus,ls(6),boom(),.6)
chords(ls(6),ls(9)+.3,DARK,.06,1.6); arps(ls(6),ls(9),DARK,.05,.18,1.6)
for j,b in enumerate([0,.52,1.0,1.5]): add(mus,ls(7)-.1+b,boom(),.25)
add(mus,ls(9)+.15,boom(),.5)
chords(ls(9)+.4,ls(12),EERIE,.035,2.4)
add(mus,ls(12),boom(),.2); shimmer(ls(12),.07,14,79)
chords(ls(12),D,HOPE,.055,2.4,12); arps(ls(12),D,HOPE,.07,.26,2.4)
for t0,m2 in [(ls(13),74),(ls(13)+.5,78),(ls(13)+1.0,81),(ls(13)+1.6,86)]: add(mus,t0,pad(NOTE(m2),1.0,.05),.05)
env=np.ones(n); i0=int((D-1.5)*sr); env[i0:]=np.linspace(1,0,n-i0); mus*=env
def step(): k=np.arange(int(.08*sr))/sr; return lp(rng.standard_normal(len(k)),700)*np.exp(-k*50)
def creak(): k=np.arange(int(.9*sr))/sr; f=180+60*np.sin(2*np.pi*1.3*k); return np.sin(2*np.pi*np.cumsum(f)/sr)*(.5+.5*np.sign(np.sin(2*np.pi*35*k)))*np.minimum(k/.05,1)*np.exp(-k*2)*.5
def slam(): k=np.arange(int(.5*sr))/sr; return lp(rng.standard_normal(len(k)),500)*np.exp(-k*18)+np.sin(2*np.pi*70*k)*np.exp(-k*12)
def knock(): k=np.arange(int(.1*sr))/sr; return lp(rng.standard_normal(len(k)),1200)*np.exp(-k*45)
def swoosh(dur=1.2): k=np.arange(int(dur*sr))/sr; return bp(rng.standard_normal(len(k)),200,2500)*np.sin(np.pi*k/dur)**2
def rattle(dur): k=np.arange(int(dur*sr))/sr; return bp(rng.standard_normal(len(k)),800,3000)*(np.sin(2*np.pi*20*k)>0)*np.exp(-k*.5)
add(sfx,ls(3)+.5,rattle(1.2),.12)
for j in range(5): add(sfx,ls(4)-.1+j*.2,step(),.2)
add(sfx,ls(5)+.1,creak(),.25); add(sfx,ls(11)+.5,creak(),.2)
add(sfx,ls(6)-.1,swoosh(2.2),.4); add(sfx,ls(8),swoosh(2.5),.35)
add(sfx,ls(9)+.15,slam(),.6)
for t0 in [1.5,1.8,2.2,2.5]: add(sfx,ls(10)-.1+t0,knock(),.35)
# mix with narration (ducked)
v,vsr=sf.read('narration.wav'); v=resample_poly(v,147,80); v=np.pad(v,(0,max(0,n-len(v))))[:n]
envv=lp(np.abs(v),5); duck=1-0.45*np.clip(envv/0.04,0,1)
mix=(mus*duck*0.55+sfx*0.9*np.clip(duck+.3,0,1))+v*1.0
mix=np.tanh(mix*1.1); mix=mix/np.abs(mix).max()*0.95
sf.write('mix.wav',np.stack([mix,mix],1),sr); print('ok',D)
