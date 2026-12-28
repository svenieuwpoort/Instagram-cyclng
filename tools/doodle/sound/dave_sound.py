from synth import *
import sys
L=12.1;T1=4.15;TR=6.5;T2=7.7;T3=9.9;m=Mix(L);g=m.g   # zelfde tijden als in scenes/dave.js
beat(m,0,T1-.3,132,.6,52);m.add(0,boom(g,58,.4),.9);m.add(.35,bla(g,.5,120),.7);m.add(1.4,moo(.5),.3);m.add(1.6,whoosh(g,2.2),.55)
for a in(.7,.95,2.5): m.add(a,ring(),.12)                       # bel onderweg
m.stil=[(T1-.3,T1),(TR+.4,T2-.1)]                          # rust voor de klap, en als hij het bord ziet
m.add(T1,boom(g,40,.9),1.3);m.add(T1+.02,horn(147,.9),.55)
for j in range(12): m.add(T1+.22+j*.075,tick(500+j*70),.38)     # 12 bochten, 12 tikken
m.add(T1+.7,boom(g,34,1.1),.5)                                  # onweer boven de top
m.add(T1+1.15,boom(g,120,.18),.8);m.add(T1+1.17,cowbell(620),.5)
m.add(T1+1.35,bla(g,.16,190),.6);m.add(T1+1.55,bla(g,.2,160),.6) # ha ha
m.add(T1+.45,boom(g,90,.15),.6)                                 # landing
m.add(TR,whoosh(g,.18),.6);m.add(TR+.02,boom(g,95,.25),.8);m.add(TR+.36,tick(900),.4);m.add(TR+.6,bla(g,.28,95),.55)   # ogen omhoog, naar het bord, zucht
m.add(T2-.15,whoosh(g,.25),.8);m.add(T2,boom(g,70,.35),1.0)
for j in range(19): m.add(T2+.12+j*.11,tick(1500+(j%2)*300),.2)
m.add(T2+.7,bell(1047,.6),.4);m.add(T2+1.05,bell(1319,.6),.45);m.add(T2+1.15,moo(.8),.85);m.add(T2+.9,whoosh(g,.6),.5)
beat(m,T3,L,140,.75,52);m.add(T3,clap(g),.7);m.add(T3+.72,bla(g,.4,130),.5);m.add(L-.42,whoosh(g,.4),.8)
m.save(sys.argv[1])
