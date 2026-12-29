"""Split Plate animated graphics for full-screen long-form films. Timed to the spoken words.

python3 animated_graphics.py TIMELINE.json PLAN.py OUTDIR WIDTH RATE [n,n]
  TIMELINE.json  {"blocks":[{"words":[["One",0.12,0.36],...]}], "refs":[{"name","start","dur","cap"}], "marks":{...}}
  PLAN.py        one line per graphic: see example-plan.py
  WIDTH RATE     1280 30 for a preview, 3840 60 for the final
Writes one transparent .mov per graphic plus OUTDIR/overlays.json (file, start, dur, x, y, sound).
Needs Pillow, ffmpeg, and BarlowCondensed-ExtraBold.ttf beside this file."""
import json,math,subprocess,sys
from concurrent.futures import ProcessPoolExecutor
from functools import lru_cache
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
D=Path(__file__).resolve().parent; T=json.loads(Path(sys.argv[1]).read_text())
INK,CREAM,RED,LIME,GOLD,GREY=(33,27,24),(255,250,240),(200,58,44),(216,243,106),(240,168,48),(150,140,130)
BC=str(D/"BarlowCondensed-ExtraBold.ttf"); AR="/System/Library/Fonts/Supplemental/Arial Bold.ttf"
font=lru_cache(None)(lambda n,f:ImageFont.truetype(f,max(4,n)))
cl=lambda v,a=0,b=1:max(a,min(b,v)); ease=lambda u:1-(1-cl(u))**3
def spring(t): return 1-math.exp(-9*t)*math.cos(15*t) if t>0 else 0
class C:
    def __init__(s,w,h,k): s.k=k*2; s.w,s.h=w,h; s.im=Image.new("RGBA",(round(w*s.k),round(h*s.k)),(0,0,0,0)); s.d=ImageDraw.Draw(s.im)
    def r(s,x,y,w,h,rad,c,o=None,ow=0): s.d.rounded_rectangle([v*s.k for v in(x,y,x+w,y+h)],rad*s.k,fill=c,outline=o,width=round(ow*s.k))
    def card(s,x,y,w,h,c=CREAM,rad=26): 
        for i in range(4): s.r(x-4+i,y+6+i*2,w+8-2*i,h+6-i,rad,(0,0,0,38))
        s.r(x,y,w,h,rad,c)
    def tw(s,t,n,f=BC): return s.d.textlength(t,font(round(n*s.k),f))/s.k
    def t(s,x,y,t,n,c=INK,f=BC,a="lm"): s.d.text((x*s.k,y*s.k),t,font=font(round(n*s.k),f),fill=c,anchor=a)
    def l(s,p,c,w): s.d.line([(x*s.k,y*s.k) for x,y in p],fill=c,width=round(w*s.k),joint="curve"); [s.o(x,y,w/2,c) for x,y in (p[0],p[-1])]
    def o(s,x,y,r,c=None,o=None,w=0): s.d.ellipse([v*s.k for v in(x-r,y-r,x+r,y+r)],fill=c,outline=o,width=round(w*s.k))
    def arc(s,x,y,r,a,b,c,w): s.d.arc([v*s.k for v in(x-r,y-r,x+r,y+r)],a,b,fill=c,width=round(w*s.k))
    def p(s,p,c): s.d.polygon([(x*s.k,y*s.k) for x,y in p],fill=c)
    def check(s,x,y,r,u,c=(70,150,60)):
        s.o(x,y,r*min(1,spring(u) if u>0 else 0) if u>0 else 0.1,c)
        if u>.12: v=cl((u-.12)/.2); a,b,e=(x-r*.45,y),(x-r*.1,y+r*.38),(x+r*.5,y-r*.38); s.l([a,(a[0]+(b[0]-a[0])*min(1,v*2),a[1]+(b[1]-a[1])*min(1,v*2))]+([(b[0]+(e[0]-b[0])*(v*2-1),b[1]+(e[1]-b[1])*(v*2-1))] if v>.5 else []),CREAM,r*.2)
M=C(10,10,1); tw=lambda t,n,f=BC:M.tw(t,n,f)
# every kind returns (width,height,draw(c,t)); t is seconds since it appeared
def tag(text,sub=None,color=CREAM,size=92,ink=INK):
    w=max(tw(text,size),tw(sub,40,AR) if sub else 0)+110; h=size*1.32+(56 if sub else 0)
    def f(c,t):
        c.card(0,0,w,h,color); bh=(h-50)*ease(t/.45); c.r(24,25,12,max(1,bh),6,RED if color!=RED else CREAM); c.t(62,size*.66+(4 if sub else 0),text,size,ink if color!=RED else CREAM)
        if sub: c.t(64,h-44,sub,40,RED if color!=RED else CREAM,AR)
    return w,h,f
def count(a,b,label,pre="",suf="",at=.15,dur=1.1,size=170,color=CREAM):
    top=pre+f"{max(a,b):,}"+suf; w=max(tw(top,size),tw(label,46,AR))+130; h=size*1.05+90
    def f(c,t):
        u=ease((t-at)/dur); v=round(a+(b-a)*u); c.card(0,0,w,h,color); c.t(w/2,size*.62,f"{pre}{v:,}{suf}",size,RED,a="mm"); c.t(w/2,h-50,label,46,INK,AR,"mm"); c.r(50,h-20,(w-100)*u,8,4,LIME if color!=LIME else INK)
    return w,h,f
def lst(title,items,times,size=74):
    w=max([tw(title,56)]+[tw(i,size)+100 for i in items])+110; h=110+len(items)*100
    def f(c,t):
        c.card(0,0,w,h); c.r(0,0,w,86,26,INK); c.r(0,50,w,36,0,INK); c.t(44,44,title,56,LIME)
        for i,(x,a) in enumerate(zip(items,times)):
            y=148+i*100; u=t-a
            if u<0: c.o(76,y,30,None,(200,190,175),5); c.t(130,y,x,size,(200,190,175))
            else: c.check(76,y,32,u); c.t(130+14*math.exp(-8*u)*math.sin(20*u),y,x,size,INK)
    return w,h,f
def ring(label,txt,dur,col=RED,hold=0):
    w=h=330
    def f(c,t):
        u=cl((t-.2)/dur); c.o(165,171,158,(0,0,0,60)); c.o(165,165,156,CREAM); c.arc(165,165,140,0,360,(228,218,200),20); c.arc(165,165,140,-90,-90+360*u,col,20); a=math.radians(-90+360*u); c.o(165+130*math.cos(a),165+130*math.sin(a),17,INK); c.t(165,150,txt(u),96,INK,a="mm"); c.t(165,218,label,34,RED,AR,"mm")
    return w,h,f
def strike(a,b,tb,size=92,ca=CREAM,cb=LIME):
    w1,w2=tw(a,size)+90,tw(b,size)+90; w=max(w1,w2)+40; h=size*2.75
    def f(c,t):
        c.card(0,0,w1,size*1.25,ca); c.t(45,size*.64,a,size,INK if t<tb else GREY); u=ease((t-tb+.35)/.3)
        if u>0: c.l([(35,size*.68),(35+(w1-70)*u,size*.60)],RED,13)
        v=t-tb
        if v>0: s=spring(v); y=size*1.45+40*(1-s); c.card(40,y,w2,size*1.25,cb); c.t(85,y+size*.64,b,size)
    return w,h,f
def stamp(a,size=130):
    w=tw(a,size)+100; h=size*1.4
    def f(c,t): c.card(0,0,w,h,CREAM,18); c.r(13,13,w-26,h-26,12,None,RED,9); c.t(w/2,h*.51,a,size,RED,a="mm")
    return w,h,f
def bubble(text,cps=22,color=CREAM,size=64,tail=1,w0=None):
    ls=text.split("~"); w=(w0 or max(tw(l,size) for l in ls))+100; h=len(ls)*size*1.12+56
    def f(c,t):
        c.card(0,0,w,h,color,40); x=90 if tail>0 else w-90; c.p([(x-26,h-4),(x+30,h-4),(x-22*tail,h+48)],color); n=int(max(0,t-.2)*cps); i=0
        for j,l in enumerate(ls):
            s=l[:max(0,n-i)]; i+=len(l); c.t(50,28+size*.58+j*size*1.12,s,size)
            if len(s)<len(l) and n>=i-len(l) or(j==len(ls)-1 and int(t*2.4)%2==0 and n>=i): z=50+tw(s,size)+8; c.r(z,28+size*.16+j*size*1.12,7,size*.86,3,RED)
    return w,h+52,f
def search(text,t0,t1,hints=()):
    w,h=1300,300; words=text.split()
    def f(c,t):
        c.card(0,0,w,150,(255,255,255),75); c.o(78,72,24,None,INK,8); c.l([(96,90),(114,108)],INK,9); n=int(len(words)*cl((t-t0)/(t1-t0))+.999) if t>t0 else 0; s=" ".join(words[:n]); z=60
        while tw(s,z)>1020: s=s.split(" ",1)[1]
        c.t(142,76,s,z)
        if int(t*2.5)%2==0: c.r(150+tw(s,z),44,6,62,3,RED)
        for i,k in enumerate((RED,GOLD,(70,150,60),(60,120,200))): q=16+20*abs(math.sin(t*7+i*.9))*(1 if t0<t<t1+.3 else .15); c.r(w-92+i*15,75-q/2,10,q,5,k)
        for i,l in enumerate(hints):
            u=spring(t-t1+.9-i*.25)
            if u>0: c.card(70,168+i*66+30*(1-u),760+i*-60,58,CREAM,16); c.t(100,197+i*66+30*(1-u),l,38,INK,AR)
    return w,h+10,f
def clock(h0,h1,dur):
    w=h=820
    def f(c,t):
        u=cl((t-.55)/(dur-1.5)); u=u*u*(3-2*u); m=h0+(h1-h0)*u; c.o(410,424,372,(0,0,0,80)); c.o(410,410,370,INK); c.o(410,410,340,CREAM)
        for i in range(60): a=math.radians(i*6); r=290 if i%5==0 else 312; c.l([(410+r*math.cos(a),410+r*math.sin(a)),(410+324*math.cos(a),410+324*math.sin(a))],INK,10 if i%5==0 else 4)
        if 0<u<1:
            for k in range(1,10): a=math.radians((m-k*3.2*u*(1-u)*4)%60*6-90); c.l([(410,410),(410+272*math.cos(a),410+272*math.sin(a))],(200,58,44,max(8,90-k*9)),12)
        a=math.radians((m/60%12)*30-90); c.l([(410,410),(410+175*math.cos(a),410+175*math.sin(a))],INK,24); a=math.radians(m%60*6-90); c.l([(410,410),(410+278*math.cos(a),410+278*math.sin(a))],RED,14); c.o(410,410,24,INK)
        s=f"{int(m//60)}:{int(m%60):02} PM"; c.r(410-130,528,260,92,20,INK); c.t(410,575,s,76,LIME,a="mm")
    return w,h,f
def thermo(t165):
    w,h=430,620
    def f(c,t):
        v=40+125*ease((t-.3)/max(.4,t165-.3)); u=(v-40)/125; c.card(0,0,w,h); c.r(64,50,56,440,28,(232,222,205)); c.o(92,505,56,RED); y=470-380*u; c.r(76,y,32,505-y,16,RED)
        for i in range(6): c.l([(134,90+i*76),(158,90+i*76)],GREY,5)
        c.l([(134,90),(176,90)],(70,150,60),10); c.t(180,250,f"{v:.0f}°",128,RED if u<1 else (50,130,50)); c.t(186,340,"THICKEST",36,INK,AR); c.t(186,382,"PART",36,INK,AR)
        if t>t165: c.check(235,480,50,t-t165)
    return w,h,f
def arrow(text,dx,dy,color=LIME,size=84,sub=None):
    w,h,g=tag(text,sub,color,size); ox,oy=max(0,-dx-w/2)+20,max(0,-dy)+10; W=max(w,abs(dx)+w/2)+90; H=h+abs(dy)+60
    def f(c,t):
        sx,sy=ox+w/2+(w/2 if abs(dx)>w/2 and dx>0 else -w/2 if abs(dx)>w/2 else 0),oy+(h if dy>0 else 0 if dy<0 else h/2); ex,ey=ox+w/2+dx,oy+(h if dy>0 else 0 if dy<0 else h/2)+dy; u=ease((t-.25)/.35); b=10*math.sin(t*7)*cl(t-.6); n=max(1,math.hypot(ex-sx,ey-sy)); ux,uy=(ex-sx)/n,(ey-sy)/n
        if u>.02:
            X,Y=sx+(ex-sx)*u-ux*(12+b),sy+(ey-sy)*u-uy*(12+b); c.l([(sx-ux*20,sy-uy*20),(X-ux*30,Y-uy*30)],INK,26); c.l([(sx-ux*20,sy-uy*20),(X-ux*30,Y-uy*30)],color,15); q=36; c.p([(X+ux*22,Y+uy*22),(X-ux*q-uy*q,Y-uy*q+ux*q),(X-ux*q+uy*q,Y-uy*q-ux*q)],INK); q=26; c.p([(X+ux*10,Y+uy*10),(X-ux*q-uy*q,Y-uy*q+ux*q),(X-ux*q+uy*q,Y-uy*q-ux*q)],color)
        s=C(w,h+14,c.k/2); g(s,t); c.im.alpha_composite(s.im,(round(ox*c.k),round(oy*c.k)))
    return W,H,f,(-ox,-oy)
def pans(t2):
    w,h=820,440
    def f(c,t):
        for j,(x,a,l) in enumerate(((205,0,"SPACE"),(615,t2,"TOO TIGHT"))):
            u=spring(t-a)
            if t<a: continue
            c.o(x,196,190*u,(0,0,0,60)); c.o(x,190,185*u,(120,118,118)); c.o(x,190,160*u,(60,56,54)); pc=[(-70,-70),(66,-74),(-78,60),(70,64)] if j==0 else [(-90,-60),(-30,-95),(38,-78),(92,-30),(-60,0),(8,-20),(62,28),(-86,62),(-22,58),(30,92)]
            for i,(px,py) in enumerate(pc):
                v=spring(t-a-.2-i*.07)
                if v>0: k=(214,142,56) if j==0 or t<a+1.4 else tuple(round(p+(q-p)*cl((t-a-1.4)/.8)) for p,q in zip((214,142,56),(165,160,155))); c.o(x+px*v,190+py*v,40*v,k,(40,30,24),4)
            if j and t>a+1:
                for i in range(4): y=(t*90+i*48)%190; c.o(x-75+i*50+10*math.sin(t*5+i),130-y*.6,12+y*.09,(255,255,255,int(120*(1-y/190))))
            c.card(x-tw(l,64)/2-36,360,tw(l,64)+72,78,LIME if j==0 else CREAM,20); c.t(x,400,l,64,INK if j==0 else RED,a="mm")
    return w,h,f
def wave(text):
    w,h=560,210
    def f(c,t):
        c.card(0,0,w,h,INK); c.t(w/2,52,text,56,LIME,a="mm")
        for i in range(26): q=16+84*abs(math.sin(t*9+i*1.7)*math.sin(t*3.1+i*.6)); c.r(36+i*19,140-q/2,11,q,5,(GOLD,RED,CREAM)[i%3])
    return w,h,f
def badges(ts,N):  # icons are a napkin, a water drop and a fork
    w,h=1010,350
    def f(c,t):
        for i,(n,a) in enumerate(zip(N,ts)):
            u=t-a
            if u<0: continue
            x,s=170+i*335,spring(u); y=140-120*(1-s); c.o(x,y+8,132,(0,0,0,60))
            for k in range(16): z=math.radians(k*22.5+t*24); c.o(x+118*math.cos(z),y+118*math.sin(z),25,(GOLD,LIME,RED)[i])
            c.o(x,y,118,(GOLD,LIME,RED)[i]); c.o(x,y,98,CREAM)
            if i==0: c.p([(x-52,y-42),(x+52,y-42),(x+52,y+48),(x-52,y+48)],(120,170,220)); c.p([(x-52,y-42),(x+52,y-42),(x-52,y+48)],(165,205,240))
            if i==1: d=6*math.sin(t*5); c.p([(x,y-66+d),(x+40,y+10+d),(x-40,y+10+d)],(60,140,220)); c.o(x,y+20+d,44,(60,140,220)); c.o(x-14,y+26+d,10,(200,230,255))
            if i==2:
                for q in(-24,-8,8,24): c.r(x+q-4,y-64,8,54,4,INK)
                c.r(x-28,y-18,56,24,12,INK); c.r(x-7,y-4,14,72,7,INK)
            z=tw(n,50); c.card(x-z/2-14,y+124,z+28,66,INK,18); c.t(x,y+157,n,50,CREAM,a="mm")
    return w,h,f
def meter(label,a,b,at=.4,dur=.9):
    w,h=560,190
    def f(c,t):
        v=a+(b-a)*ease((t-at)/dur); c.card(0,0,w,h); c.t(40,54,label,62); c.t(w-40,54,f"{v:.0f}%",62,RED,a="rm"); c.r(40,106,w-80,48,24,(232,222,205)); c.r(40,106,max(48,(w-80)*v/100) if v>1 else 1,48,24,(70,150,60) if v>50 else GOLD if v>20 else RED)
    return w,h,f
def steps(items,ts,size=84):
    W=[tw(i,size)+70 for i in items]; w=sum(W)+(len(items)-1)*54; h=size*1.35
    def f(c,t):
        x=0
        for i,(s,a) in enumerate(zip(items,ts)):
            u=t-a; y=0 if u<0 else -10*math.exp(-6*u)*math.sin(18*u); c.card(x,12+y,W[i],h-20,LIME if u>=0 else CREAM); c.t(x+W[i]/2,12+y+(h-20)*.52,s,size,INK if u>=0 else GREY,a="mm"); x+=W[i]
            if i<len(items)-1: c.p([(x+12,h/2-18),(x+42,h/2),(x+12,h/2+18)],CREAM); x+=54
    return w,h+20,f
def split(tl):
    w,h=860,250
    def f(c,t):
        u=ease((t-.2)/.9); c.card(0,0,w,h); c.t(44,54,"ONE DINNER",66); c.r(44,104,(w-88)*min(u,.8),60,14,GOLD); v=ease((t-tl)/.5)
        if v>0: x=44+(w-88)*.8+8; z=(w-88)*.2-8; c.r(x,100,z*v,30,10,LIME,INK,3); c.r(x,138,z*v,30,10,RED,INK,3); c.t(w-44,206,"LAST 2 MINUTES CHANGE",50,RED,a="rm")
    return w,h,f
def flash():
    w,h=1920,1080
    def f(c,t):
        x,y=960+560*math.sin(t*1.5-.8),620+190*math.sin(t*2.3); s=Image.new("L",(96,54),0); d=ImageDraw.Draw(s); a=int(205*min(1,t/.4)*min(1,max(0,f.dur-t)/.4)); px=s.load()
        for j in range(54):
            for i in range(96): r=math.hypot(i*20+10-x,j*20+10-y); px[i,j]=int(a*cl((r-190)/170))
        m=s.resize(c.im.size,Image.BICUBIC); o=Image.new("RGBA",c.im.size,(8,8,20,255)); o.putalpha(m); c.im.paste(o)
    f.dur=5; return w,h,f
def nutri(cal,protein,carbs,fat):  # adult plate only, published numbers only
    w,h=700,760; R=(("PROTEIN",protein,"g"),("CARBS",carbs,"g"),("FAT",fat,"g"))
    def f(c,t):
        c.card(0,0,w,h,CREAM,34); c.r(0,0,w,110,34,INK); c.r(0,70,w,40,0,INK); c.t(48,56,"MY PLATE",74,LIME); c.t(w-46,56,"ESTIMATED",34,CREAM,AR,"rm"); u=ease((t-.3)/1.2); c.t(48,232,f"{cal*u:.0f}",230,RED); c.t(60+tw(str(cal),230),272,"CALORIES",70)
        for i,(l,v,s) in enumerate(R):
            y=430+i*106; q=ease((t-.8-i*.3)/.9)
            if t<.8+i*.3: continue
            c.t(50,y,l,60); c.t(w-50,y,f"{v*q:.0f} {s}",80,RED,a="rm"); c.r(50,y+38,w-100,14,7,(232,222,205)); c.r(50,y+38,max(1,(w-100)*v/75*q),14,7,(LIME,GOLD,RED)[i],None)
    return w,h,f
def eq(t2):
    w,h=980,150
    def f(c,t):
        c.card(0,0,w,h); c.t(50,78,"CHICKEN",100); c.t(420,76,"+",110,RED,a="mm"); s=("VEGGIE","STARCH"); u=spring(t-t2) if t>t2 else 0; c.r(480,18,450,h-36,18,LIME)
        if t<t2+.02: c.t(705,78,s[0],100,a="mm")
        else: c.t(705,78+70*(1-u),s[1],100,a="mm")
    return w,h,f
def cal(t2):
    w,h=430,440
    def f(c,t):
        c.card(0,0,w,h); c.r(0,0,w,112,26,RED); c.r(0,70,w,42,0,RED); c.t(w/2,58,"THURSDAY",80,CREAM,a="mm"); [c.r(x,-14,18,46,9,INK) for x in(90,320)]; c.t(w/2,176,"DINNER",82,a="mm"); c.t(w/2,266,"CANCELLED",78,GREY,a="mm"); u=ease((t-t2+.3)/.3)
        if u>0: c.l([(46,276),(46+(w-92)*u,256)],RED,12)
        v=spring(t-t2) if t>t2 else 0
        if v>0: z=tw("STILL ON",84*v)+50; c.card(w/2-z/2,322,z,96,LIME,18); c.t(w/2,372,"STILL ON",84*v,a="mm")
    return w,h+10,f
def poke():
    w,h=430,300
    def f(c,t):
        x=150+34*math.sin(t*8)*cl(1.3-t*.8); c.card(0,0,w,h); c.o(330,215,58,(214,142,56),INK,5); c.r(x-90,110,150,44,22,(238,190,150),INK,4); c.r(x-110,96,80,74,18,(238,190,150),INK,4); c.t(w/2,48,"DON'T POKE IT",62,RED,a="mm")
        if t>.7: u=ease((t-.7)/.25); c.l([(60,270),(60+300*u,270-175*u)],RED,20)
    return w,h,f
def school():
    w,h=640,330
    def f(c,t):
        c.card(0,60,w,270); c.t(w/2,250,"SAME THIGH, NEW SCHOOL",62,a="mm"); s=spring(t-.15)
        for i,(x,r) in enumerate(((200,70),(440,42))): c.o(x,150,r,(214,142,56),INK,5); d=-120*(1-spring(t-.5-i*.25)) if t>.5+i*.25 else -300; y=150-r*.8+d; k=r/60; c.p([(x,y-34*k),(x+72*k,y),(x,y+34*k),(x-72*k,y)],INK); c.l([(x+50*k,y+4),(x+50*k,y+46*k)],GOLD,7)
    return w,h,f
def boxes(t2):
    w,h=760,300
    def f(c,t):
        for i,(n,k) in enumerate((("CHICKEN",(214,142,56)),("POTATOES",(240,205,110)))):
            u=spring(t-.1-i*.3)
            if u<=0: continue
            x=20+i*380; c.card(x,70,340,170,(225,238,245),24)
            for j in range(5): c.o(x+60+j*55,165+12*(j%2),34,k,INK,3)
            y=48-70*(1-spring(t-.7-i*.25)) if t>.7+i*.25 else -200; c.r(x-10,y,360,38,14,RED); c.t(x+170,262,n,58,CREAM if 0 else INK,a="mm") if 0 else (c.card(x+60,212,220,64,INK,16),c.t(x+170,245,n,52,CREAM,a="mm"))
        if t>t2: u=spring(t-t2); c.card(250,96-60*(1-u),260,92,LIME,20); c.t(380,143-60*(1-u),"3-4 DAYS",82,a="mm")
    return w,h,f
def sc(z,kind):
    if callable(kind): return lambda s:sc(z,kind(s))
    w,h,g=kind[:3]
    def f(c,t): k=c.k; c.k=k*z; g(c,t); c.k=k
    return w*z,h*z,f
at=lambda n,ph:next(b["words"][i][1] for b in [T["blocks"][n]] for i in range(len(b["words"])) if [x[0] for x in b["words"][i:i+len(ph.split())]]==ph.split())
M_=T["marks"]; R_={r["name"]:r["start"] for r in T["refs"]}
O=[]
def add(start,dur,kind,x,y,sfx="pop",enter="pop"): O.append(dict(start=start,dur=dur,kind=kind,x=x,y=y,sfx=sfx,enter=enter))
def on(n,ph,dur,kind,x,y,**k): add(at(n,ph)-.08,dur,kind(at(n,ph)-.08) if callable(kind) else kind,x,y,**k)
rel=lambda n,ph:lambda t0:at(n,ph)-t0
exec(compile(Path(sys.argv[2]).read_text(),sys.argv[2],"exec")); O.sort(key=lambda o:o["start"])
def frame(o,t,k):
    kd=o["kind"]; w,h,f=kd[:3]; off=kd[3] if len(kd)>3 else (0,0)
    if hasattr(f,"dur"): f.dur=o["dur"]
    c=C(w+60,h+60,k); c2=C(w+4,h+24,k); f(c2,t); return c2
PAD=70
def make(a):
    i,OUT,X,rate=a; o=O[i]; k=X/1920; FPS={"30":30000/1001,"60":60000/1001}[rate]; w,h,f=o["kind"][:3]; off=o["kind"][3] if len(o["kind"])>3 else (0,0); full=w==1920
    if hasattr(f,"dur"): f.dur=o["dur"]
    pad=0 if full else PAD; Wp,Hp=round((w+2*pad)*k/2)*2,round((h+2*pad+20*(not full))*k/2)*2; n=round(o["dur"]*FPS); p=Path(OUT)/f"a{i:03}.mov"
    q=subprocess.Popen(["ffmpeg","-nostdin","-v","error","-y","-f","rawvideo","-pix_fmt","rgba","-s",f"{Wp}x{Hp}","-r",{"30":"30000/1001","60":"60000/1001"}[rate],"-i","-","-c:v","qtrle","-pix_fmt","argb",str(p)],stdin=subprocess.PIPE)
    for j in range(n):
        t=j/FPS; c=C(w+4,h+20*(not full),k); f(c,t); im=c.im.reduce(2)
        if not full:
            e=o["dur"]-t; al=1.
            if o["enter"]=="slam": s=1+1.3*max(0,1-t/.16)**2+.05*math.exp(-8*t)*math.sin(40*t); r=-7+4*math.exp(-9*t)*math.sin(30*t); al=cl(t/.08)
            else: s=.55+.45*spring(t+.03); r=-7*math.exp(-7*t)*math.cos(13*t)+.7*math.sin(t*2.6+i); al=cl(t/.07)
            if e<.2: s*=.7+.3*cl(e/.2); al*=cl(e/.17)
            by=5*k*math.sin(t*2.4+i*1.3); cx,cy=(w/2)*k,(h/2)*k; a=math.radians(r); co,si=math.cos(a)/s,math.sin(a)/s; ox,oy=(pad+w/2)*k,(pad+h/2)*k+by
            im=im.transform((Wp,Hp),Image.AFFINE,(co,si,cx-co*ox-si*oy,-si,co,cy+si*ox-co*oy),Image.BICUBIC)
            if al<1: im.putalpha(im.getchannel("A").point(lambda v:int(v*al)))
        else: im=im.resize((Wp,Hp))
        q.stdin.write(im.tobytes())
    q.stdin.close(); q.wait(); return dict(i=i,file=str(p),start=o["start"],dur=n/FPS,x=round((o["x"]+off[0]*0-pad)*k),y=round((o["y"]-pad)*k),sfx=o["sfx"],w=w,h=h)
if __name__=="__main__":
    OUT=Path(sys.argv[3]); OUT.mkdir(parents=True,exist_ok=True); X=int(sys.argv[4]); only=[int(v) for v in sys.argv[6].split(",")] if len(sys.argv)>6 else range(len(O))
    for i,o in enumerate(O):
        w,h=o["kind"][:2]
        if o["x"]+w>1921 or o["y"]+h>1100 or o["x"]<0 or o["y"]<0: print("off screen",i,round(o["start"],1),o["x"],o["y"],round(w),round(h))
    for i,o in enumerate(O):
        for p in O[i+1:]:
            if p["start"]<o["start"]+o["dur"]-.1 and w!=1920:
                a,b=o,p; A=(a["x"],a["y"],a["x"]+a["kind"][0],a["y"]+a["kind"][1]); B=(b["x"],b["y"],b["x"]+b["kind"][0],b["y"]+b["kind"][1])
                if A[0]<B[2]-15 and B[0]<A[2]-15 and A[1]<B[3]-15 and B[1]<A[3]-15 and a["kind"][0]!=1920: print("overlap",i,O.index(p),round(p["start"],1))
    with ProcessPoolExecutor(6) as e: R=list(e.map(make,[(i,str(OUT),X,sys.argv[5]) for i in only]))
    if len(sys.argv)<7: (OUT/"overlays.json").write_text(json.dumps(R,indent=1))
    print(len(R),"animations")
