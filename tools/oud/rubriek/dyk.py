src=open('make.py').read();exec(src.split('# ---------- graphics ----------')[0])
dots=''
for i in range(60):
    r,c=divmod(i,10)
    fill=Y if i<21 else 'none'
    st=f'stroke="{W}" stroke-width="3" opacity=".55"' if i>=21 else ''
    dots+=f'<circle cx="{44+c*88}" cy="{44+r*88}" r="30" fill="{fill}" {st}/>'
chart=f'<svg class="art" width="900" height="540" viewBox="0 0 900 540">{dots}</svg>'
card=f'''<div class="p" style="background:{K};color:{W}">
<div class="top"><span>Did you know</span><span>No. 01</span></div>
<div class="g" style="font-size:96px;line-height:.93;margin-top:46px">The first Tour<br>de France, 1903.</div>
<div style="margin-top:44px">{chart}</div>
<div style="font-size:40px;margin-top:18px;line-height:1.35"><span style="color:{Y}" class="g">21</span> of <span class="g">60</span> riders finished.<br>6 stages, 2,428 km. The winner beat second place by almost 3 hours.</div>
<div class="hand tilt" style="font-size:52px;margin-top:20px;color:{Y}">and we complain about one rainy ride</div>
<div class="bot"><span class="hand" style="font-size:42px">filled dot = finished</span>{wm(W,K)}</div></div>'''
open('html_w/dyk-01.html','w').write(page(card))
