import sys; sys.path.insert(0,'/home/claude/rubriek')
import importlib.util
spec=importlib.util.spec_from_file_location('mk','/home/claude/rubriek/make.py')
src=open('/home/claude/rubriek/make.py').read().split("for name, fn in (('A', A), ('B', B)):")[0]
ns={}; exec(src, ns)
page, wm, Y, K, W, G = ns['page'], ns['wm'], ns['Y'], ns['K'], ns['W'], ns['G']
html = page(f'''<div class="p" style="background:{K};color:{W}">
<div class="top"><span style="background:{Y};color:{K};padding:6px 14px">Breaking</span><span style="color:{G}">11.12.2026</span></div>
<div class="g" style="font-size:132px;line-height:0.93;margin-top:150px">Picnic-PostNL<br>out of the<br><span style="color:{Y}">WorldTour.</span></div>
<div style="font-size:46px;font-weight:500;line-height:1.3;margin-top:60px;color:#CFCBC0;max-width:880px">The UCI rejected the 2027 licence for both the men's and the women's team.</div>
<div class="hand" style="font-size:78px;margin-top:70px;color:{Y};transform:rotate(-2deg);transform-origin:left">team says it's going to CAS</div>
<div class="bot"><span class="hand" style="font-size:44px;color:{G}">source: UCI</span>{wm(Y, K)}</div></div>''')
open('breaking.html','w').write(html)
