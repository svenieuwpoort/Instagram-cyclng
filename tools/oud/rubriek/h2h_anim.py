src=open('make.py').read();exec(src.split('# ---------- graphics ----------')[0])
import os
os.makedirs('html_w',exist_ok=True)
W0,H0=904,470   # chart box
kmx=W0/22.0; myh=H0/1700.0
def pt(km,m): return (km*kmx, H0-m*myh)
ax,ay=pt(13.8,1118); vx,vy=pt(21.5,1600)
rider=lambda x,y,c: f'''<g transform="translate({x-60},{y-100}) rotate(-12 34 52) scale(1.7)" stroke="{c}" stroke-width="4" fill="none" stroke-linecap="round">
<circle cx="10" cy="46" r="10"/><circle cx="58" cy="46" r="10"/><path d="M10 46 L28 46 L40 24 L22 24 M28 46 L40 24 L52 24 L58 46 M20 18 L44 18"/><circle cx="36" cy="8" r="5" fill="{c}"/></g>'''
chart=f'''<svg class="art" width="{W0+20}" height="{H0+10}" viewBox="-10 -10 {W0+20} {H0+20}">
<line x1="0" y1="{H0}" x2="{W0}" y2="{H0}" stroke="{W}" stroke-width="3" opacity=".5"/>
<path id="lv" d="M0 {H0} L{vx} {vy}" stroke="{G}" stroke-width="7" fill="none" stroke-linecap="round"/>
<path id="la" d="M0 {H0} L{ax} {ay}" stroke="{Y}" stroke-width="9" fill="none" stroke-linecap="round"/>
<circle cx="{vx}" cy="{vy}" r="9" fill="{G}"/><circle cx="{ax}" cy="{ay}" r="10" fill="{Y}"/>
{rider(ax*0.62,H0-(H0-ay)*0.62,Y)}
</svg>'''
card=f'''<div class="p" style="background:{K};color:{W}">
<div class="top"><span>H2H Wednesday</span><span>No. 01</span></div>
<div class="g" style="font-size:104px;line-height:.92;margin-top:46px">Alpe d'Huez<br><span style="color:{G}">vs</span> Ventoux.</div>
<div style="margin-top:46px">{chart}</div>
<div style="display:flex;gap:40px;margin-top:6px">
<div style="flex:1"><div class="g" style="font-size:40px;color:{Y}">Alpe d'Huez</div><div style="font-size:33px;line-height:1.35">13.8 km<br>8.1% average<br>~1,120 m up</div></div>
<div style="flex:1"><div class="g" style="font-size:40px;color:{G}">Mont Ventoux</div><div style="font-size:33px;line-height:1.35">~21.5 km<br>~7.5% average<br>~1,600 m up</div></div></div>
<div class="hand tilt" style="font-size:52px;margin-top:26px;color:{Y}">shorter and steeper, or longer and lonelier?</div>
<div class="bot"><span class="hand" style="font-size:42px">straight lines = average slope</span>{wm(W,K)}</div></div>'''
open('html_w/h2h-01.html','w').write(page(card))
js='''<script>
function setT(t){const e=x=>Math.min(1,Math.max(0,x));const ease=x=>1-Math.pow(1-x,3);
for(const [id,a,b] of [['la',0.5,3.0],['lv',1.0,4.5]]){const p=document.getElementById(id);const L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=L*(1-ease(e((t-a)/(b-a))));}
document.querySelectorAll('svg > circle').forEach(c=>c.style.opacity=t>4.5?1:0);
document.querySelectorAll('g').forEach(g=>g.style.opacity=t>3.0?1:0);
const stats=document.getElementById('st');stats.style.opacity=e((t-4.6)/0.6);
const h=document.getElementById('hd');h.style.opacity=e((t-5.6)/0.6);}
</script>'''
open('html_w/h2h-anim.html','w').write(page(card.replace('<div style="display:flex;gap:40px','<div id="st" style="display:flex;gap:40px').replace('<div class="hand tilt" style="font-size:52px','<div id="hd" class="hand tilt" style="font-size:52px'))+js)
