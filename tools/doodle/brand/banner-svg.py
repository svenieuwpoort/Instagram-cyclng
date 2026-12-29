# cover-r.svg (tekening 1880x624, 120 links en rechts extra) -> facebook-cover en youtube-banner als svg
s=open('cover-r.svg').read();body=s[s.index('</title>')+8:s.rindex('</svg>')];l,r=471.67,458.67
t='Cycl!ng, pro cycling badly drawn'
open('cyclng-facebook-cover.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="1640" height="624" viewBox="120 0 1640 624" role="img" aria-label="{t}"><title>{t}</title><rect x="120" width="1640" height="560" fill="#ffd21f"/><rect x="120" y="500" width="1640" height="124" fill="#17130f"/>{body}</svg>')
k=1104/1640;sx=728-120*k;sy=510;Y=lambda v:sy+v*k
open('cyclng-youtube-banner.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="2560" height="1440" viewBox="0 0 2560 1440" role="img" aria-label="{t}"><title>{t}</title><rect width="2560" height="1440" fill="#ffd21f"/><path fill="#17130f" d="M0 {Y(l)+4:.1f}L{sx+3:.1f} {Y(l):.1f}V{sy+600*k:.1f}H{sx+1880*k-3:.1f}V{Y(r):.1f}L2560 {Y(r)-4:.1f}V1440H0Z"/><g transform="translate({sx:.2f} {sy}) scale({k:.5f})">{body}</g></svg>')
