src=open('make.py').read();exec(src.split('# ---------- graphics ----------')[0])
import os
os.makedirs('html_d',exist_ok=True)
# Pro vs You
b1=f'''<div class="p" style="background:{Y};color:{K}">
<div class="top"><span>Pro vs You</span><span>No. 01</span></div>
<div class="g" style="font-size:132px;line-height:.92;margin-top:60px">Kilometres<br>in a year.</div>
<div style="margin-top:80px">
<div class="g" style="font-size:44px">a pro</div>
<div class="art" style="height:100px;width:880px;background:{K};margin-top:12px;display:flex;align-items:center;padding-left:30px"><span class="g" style="font-size:54px;color:{Y}">~30,000 km</span></div>
<div class="g" style="font-size:44px;margin-top:50px">me</div>
<div style="display:flex;align-items:center;margin-top:12px"><div class="art" style="height:100px;width:53px;background:{K}"></div><span class="hand" style="font-size:66px;margin-left:24px;transform:rotate(-2deg)">&larr; 1,800 km. on a good year</span></div>
</div>
<div class="hand tilt" style="font-size:58px;margin-top:40px;max-width:820px">half of those were to the coffee place</div>
<div class="bot"><span class="hand" style="font-size:44px">tag your training partner</span>{wm(K,Y)}</div></div>'''
open('html_d/pvy-1.html','w').write(page(b1))
# Answer story card (1080x1350, then put on 1920 canvas)
b2=f'''<div class="p" style="background:{K};color:{W}">
<div class="top"><span>Guess the climb</span><span>Answer</span></div>
<div class="hand" style="font-size:64px;margin-top:80px;color:{Y};transform:rotate(-2deg)">yesterday's climb was...</div>
<div class="g" style="font-size:170px;line-height:.9;margin-top:40px">Alpe<br>d'Huez.</div>
<div style="font-size:40px;margin-top:60px;line-height:1.4">21 hairpins. 13.8 km at 8.1%.<br>did you get it? if you said Ventoux, no.</div>
<div class="bot"><span class="hand" style="font-size:44px;color:{Y}">new one next week</span>{wm(W,K)}</div></div>'''
open('html_d/gtc-answer.html','w').write(page(b2))
