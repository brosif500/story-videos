import numpy as np, soundfile as sf, json
from scipy.signal import butter, sosfilt, resample_poly
# Icarus - mythic lyre + strings score, flight lift, tense climb, sad fall; SFX; ducked mix -> mix.wav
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
Dm=[[50,53,57],[46,50,53],[43,46,50],[45,49,52]]          # Dm Bb Gm A
LIFT=[[50,54,57],[55,59,62],[47,50,54],[57,61,64]]        # D G Bm A (major lift)
SAD=[[50,53,57],[46,50,53],[48,52,55],[45,49,52]]
# arrangement
arps(0,ls(5),Dm,.06,.3); chords(ls(1)-.2,ls(5),Dm,.035)
add(mus,ls(4)+1.5,boom(),.35)
# jump: silence-ish riser then lift
k=np.arange(int((ls(6)-ls(5))*sr))/sr; add(mus,ls(5),hp(rng.standard_normal(len(k)),2000)*(k/k[-1])**2,.12)
add(mus,ls(6),boom(),.4)
chords(ls(6),ls(8),LIFT,.06,2.2,12); arps(ls(6),ls(8),LIFT,.08,.22,2.2)
mel=[(0,74),(.44,76),(.88,78),(1.32,81),(2.2,83),(2.64,81),(3.08,78),(3.52,76)]
for t0,m in mel: add(mus,ls(7)+t0,pad(NOTE(m),.9,.05),.05)
# climb: tension pedal + rising notes
k=np.arange(int((ls(10)-ls(8))*sr))/sr; add(mus,ls(8),pad(NOTE(45),len(k)/sr,1.0),.07)
for j in range(10): add(mus,ls(8)+j*.55,lyre(NOTE(69+j)),.06)
add(mus,ls(10),boom(),.3)
# melting: high trembling strings
k=np.arange(int((ls(12)-ls(10))*sr))/sr; add(mus,ls(10),pad(NOTE(81),len(k)/sr,.3)*(1+.5*np.sin(2*np.pi*7*k)),.035)
# fall: big hit then sad chords to end
add(mus,FALL:=ls(12)+1.75-.35,boom(),.55)
chords(ls(12)+.2,D,SAD,.05,2.6)
for t0,m in [(ls(13),69),(ls(13)+.6,65),(ls(13)+1.2,62),(ls(14),69),(ls(14)+.5,67),(ls(14)+1.0,65),(ls(14)+1.6,62)]: add(mus,t0,lyre(NOTE(m+12),2.0),.07)
env=np.ones(n); i0=int((D-1.5)*sr); env[i0:]=np.linspace(1,0,n-i0); mus*=env
# SFX
def whoosh(dur=.6): k=np.arange(int(dur*sr))/sr; return bp(rng.standard_normal(len(k)),300,3000)*np.sin(np.pi*k/dur)**2
def flap(): k=np.arange(int(.25*sr))/sr; return lp(rng.standard_normal(len(k)),900)*np.exp(-k*14)
def wind(dur): k=np.arange(int(dur*sr))/sr; return bp(rng.standard_normal(len(k)),200,1400)*(.6+.4*np.sin(2*np.pi*.4*k))*np.minimum(k/.5,1)*np.minimum((dur-k)/.5,1)
def gullc(): k=np.arange(int(.35*sr))/sr; f=1800+500*np.sin(2*np.pi*3*k); return np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-k*6)*(1+np.sin(2*np.pi*30*k))*.5
def splash_s(): k=np.arange(int(1.6*sr))/sr; return bp(rng.standard_normal(len(k)),300,6000)*np.exp(-k*2.5)+np.sin(2*np.pi*(60+40*np.exp(-k*10))*k)*np.exp(-k*6)
def drip(): k=np.arange(int(.12*sr))/sr; return np.sin(2*np.pi*np.cumsum(900+2500*k)/sr)*np.exp(-k*30)
def sizzle(dur): k=np.arange(int(dur*sr))/sr; return hp(rng.standard_normal(len(k)),4000)*(.5+.5*np.sin(2*np.pi*11*k))*np.minimum(k/.3,1)
def tink(): k=np.arange(int(.8*sr))/sr; return np.sin(2*np.pi*2093*k)*np.exp(-k*6)
def gasp(): k=np.arange(int(.5*sr))/sr; return bp(rng.standard_normal(len(k)),600,2500)*np.minimum(k/.05,1)*np.exp(-k*5)
add(sfx,.3,tink(),.15)
add(sfx,ls(2)+.5,wind(5),.05)
add(sfx,ls(5)+.2,whoosh(.7),.35)
for j in range(4): add(sfx,ls(6)+j*.3,flap(),.35)
add(sfx,ls(6),whoosh(1.2),.3)
add(sfx,ls(6),wind(ls(12)-ls(6)),.08)
for j in range(9): add(sfx,ls(7)+j*.52,flap(),.18)
for t0 in (ls(7)+.6,ls(7)+1.9,ls(7)+3.1): add(sfx,t0,gullc(),.08)
for j in range(6): add(sfx,ls(8)+j*.3,flap(),.2)
add(sfx,ls(10)+.2,tink(),.12); add(sfx,ls(10)+1.0,tink(),.12)
add(sfx,ls(11),sizzle(1.8),.06)
for j in range(8): add(sfx,ls(11)+.1+j*.2,drip(),.12)
add(sfx,ls(11)+.3,gasp(),.15)
add(sfx,ls(12)-.1,whoosh(1.8),.4)
add(sfx,FALL,splash_s(),.55)
add(sfx,ls(13)+2.0,drip(),.15)
# mix with narration (ducked)
v,vsr=sf.read('narration.wav'); v=resample_poly(v,147,80); v=np.pad(v,(0,max(0,n-len(v))))[:n]
envv=lp(np.abs(v),5); duck=1-0.45*np.clip(envv/0.04,0,1)
mix=(mus*duck*0.55+sfx*0.9*np.clip(duck+.3,0,1))+v*1.0
mix=np.tanh(mix*1.1); mix=mix/np.abs(mix).max()*0.95
sf.write('mix.wav',np.stack([mix,mix],1),sr); print('ok',D)
