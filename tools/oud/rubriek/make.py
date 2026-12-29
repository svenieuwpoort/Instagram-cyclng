import json, os, sys
OUT = '/home/claude/rubriek/html'
os.makedirs(OUT, exist_ok=True)
Y, K, W, G = '#FFD21F', '#111111', '#F4F3EE', '#8A8579'

CSS = """
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500;600&family=Caveat:wght@600;700&display=swap');
.hand{font-family:'Caveat',cursive;font-weight:700;letter-spacing:0;line-height:1.05}
.tilt{transform:rotate(-1.6deg);transform-origin:left center}
.art{filter:url(#rough)}
.p::after{content:'';position:absolute;inset:0;pointer-events:none;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.55 0'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>");opacity:0.22;mix-blend-mode:multiply}
.p::before{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 60%,rgba(0,0,0,0.10) 100%)}
*{box-sizing:border-box} body{margin:0}
.p{width:1080px;height:1350px;padding:88px;display:flex;flex-direction:column;font-family:Inter,sans-serif;position:relative;overflow:hidden}
.g{font-family:'Space Grotesk',sans-serif;font-weight:700;letter-spacing:-0.045em}
.top{display:flex;justify-content:space-between;align-items:center;font-size:28px;font-weight:600;letter-spacing:0.02em;text-transform:uppercase}
.bot{display:flex;justify-content:space-between;align-items:center;font-size:28px;font-weight:600;margin-top:auto}
.wm{font-family:'Space Grotesk';font-weight:700;font-size:40px;letter-spacing:-0.04em}
.ex{padding:0 10px;letter-spacing:0}
.lab{font-size:26px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase}
.dots{display:flex;gap:10px}.dots i{width:12px;height:12px;border-radius:50%;display:block}
"""

def wm(fg, bg):
    return f'<span class="wm">Cycl<span class="ex" style="background:{fg};color:{bg}">!</span>ng</span>'

def dots(i, n, on, off):
    return f'<span class="hand" style="font-size:40px;text-transform:none">{i+1}/{n}</span>'

ROUGH = '<svg width="0" height="0" style="position:absolute"><filter id="rough"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="7"/></filter></svg>'
def page(body):
    return f'<html><head><meta charset="utf-8"><style>{CSS}</style></head><body>{ROUGH}{body}</body></html>'

# ---------- graphics ----------
def wind_svg(fg, acc, lead_col=None):
    # rider in front (acc) shields riders behind (fg); wind lines from right
    lead_col = lead_col or acc
    s = '<svg width="904" height="260" viewBox="0 0 904 260">'
    for y, x0, l in [(70, 640, 220), (120, 700, 180), (170, 610, 250), (220, 690, 190)]:
        s += f'<line x1="{x0}" y1="{y}" x2="{x0+l}" y2="{y}" stroke="{fg}" stroke-width="6" stroke-linecap="round" opacity="0.25"/>'
    s += f'<circle cx="540" cy="140" r="46" fill="{lead_col}"/>'
    for i, x in enumerate([420, 320, 220, 120]):
        s += f'<circle cx="{x}" cy="140" r="34" fill="{fg}" opacity="{0.9 - i*0.18}"/>'
    s += '</svg>'
    return s

def bottles_svg(fg, acc, n=8):
    s = '<svg width="904" height="260" viewBox="0 0 904 260">'
    for i in range(n):
        x = 20 + i * 110
        s += f'<rect x="{x}" y="70" width="70" height="170" rx="18" fill="{acc if i < n else fg}"/>'
        s += f'<rect x="{x+22}" y="40" width="26" height="36" rx="6" fill="{fg}"/>'
    s += '</svg>'
    return s

def result_svg(fg, acc):
    rows = [('1', 'The leader', False), ('2', '', False), ('3', '', False), ('…', '', False), ('94', 'The domestique', True)]
    s = '<div style="display:flex;flex-direction:column;gap:14px;width:904px">'
    for pos, name, hi in rows:
        bg = acc if hi else 'transparent'
        bd = f'3px solid {fg}' if not hi else f'3px solid {acc}'
        op = '1' if (hi or pos == '1') else '0.35'
        s += (f'<div style="display:flex;align-items:center;gap:28px;height:58px;border-radius:12px;padding:0 24px;background:{bg};border:{bd};opacity:{op}">'
              f'<span class="g" style="font-size:36px;width:70px">{pos}</span><span style="font-size:30px;font-weight:600">{name}</span></div>')
    s += '</div>'
    return s

def wait_svg(fg, acc):
    s = '<svg width="904" height="260" viewBox="0 0 904 260">'
    s += f'<line x1="0" y1="200" x2="904" y2="200" stroke="{fg}" stroke-width="4" opacity="0.25"/>'
    s += f'<circle cx="700" cy="150" r="44" fill="{fg}" opacity="0.25"/>'  # peloton gone ahead
    s += f'<circle cx="790" cy="150" r="44" fill="{fg}" opacity="0.15"/>'
    s += f'<circle cx="380" cy="150" r="46" fill="{acc}"/>'
    s += f'<circle cx="260" cy="150" r="40" fill="{fg}"/>'
    s += '</svg>'
    return s

# ---------- carousel A: Be like a domestique ----------
def A():
    n = 7
    slides = []
    # cover
    slides.append(page(f'''<div class="p" style="background:{Y};color:{K}">
<div class="top"><span>Rider types IRL</span><span>No. 01</span></div>
<div style="margin-top:150px" class="g"><div style="font-size:150px;line-height:0.92">Be like a<br>domestique.</div></div>
<div style="font-size:40px;font-weight:500;line-height:1.35;margin-top:56px;max-width:820px">The most underrated job in cycling, translated to real life.</div>
<div class="art" style="margin-top:70px">{wind_svg(K, K, K)}</div>
<div class="bot"><span class="hand tilt" style="font-size:52px;text-transform:none">swipe →</span>{wm(K, Y)}</div></div>'''))
    traits = [
        ('Grabs 8&nbsp;bottles from the team car. Rides back up to the group.',
         'Gets the coffee run. Already knows everyone’s order.', bottles_svg(K, Y)),
        ('Sits on the front for 180&nbsp;km so the leader stays out of the wind.',
         'Takes the hit for others. At work, at home, at the barbecue.', wind_svg(K, Y)),
        ('Finishes 94th, 14&nbsp;minutes down. Still did the job.',
         'Doesn’t need the podium to know they won.', result_svg(K, Y)),
        ('Leader punctures? Waits. Paces them back. Never asks why.',
         'Bad day for a friend? Waits. Gets them back to the group.', wait_svg(K, Y)),
    ]
    for i, (bike, life, art) in enumerate(traits, start=1):
        slides.append(page(f'''<div class="p" style="background:{W};color:{K}">
<div class="top"><span>Be like a domestique</span>{dots(i, n, K, '#D6D3C8')}</div>
<div class="art" style="margin-top:110px">{art}</div>
<div style="margin-top:auto"><div class="lab" style="color:{G}">On the bike</div>
<div class="g" style="font-size:76px;line-height:1.02;margin-top:18px">{bike}</div></div>
<div style="margin-top:56px"><div class="lab" style="color:{G}">In real life</div>
<div class="hand tilt" style="font-size:66px;margin-top:10px;max-width:880px"><span style="background:linear-gradient(transparent 58%,{Y} 58%,{Y} 92%,transparent 92%)">{life}</span></div></div>
<div class="bot" style="margin-top:90px"><span></span>{wm(Y, K)}</div></div>'''))
    real = [('Silvan Dillier', '@silvandillier · Alpecin-Premier Tech', 'About 4.5 hours on the front at Milano-Sanremo 2026. For someone else.'),
            ('Nils Politt', '@nilspolitt · UAE Team Emirates-XRG', 'The engine at the front of the bunch, all through the 2026 Tour de France.'),
            ('Célia Gery', '@celia.gery · FDJ United-SUEZ', 'Demi Vollering’s right hand in her 2026 Giro and Tour de France Femmes wins.')]
    rr = ''.join(f'''<div style="border-top:3px solid {K};padding:24px 0 22px"><div style="display:flex;justify-content:space-between;align-items:baseline"><span class="g" style="font-size:52px">{a}</span></div>
<div style="font-size:26px;font-weight:600;margin-top:6px;opacity:0.6">{b}</div><div style="font-size:34px;font-weight:500;line-height:1.28;margin-top:10px">{c}</div></div>''' for a, b, c in real)
    slides.append(page(f'''<div class="p" style="background:{Y};color:{K}">
<div class="top"><span>The real ones</span>{dots(5, n, K, 'rgba(17,17,17,0.18)')}</div>
<div class="g" style="font-size:96px;line-height:0.95;margin-top:56px">Low in the stats.<br>High in the team.</div>
<div style="margin-top:44px">{rr}</div>
<div class="bot"><span class="hand tilt" style="font-size:52px">tag them. thank them.</span>{wm(K, Y)}</div></div>'''))
    slides.append(page(f'''<div class="p" style="background:{K};color:{W}">
<div class="top"><span>Rider types IRL</span>{dots(6, n, Y, '#333')}</div>
<div class="g" style="font-size:132px;line-height:0.95;margin-top:170px">Make someone<br>else <span style="color:{Y}">win.</span></div>
<div style="font-size:42px;font-weight:500;line-height:1.35;margin-top:60px;max-width:840px;color:#CFCBC0">Nobody remembers the lead-out.<br>Every winner needed one.</div>
<div class="hand tilt" style="margin-top:90px;font-size:84px;color:{Y}">tag your domestique ↓</div>
<div class="bot"><span class="hand" style="font-size:44px;color:#8A8579">next up: the sprinter</span>{wm(Y, K)}</div></div>'''))
    return slides

# ---------- carousel B: If rider types were vehicles ----------
def profile(kind, col):
    W_, H_ = 904, 200
    if kind == 'flat':
        d = 'M0 170 L700 168 L904 166'
    elif kind == 'mountain':
        d = 'M0 185 L120 170 L260 40 L330 120 L470 15 L560 110 L640 90 L760 20 L904 60'
    elif kind == 'punch':
        d = 'M0 175 L90 170 L130 120 L170 165 L300 160 L345 100 L390 160 L560 150 L600 95 L640 150 L800 140 L860 40 L904 40'
    elif kind == 'tt':
        d = 'M0 160 L904 160'
    elif kind == 'tow':
        d = 'M0 170 L904 170'
    elif kind == 'break':
        d = 'M0 170 L904 170'
    elif kind == 'gc':
        d = 'M0 180 L60 150 L110 170 L160 120 L210 170 L310 165 L360 90 L410 160 L460 60 L520 150 L600 140 L660 30 L720 130 L780 50 L840 120 L904 20'
    s = f'<svg width="{W_}" height="{H_+20}" viewBox="0 0 {W_} {H_+20}">'
    s += f'<path d="{d} L904 {H_+20} L0 {H_+20} Z" fill="{col}" opacity="0.18"/>'
    s += f'<path d="{d}" fill="none" stroke="{col}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>'
    if kind == 'break':
        s += f'<circle cx="760" cy="140" r="22" fill="{col}"/><circle cx="812" cy="140" r="22" fill="{col}"/>'
        for x in range(120, 330, 38):
            s += f'<circle cx="{x}" cy="140" r="18" fill="{col}" opacity="0.4"/>'
    if kind == 'tow':
        s += f'<circle cx="640" cy="138" r="26" fill="{col}"/>'
        for k, x in enumerate([570, 510, 450]):
            s += f'<circle cx="{x}" cy="140" r="20" fill="{col}" opacity="{0.6-k*0.15}"/>'
    if kind in ('flat', 'tt'):
        y = 168 if kind == 'flat' else 160
        s += f'<rect x="880" y="{y-70}" width="8" height="70" fill="{col}"/><rect x="888" y="{y-70}" width="16" height="16" fill="{col}"/>'
    s += '</svg>'
    return s

def B():
    items = [
        ('The Sprinter', 'Drag racer', '0 to 70&nbsp;km/h in 200&nbsp;metres. Needs a flat road and a team to tow it there.', 'flat'),
        ('The Climber', 'Mountain railway', 'Comes alive when the road goes up. Weighs nothing. Strangely slow on the flat.', 'mountain'),
        ('The Time Trialist', 'Freight train', 'Picks a speed and holds it for 50&nbsp;km. You can’t argue with it. You can only hold on.', 'tt'),
        ('The Puncheur', 'City scooter', 'Explodes on every short hill. Finds gaps you didn’t know existed.', 'punch'),
        ('The Domestique', 'Tow truck', 'Picks everyone up. Brings them back. Never gets the credit.', 'tow'),
        ('The Breakaway Rider', 'Night bus', 'Leaves at kilometre zero. Usually gets caught. Sometimes it actually arrives.', 'break'),
    ]
    n = len(items) + 2
    slides = []
    slides.append(page(f'''<div class="p" style="background:{K};color:{W}">
<div class="top"><span>Rider types IRL</span><span>No. 02</span></div>
<div class="g" style="font-size:150px;line-height:0.92;margin-top:150px">If rider types<br>were <span style="color:{Y}">vehicles.</span></div>
<div style="font-size:40px;font-weight:500;line-height:1.35;margin-top:56px;color:#CFCBC0">Every group ride has all six. You know who the night bus is.</div>
<div class="art" style="margin-top:110px">{profile('gc', Y)}</div>
<div class="bot"><span class="hand tilt" style="font-size:52px;text-transform:none">swipe →</span>{wm(Y, K)}</div></div>'''))
    for i, (typ, veh, line, kind) in enumerate(items, start=1):
        bg, fg, acc = (W, K, K) if i % 2 else (Y, K, K)
        slides.append(page(f'''<div class="p" style="background:{bg};color:{fg}">
<div class="top"><span>{typ}</span>{dots(i, n, fg, 'rgba(17,17,17,0.18)')}</div>
<div style="margin-top:120px"><div class="lab" style="opacity:0.55">Is basically a</div>
<div class="g" style="font-size:156px;line-height:0.92;margin-top:18px">{veh}.</div></div>
<div style="font-size:54px;font-weight:500;line-height:1.28;margin-top:60px;max-width:900px">{line}</div>
<div class="art" style="margin-top:auto;margin-bottom:70px">{profile(kind, acc)}</div>
<div class="bot" style="margin-top:0"><span></span>{wm(fg, bg)}</div></div>'''))
    slides.append(page(f'''<div class="p" style="background:{K};color:{W}">
<div class="top"><span>Rider types IRL</span>{dots(n-1, n, Y, '#333')}</div>
<div class="g" style="font-size:132px;line-height:0.95;margin-top:170px">So which<br>one are <span style="color:{Y}">you?</span></div>
<div style="font-size:42px;font-weight:500;line-height:1.35;margin-top:60px;color:#CFCBC0">Drop your vehicle in the comments.</div>
<div class="hand tilt" style="margin-top:90px;font-size:84px;color:{Y}">go on, tag the night bus ↓</div>
<div class="bot"><span class="hand" style="font-size:44px;color:#8A8579">save it for sunday</span>{wm(Y, K)}</div></div>'''))
    return slides

for name, fn in (('A', A), ('B', B)):
    for i, html in enumerate(fn(), start=1):
        open(f'{OUT}/{name}{i}.html', 'w').write(html)
print('ok')
