#!/usr/bin/env python3
"""Meet per video wat wij zelf in de hand hebben. python3 keur.py a.mp4 b.mp4 ...
begin  = beweging in seconde 1 (hoger is beter)
stil   = langste stuk zonder zichtbare verandering, in seconden (lager is beter)
wissel = duidelijke beeldwissels per 10 s
vulling= deel van het beeld (tussen titel en onderrand) dat gevuld is
kleur  = aantal duidelijk verschillende kleuren in beeld, gemiddeld
LUFS   = geluidssterkte (doel -15 tot -12)
M      = meetpunten niveau 1, 0 tot 50. De andere 50 punten geef je zelf, zie README kop Keuring.
Niveau 2 (kolom N2, ook 0 tot 50) is strenger en telt zodra niveau 1 vol is. Daarbij komen:
lees   = kortste tijd die een titel stilstaat om te lezen, in seconden (lager dan 0.8 is te kort)
sync   = deel van de titelwissels waarbij het geluid op hetzelfde moment een klap geeft
Meer beweging dan 15 levert niets extra op: onrustig is niet beter."""
import sys, re, subprocess as sp, numpy as np
from concurrent.futures import ThreadPoolExecutor
W, H, F = 108, 192, 12
def cl(v, a, b): return float(np.clip((v - a) / (b - a), 0, 1))
def meet(p):
    r = sp.run(['ffmpeg', '-v', 'error', '-i', p, '-vf', f'fps={F},scale={W}:{H}:flags=area', '-pix_fmt', 'rgb24', '-f', 'rawvideo', '-'], capture_output=True).stdout
    a = np.frombuffer(r, np.uint8).reshape(-1, H, W, 3)
    d = np.abs(a[1:].astype(np.int16) - a[:-1]).max(3)          # verschil per beeldpunt
    m = (d > 40).mean((1, 2)) * 100                               # % van het beeld dat echt verandert
    begin = m[:F].mean()
    g = np.convolve(m, np.ones(6) / 6, 'same'); stil = mx = 0      # halve seconde gladgestreken
    for v in g: mx = mx + 1 if v < .45 else 0; stil = max(stil, mx)
    L = len(a) / F; wissel = (m > 9).sum() / L * 10
    z = a[::6, 32:158].astype(np.int16); geel = (z[..., 0] > 215) & (z[..., 1] > 175) & (z[..., 1] < 232) & (z[..., 2] < 110)
    vul = 1 - geel.mean(); q = (a[::6, 32:158] >> 6).astype(np.int32); k = q[..., 0] * 16 + q[..., 1] * 4 + q[..., 2]
    kleur = np.mean([(np.bincount(f.ravel(), minlength=64) > f.size * .004).sum() for f in k])
    e = sp.run(['ffmpeg', '-hide_banner', '-nostats', '-i', p, '-vn', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    lu = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', e)[-1])
    # titelstrook (y 270 tot 500): waar begint een nieuwe tekst, en hoe lang staat die daarna stil
    b = (a[:, 27:50].max(3) < 110) | ((a[:, 27:50, :, 0] > 190) & (a[:, 27:50, :, 1] < 70)); e = np.abs(b[1:].astype(np.int8) - b[:-1]).mean((1, 2)) * 100
    knip = [0] + [i + 1 for i in range(1, len(e)) if e[i] > 3.2 and e[max(0, i - 5):i].max() < e[i]]; knip = [k for j, k in enumerate(knip) if j == 0 or k - knip[j - 1] > 6]; knip = [k for k in knip if k == 0 or len(e) - k > .45 * F]   # een overgang in de laatste 0,45 s is de lus naar beeld 1, geen titel
    lees = min((e[k:n] < 1.1).sum() / F for k, n in zip(knip, knip[1:] + [len(e)]))
    w = np.frombuffer(sp.run(['ffmpeg', '-v', 'error', '-i', p, '-vn', '-ac', '1', '-ar', '12000', '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(np.float32)
    n = len(w) // 600; r = np.sqrt((w[:n * 600].reshape(n, 600) ** 2).mean(1)); op = np.maximum(r[1:] - r[:-1], 0); hard = np.percentile(op, 80)
    sync = np.mean([op[max(0, int(k / F * 20) - 3):int(k / F * 20) + 3].max() > hard for k in knip[1:]]) if len(knip) > 1 else 0
    N2 = 10 * cl(begin, 5, 15) + 10 * (1 - cl(stil / F, .3, 1.5)) + 12 * cl(lees, .6, 1.6) + 8 * cl(sync, .3, 1) + 5 * cl(vul, .4, .7) + 5 * cl(kleur, 12, 22)
    M = 14 * cl(begin, .5, 5) + 12 * (1 - cl(stil / F, .5, 3)) + 6 * cl(wissel, 1, 3.5) + 8 * cl(vul, .12, .34) + 5 * cl(kleur, 5, 11) + 5 * (1 - cl(abs(lu + 13.5), 1.5, 5))
    return p, L, begin, stil / F, wissel, vul, kleur, lu, lees, sync, N2, M
if __name__ == '__main__':
    with ThreadPoolExecutor(4) as x: R = list(x.map(meet, sys.argv[1:]))
    print(f"{'video':34}{'duur':>6}{'begin':>7}{'stil':>6}{'wissel':>8}{'vulling':>9}{'kleur':>7}{'LUFS':>7}{'lees':>6}{'sync':>6}{'M/50':>7}{'N2/50':>7}")
    for p, L, b, s, w, v, k, l, le, sy, N, M in sorted(R, key=lambda r: r[-1]): print(f"{'/'.join(p.split('/')[-2:]):34}{L:6.1f}{b:7.1f}{s:6.1f}{w:8.1f}{v:9.2f}{k:7.1f}{l:7.1f}{le:6.1f}{sy:6.2f}{M:7.1f}{N:7.1f}")
