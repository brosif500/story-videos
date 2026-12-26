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
KING=[[48,52,55],[53,57,60],[55,59,62],[48,52,55]]     # C F G C
TENSE=[[45,48,52],[41,45,48],[43,47,50],[40,44,47]]    # Am F G E
SAD=[[45,48,52],[41,45,48],[48,52,55],[40,44,47]]
WARM=[[53,57,60],[48,52,55],[50,53,57],[55,59,62]]     # F C Dm G
HG=ls(8)+1.55; T12B=ls(12)+1.45; UN=T12B+.75
def chime(f,dur=1.4): k=np.arange(int(dur*sr))/sr; return (np.sin(2*np.pi*f*k)+.4*np.sin(2*np.pi*f*2.76*k)+.2*np.sin(2*np.pi*f*5.4*k))*np.exp(-k*3)
def shimmer(t0,g=.06,n=8,base=84):
    for j in range(n): add(mus,t0+j*.05,chime(NOTE(base+[0,4,7,12,16,19,24,28][j%8])),g)
def boing(): k=np.arange(int(.5*sr))/sr; f=220*(1+.6*np.sin(2*np.pi*9*k)*np.exp(-k*4))*np.exp(-k*1.2); return np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-k*4)
# arrangement
arps(0,ls(6),KING,.06,.28); chords(0,ls(6),KING,.035)
add(mus,ls(4)+.8,boom(),.3)
# hunger -> food turns gold: tense
add(mus,ls(6)+.6,boing(),.12)
arps(ls(7)-.1,ls(9),TENSE,.05,.3); chords(ls(7)-.1,ls(9),TENSE,.04)
# freeze: hit + sad
add(mus,HG,boom(),.5)
chords(ls(9),T12B,SAD,.045,2.6)
for t0,m in [(ls(9)+.3,76),(ls(9)+.9,72),(ls(9)+1.5,69)]: add(mus,t0,lyre(NOTE(m),2.0),.07)
k=np.arange(int((T12B-ls(12))*sr))/sr; add(mus,ls(12),hp(rng.standard_normal(len(k)),2500)*(k/k[-1])**2,.08)
# reunion: warm major to end
chords(UN-.1,D,WARM,.055,2.4,12); arps(UN-.1,D,WARM,.07,.26,2.4)
for t0,m in [(UN,72),(UN+.5,76),(UN+1.0,79),(UN+1.6,84)]: add(mus,t0,pad(NOTE(m),1.0,.05),.05)
env=np.ones(n); i0=int((D-1.5)*sr); env[i0:]=np.linspace(1,0,n-i0); mus*=env
# gold sparkle hits
for t0 in [2.1, ls(3)-.1+.95, ls(4)-.1+.55, ls(7)-.1+.85, ls(7)-.1+2.0, ls(7)-.1+3.05, HG]: shimmer(t0,.07)
shimmer(ls(4)-.1+1.3,.06,16,79); shimmer(UN,.07,12,79); shimmer(ls(2),.05,10,88); shimmer(ls(13),.04,12,86)
# SFX
def step(): k=np.arange(int(.08*sr))/sr; return lp(rng.standard_normal(len(k)),700)*np.exp(-k*50)
def coin(): k=np.arange(int(.4*sr))/sr; f=3000+rng.random()*1500; return (np.sin(2*np.pi*f*k)+.6*np.sin(2*np.pi*f*1.5*k))*np.exp(-k*12)
def splash_s(dur=.9): k=np.arange(int(dur*sr))/sr; return bp(rng.standard_normal(len(k)),400,5000)*np.exp(-k*4)
def gasp(): k=np.arange(int(.5*sr))/sr; return bp(rng.standard_normal(len(k)),600,2500)*np.minimum(k/.05,1)*np.exp(-k*5)
def whoosh(dur=.6): k=np.arange(int(dur*sr))/sr; return bp(rng.standard_normal(len(k)),300,3000)*np.sin(np.pi*k/dur)**2
def stomach(): k=np.arange(int(.9*sr))/sr; f=70+25*np.sin(2*np.pi*3*k); return np.sin(2*np.pi*np.cumsum(f)/sr)*np.minimum(k/.1,1)*np.exp(-k*2)
for j in range(int((ls(5+1)-ls(5))*8)): add(sfx,ls(5)-.1+j*.13+rng.random()*.05,coin(),.06)
add(sfx,ls(6)+.3,stomach(),.4)
for j in range(int((HG-ls(8))/.18)): add(sfx,ls(8)-.1+j*.18,step(),.25)
add(sfx,HG+.05,gasp(),.18)
for j in range(5): add(sfx,ls(12)-.1+j*.17,step(),.3)
add(sfx,ls(12)-.1+.95,splash_s(),.35); add(sfx,ls(12)-.1+1.25,splash_s(.6),.25)
add(sfx,ls(2)-.1,whoosh(.8),.2); add(sfx,ls(12)-.1,whoosh(.5),.15)
# mix with narration (ducked)
v,vsr=sf.read('narration.wav'); v=resample_poly(v,147,80); v=np.pad(v,(0,max(0,n-len(v))))[:n]
envv=lp(np.abs(v),5); duck=1-0.45*np.clip(envv/0.04,0,1)
mix=(mus*duck*0.55+sfx*0.9*np.clip(duck+.3,0,1))+v*1.0
mix=np.tanh(mix*1.1); mix=mix/np.abs(mix).max()*0.95
sf.write('mix.wav',np.stack([mix,mix],1),sr); print('ok',D)
