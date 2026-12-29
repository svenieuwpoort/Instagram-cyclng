src=open('make.py').read();exec(src.split('# ---------- graphics ----------')[0])
RB=['#3C7DD9','#E03A3A','#111111','#F2C230','#2E9E5B']
def band(w=84,h=58):
    s=h/5
    return f'<svg class="art" width="{w}" height="{h}" style="margin:0 10px 10px 0;border:2px solid #1112">'+''.join(f'<rect x="0" y="{i*s}" width="{w}" height="{s+0.5}" fill="{c}"/>' for i,c in enumerate(RB))+'</svg>'
def medal():
    return '<svg class="art" width="62" height="62" style="margin:0 14px 10px 0"><circle cx="31" cy="31" r="28" fill="#D4A62A" stroke="#111" stroke-width="3"/></svg>'
def row(n,label,m=False):
    return f'<div style="display:flex;align-items:center;margin-top:26px"><div class="g" style="font-size:84px;width:120px">{n}</div><div><div style="font-size:30px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;margin-bottom:8px">{label}</div><div style="display:flex;flex-wrap:wrap;width:780px">{"".join((medal() if m else band()) for _ in range(n))}</div></div></div>'
cards={}
cards['queens-02']=f'''<div class="p" style="background:{W};color:{K}">
<div class="top"><span>Queens of the peloton</span><span>No. 02</span></div>
<div class="hand" style="font-size:60px;margin-top:50px;transform:rotate(-2deg)">marianne vos</div>
<div class="g" style="font-size:104px;line-height:.92;margin-top:16px">Rainbow<br>collector.</div>
<div style="margin-top:30px">{row(8,"cyclo-cross world titles")}{row(3,"road world titles")}{row(2,"olympic golds",True)}</div>
<div class="hand tilt" style="font-size:54px;margin-top:36px">i own one jersey and it doesn't fit</div>
<div class="bot"><span class="hand" style="font-size:42px">goat? yes or yes</span>{wm(K,W)}</div></div>'''
cards['pvy-02']=f'''<div class="p" style="background:{Y};color:{K}">
<div class="top"><span>Pro vs You</span><span>No. 02</span></div>
<div class="g" style="font-size:132px;line-height:.9;margin-top:60px">Christmas<br>day.</div>
<div style="margin-top:80px">
<div class="g" style="font-size:46px">a pro</div>
<div class="g" style="font-size:72px;margin-top:6px">4h zone 2 in the cold</div>
<div class="art" style="height:8px;width:880px;background:{K};margin:50px 0"></div>
<div class="g" style="font-size:46px">me</div>
<div class="g" style="font-size:72px;margin-top:6px">4 rounds of dessert</div></div>
<div class="hand tilt" style="font-size:60px;margin-top:60px">also zone 2 if you think about it</div>
<div class="bot"><span class="hand" style="font-size:44px">merry christmas from the couch</span>{wm(K,Y)}</div></div>'''
cups=''.join(f'<div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:3px dashed {K}55;padding:34px 0"><span class="g" style="font-size:52px">{a}</span><span class="hand" style="font-size:50px">{b}</span></div>' for a,b in [("espresso","we're riding hard after this"),("cappuccino","social ride, no one drops"),("flat white","i'm from melbourne now"),("cake + coffee","100 km done, earned it"),("hot chocolate","it's december, leave me alone")])
cards['coffee-01']=f'''<div class="p" style="background:{W};color:{K}">
<div class="top"><span>Coffee Ride</span><span>No. 01</span></div>
<div class="g" style="font-size:120px;line-height:.92;margin-top:60px">Your café<br>order says it all.</div>
<div style="margin-top:50px">{cups}</div>
<div class="bot"><span class="hand" style="font-size:44px">what's yours? be honest</span>{wm(K,W)}</div></div>'''
for k,v in cards.items(): open(f'html_w/{k}.html','w').write(page(v))
