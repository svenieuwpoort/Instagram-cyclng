src=open('make.py').read();exec(src.split('# ---------- graphics ----------')[0])
import os
os.makedirs('html_w',exist_ok=True)
cards={}
cards['your-call-01']=f'''<div class="p" style="background:{K};color:{W}">
<div class="top"><span>Your call</span><span>No. 01</span></div>
<div class="g" style="font-size:118px;line-height:.92;margin-top:60px">One climb.<br>Rest of<br>your life.</div>
<div style="margin-top:70px;font-size:56px;line-height:1.55" class="g">
<div><span style="color:{Y}">A</span>&nbsp; Stelvio</div>
<div><span style="color:{Y}">B</span>&nbsp; Mont Ventoux</div>
<div><span style="color:{Y}">C</span>&nbsp; Angliru</div>
<div><span style="color:{Y}">D</span>&nbsp; Tourmalet</div></div>
<div class="hand tilt" style="font-size:56px;margin-top:30px;color:{Y}">i'd say B and then regret it</div>
<div class="bot"><span class="hand" style="font-size:44px">answer in the comments</span>{wm(W,K)}</div></div>'''
cards['queens-01']=f'''<div class="p" style="background:{W};color:{K}">
<div class="top"><span>Queens of the peloton</span><span>No. 01</span></div>
<div class="hand" style="font-size:60px;margin-top:60px;transform:rotate(-2deg)">annemiek van vleuten, 2022</div>
<div class="g" style="font-size:96px;line-height:.95;margin-top:30px">Won the Giro.<br>Won the Tour.<br>Won the Vuelta.</div>
<div class="art" style="height:10px;width:600px;background:{K};margin-top:60px"></div>
<div class="g" style="font-size:64px;line-height:1.05;margin-top:50px">Then the world title.<br>With a broken elbow.</div>
<div class="hand tilt" style="font-size:54px;margin-top:50px">i once skipped a ride because it was windy</div>
<div class="bot"><span class="hand" style="font-size:44px">greatest season ever?</span>{wm(K,W)}</div></div>'''
cards['meme-monday-01']=f'''<div class="p" style="background:{Y};color:{K}">
<div class="top"><span>Meme Monday</span><span>December</span></div>
<div class="g" style="font-size:110px;line-height:.92;margin-top:60px">December<br>training plan.</div>
<div style="margin-top:70px;font-size:50px;line-height:1.7" class="g">
<div>&#9744;&nbsp; 4h base miles in the rain</div>
<div>&#9744;&nbsp; intervals at 6am</div>
<div>&#9744;&nbsp; core every day</div>
<div>&#9745;&nbsp; buy new socks</div></div>
<div class="hand tilt" style="font-size:60px;margin-top:40px">the socks count as marginal gains</div>
<div class="bot"><span class="hand" style="font-size:44px">tag the one still on the couch</span>{wm(K,Y)}</div></div>'''
cards['rising-eritrea-01']=f'''<div class="p" style="background:{K};color:{W}">
<div class="top"><span>Rising nations</span><span>Eritrea</span></div>
<div class="hand" style="font-size:60px;margin-top:60px;color:{Y};transform:rotate(-2deg)">biniam girmay, tour 2024</div>
<div class="g" style="font-size:100px;line-height:.93;margin-top:30px">First Eritrean<br>to win a Tour stage.</div>
<div class="g" style="font-size:64px;line-height:1.05;margin-top:60px">Then he took<br>the green jersey<br>to Nice.</div>
<div class="hand tilt" style="font-size:54px;margin-top:50px;color:{Y}">asmara went absolutely mad</div>
<div class="bot"><span class="hand" style="font-size:44px">who's next from africa?</span>{wm(W,K)}</div></div>'''
for k,v in cards.items(): open(f'html_w/{k}.html','w').write(page(v))
