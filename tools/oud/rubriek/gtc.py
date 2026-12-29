import re
src=open('make.py').read()
head=src.split('# ---------- graphics ----------')[0]
exec(head)
import os
# gradient per km (approx, redrawn by hand), 13.8 km
gr=[10.2,9.5,9.9,8.0,8.5,8.3,8.2,8.1,8.7,8.0,7.5,7.9,7.6,6.6]
pts=[];e=740;x0=90;W_=900;n=13.8
import math
pts.append((0,e))
for i,g in enumerate(gr):
    L=1.0 if i<13 else 0.8
    e+=L*10*g; pts.append((min((i+1),13.8),e))
lo,hi=700,1900
def px(km,el):
    return 90+km/13.8*900, 760-(el-lo)/(hi-lo)*520
path=' '.join(('M' if i==0 else 'L')+f'{px(k,el)[0]:.1f},{px(k,el)[1]:.1f}' for i,(k,el) in enumerate(pts))
fill=path+f' L{px(13.8,lo)[0]:.1f},760 L90,760 Z'
body=f'''<div class="p" style="background:{Y};color:{K}">
<div class="top"><span>Guess the climb</span><span>No. 01</span></div>
<div class="g" style="font-size:150px;line-height:.92;margin-top:70px">Name<br>this climb.</div>
<svg class="art" width="1080" height="800" viewBox="0 0 1080 800" style="margin:30px 0 0 -88px;position:relative">
<path d="{fill}" fill="{K}" opacity=".13"/>
<path d="{path}" fill="none" stroke="{K}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M90,760 L990,760" stroke="{K}" stroke-width="5"/>
</svg>
<div class="hand" style="position:absolute;left:420px;top:1060px;font-size:64px;transform:rotate(-3deg)">13.8 km</div>
<div class="hand" style="position:absolute;left:560px;top:600px;font-size:64px;transform:rotate(-4deg)">avg 8.1%</div>
<div class="hand" style="position:absolute;left:660px;top:250px;font-size:56px;transform:rotate(2deg)">top at ~1,850 m</div>
<div class="bot"><span class="hand" style="font-size:44px">answer in the comments tomorrow</span>{wm(K,Y)}</div></div>'''
os.makedirs('html_gtc',exist_ok=True)
open('html_gtc/gtc-1.html','w').write(page(body))
