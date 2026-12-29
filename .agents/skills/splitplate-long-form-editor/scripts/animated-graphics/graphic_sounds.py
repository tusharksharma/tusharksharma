"""The five soft sounds for the animated graphics, made from scratch (no downloads).
python3 graphic_sounds.py overlays.json SECONDS OUT.wav   one track with every sound at its graphic's start time
Mix OUT.wav under the voice as it is. The levels are already low. Needs numpy."""
import json,sys,wave
from pathlib import Path
import numpy as np
SR=48000
rng=np.random.default_rng(3)
def noise(n,lo,hi):
    f=np.fft.rfft(rng.standard_normal(n)); h=np.fft.rfftfreq(n,1/SR); y=np.fft.irfft(f*(h>lo)*(h<hi)/np.maximum(h,lo)**.7,n); return y/np.sqrt((y**2).mean())
def env(n,k): return np.exp(-np.arange(n)/SR*k)
def pop(f0,f1,d,k,g): n=int(d*SR); t=np.arange(n)/SR; ph=2*np.pi*np.cumsum(f0+(f1-f0)*np.minimum(1,t/.05))/SR; return np.sin(ph)*env(n,k)*g
def lay(L,d):
    o=np.zeros(int(d*SR)+9)
    for x,y in L: i=int(x*SR); o[i:i+len(y)]+=y[:len(o)-i]
    return o
S={"pop":lambda:pop(330,760,.13,34,.075),"tick":lambda:lay([(i*.09,pop(1500+90*i,1500,.02,190,.045)) for i in range(8)],.8),"thud":lambda:pop(150,58,.3,13,.2)+np.pad(noise(int(.05*SR),500,4000)*env(int(.05*SR),70)*.05,(0,int(.3*SR)-int(.05*SR))),"ding":lambda:sum(pop(f,f,.9,5,.04) for f in(1318,1976)),"spin":lambda:lay([(x,pop(900,700,.03,120,.06)) for x in .55+3.3*np.linspace(0,1,34)],5)}
if __name__=="__main__":
    fx=np.zeros(round(float(sys.argv[2])*SR))
    for o in json.loads(Path(sys.argv[1]).read_text()):
        if o["sfx"]: y=S[o["sfx"]](); i=round((o["start"]+(.1 if o["sfx"]=="thud" else 0))*SR); y=y[:len(fx)-i]; fx[i:i+len(y)]+=y
    w=wave.open(sys.argv[3],"wb"); w.setparams((2,2,SR,0,"NONE","")); w.writeframes((np.clip(np.stack([fx,fx],1),-1,1)*32767).astype("<i2").tobytes()); w.close(); print("wrote",sys.argv[3])
